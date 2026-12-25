/* ai-summary 子模块：字幕读取、OpenAI 请求与总结生成
 * 构建时与同目录其他文件按序合并到同一个 IIFE，共享词法作用域。
 */

  /***********************
   * 字幕读取
   ***********************/
  async function loadSubtitle() {
    let apiErr = null;
    try {
      const textFromApi = await getSubtitleFromBiliApi();
      if (textFromApi) return textFromApi;
      apiErr = new Error("当前播放器视频没有公开字幕");
    } catch (err) {
      apiErr = err;
      if (err?.needLogin) app.notifyNotLoggedIn();
      console.warn("[Bili AI Summary] 当前播放器 API 字幕读取失败：", err);
    }

    const textFromWindow = await getSubtitleFromWindowState();
    if (textFromWindow) return textFromWindow;

    const detail = apiErr?.message || "未知原因";
    const tip = /登录/.test(detail) ? "请登录 B站 后刷新视频页重试。" : "可点击「刷新字幕」重试。";
    throw new Error(`没有找到当前播放器视频的可用字幕（${detail}）。${tip}`);
  }

  async function getSubtitleFromWindowState() {
    const states = [window.__INITIAL_STATE__, window.__NEXT_DATA__, window.__playinfo__].filter(Boolean);
    for (const state of states) {
      const urls = core.findSubtitleUrlsDeep(state);
      for (const item of urls) {
        try {
          const json = await core.gmFetchJSON(item.url || item.subtitle_url || item);
          const text = core.bodyToTimestampText(json?.body || json?.data?.body || []);
          if (text) return text;
        } catch (_) {}
      }
    }
    return "";
  }

  async function getSubtitleFromBiliApi() {
    const perfInfo = core.getLatestPlayerInfoFromPerformance();
    const bvid = core.getBvid(perfInfo) || perfInfo.bvid || "";
    const aid = core.getAid(perfInfo) || perfInfo.aid || "";
    const cid = await core.getCid(aid, bvid, perfInfo);
    if (!cid) throw new Error("无法获取当前播放器 cid");

    const subBvid = /^BV/i.test(bvid) ? bvid : "";
    const subAid = /^av/i.test(bvid) ? bvid.replace(/^av/i, "") : aid;
    const tracks = await core.listSubtitleTracks(subBvid, cid, subAid);
    if (!tracks.length) {
      const info = await core.explainNoSubtitle();
      if (info.needLogin) app.notifyNotLoggedIn();
      throw new Error(info.message);
    }

    const preferred = tracks.find((s) => /zh|中文|汉语|简体|繁体/i.test(`${s.lan || ""}${s.lan_doc || ""}`)) || tracks[0];
    const body = await core.fetchSubtitleBody(preferred);
    const text = core.bodyToTimestampText(body);
    if (!text) throw new Error("当前播放器字幕内容为空");
    return text;
  }

  function callOpenAI(options) {
    const apiBase = options.apiBase || getApiBase();
    const apiKey = options.apiKey || getApiKey();
    const model = options.model || getApiModel();

    if (!apiKey) {
      return Promise.reject(new Error("请先配置 API Key"));
    }

    const url = `${apiBase.replace(/\/+$/, "")}/chat/completions`;

    const basePayload = {
      model,
      messages: options.messages,
      temperature: options.temperature ?? 0.25,
      max_tokens: options.max_tokens ?? 1600,
    };

    const disableThinking = getDisableThinking();
    let isAliyun = false;
    try {
      isAliyun = /aliyuncs\.com$/i.test(new URL(url).hostname);
    } catch (_) {}

    const payload = {
      ...basePayload,
      ...(disableThinking ? (isAliyun ? { enable_thinking: false } : { reasoning_effort: "minimal", enable_thinking: false, thinking: false }) : {}),
    };

    return requestOpenAIChat(url, apiKey, payload).catch(async (err) => {
      const msg = String(err?.message || err || "");

      const maybeUnsupportedThinkingParam =
        disableThinking && /reasoning_effort|enable_thinking|thinking|unknown|unsupported|extra|invalid|Unrecognized|not permitted/i.test(msg);

      if (maybeUnsupportedThinkingParam) {
        console.warn("[Bili AI Summary] 关闭思考参数不被接口支持，自动降级重试：", err);
        return requestOpenAIChat(url, apiKey, basePayload);
      }

      const maybeUnsupportedMaxTokens =
        basePayload.max_tokens > 4096 &&
        /max_tokens|max_completion_tokens|maximum|exceed|too large|unsupported/i.test(msg);

      if (maybeUnsupportedMaxTokens) {
        console.warn("[Bili AI Summary] 输出长度上限不被接口支持，降级到 4096 重试：", err);
        return requestOpenAIChat(url, apiKey, { ...payload, max_tokens: 4096 });
      }

      throw err;
    });
  }

  function requestOpenAIChat(url, apiKey, payload) {
    return new Promise((resolve, reject) => {
      GM_xmlhttpRequest({
        method: "POST",
        url,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        data: JSON.stringify(payload),
        responseType: "json",
        timeout: getRequestTimeout(),
        onload(res) {
          if (res.status < 200 || res.status >= 300) {
            let msg = res.responseText || `HTTP ${res.status}`;

            try {
              const json = JSON.parse(res.responseText || "{}");
              msg = json?.error?.message || msg;
            } catch (_) {}

            reject(new Error(`AI 请求失败：${msg}`));
            return;
          }

          const data = typeof res.response === "string" ? JSON.parse(res.response || "{}") : res.response || JSON.parse(res.responseText || "{}");
          const choice = data?.choices?.[0];
          const content = choice?.message?.content;

          if (!content) {
            const reason = choice?.finish_reason ? `（finish_reason=${choice.finish_reason}）` : "";
            const onlyThinking = choice?.message?.reasoning_content
              ? "：只返回了思考内容，输出 token 预算可能被思考耗尽，请勾选「关闭思考模式」或换用非思考模型"
              : "";
            reject(new Error(`AI 没有返回内容${reason}${onlyThinking}`));
            return;
          }

          resolve(content.trim());
        },
        onerror() {
          reject(new Error("AI 请求网络错误"));
        },
        ontimeout() {
          reject(new Error(`AI 请求超时，请在配置中调大超时时间。当前：${Math.round(getRequestTimeout() / 1000)} 秒`));
        },
      });
    });
  }

  function splitSubtitle(text) {
    const maxChars = 24000;
    const lines = text.split(/\n+/).filter(Boolean);

    const chunks = [];
    let current = "";

    for (const line of lines) {
      if ((current + "\n" + line).length > maxChars && current) {
        chunks.push(current);
        current = line;
      } else {
        current += current ? "\n" + line : line;
      }
    }

    if (current) chunks.push(current);

    return chunks;
  }

  function saveSummaryResult(text, mindmap) {
    latestSummaryText = sanitizeSummaryText(text);
    latestMindmap = mindmap || null;
    setCachedSummary(latestSubtitleText, latestSummaryText, latestMindmap);
  }

  async function generateSummary(force = false) {
    if (isGenerating) {
      setActiveModule("summary");
      setContentLoading(latestLoadingText || GENERATING_TEXT);
      return;
    }

    if (currentModule === "subtitle") setActiveModule("summary");
    const genId = ++generationId;
    const epoch = beginRender();
    latestError = "";
    latestLoadingText = "";
    setReuseHint(false);
    const releaseGeneration = () => {
      if (genId === generationId) {
        setGenerating(false);
        latestLoadingText = "";
      }
    };
    const setGenLoading = (text) => {
      latestLoadingText = text;
      setContentLoading(text, epoch);
    };

    if (latestSummaryText && !force) {
      setActiveModule("summary");
      setContentMarkdown(latestSummaryText, { epoch });
      setReuseHint(true);
      return;
    }

    if (!getApiKey()) {
      toast("请先配置 API Key");
      showConfigView();
      return;
    }

    try {
      setGenerating(true);

      if (!latestSubtitleText) {
        setGenLoading("正在识别当前播放器视频并读取字幕...");
        latestSubtitleText = await loadSubtitle();
        if (genId !== generationId) return;
      }

      setSubtitleInfo(`已读取当前播放器字幕：${latestSubtitleText.length} 字`, "");

      if (!force) {
        const cached = getCachedSummary(latestSubtitleText);
        if (cached) {
          releaseGeneration();
          saveSummaryResult(cached.summary, cached.mindmap);
          setContentMarkdown(cached.summary, { saveAsSummary: true, mindmap: cached.mindmap, epoch });
          setReuseHint(true);
          if (currentModule === "mindmap") showMindmap();
          return;
        }
      }

      setGenLoading(GENERATING_TEXT);

      const chunks = splitSubtitle(latestSubtitleText);
      let partials = [];

      if (chunks.length === 1) {
        partials = [await summarizeChunk(chunks[0], 1, 1)];
      } else {
        partials = await runWithConcurrency(
          chunks.map((chunk, index) => async () => {
            setGenLoading(`正在总结分段 ${index + 1}/${chunks.length}...`);
            return summarizeChunk(chunk, index + 1, chunks.length);
          }),
          2,
        );
      }
      if (genId !== generationId) return;

      let finalRaw;

      if (partials.length === 1) {
        finalRaw = partials[0];
      } else {
        setGenLoading("正在整合分段总结...");
        finalRaw = await mergeSummaries(partials);
      }
      if (genId !== generationId) return;

      const { summary: finalText, mindmap } = parseAIResult(finalRaw);
      // 先释放生成锁，确保停留在思维导图面板时 showMindmap() 能立即渲染结果
      releaseGeneration();
      saveSummaryResult(finalText, mindmap);
      setContentMarkdown(finalText, { saveAsSummary: true, mindmap, epoch });
      if (currentModule === "mindmap") showMindmap();
      toast(force ? "已重新生成总结" : "首次总结完成");
    } catch (err) {
      if (genId !== generationId) return;
      releaseGeneration();
      latestError = `生成失败：\n${err.message || err}`;
      setSubtitleInfo("AI 总结失败", "err");
      setActiveModule("summary");
      setContentError(latestError, epoch);
      toast(`AI 总结失败：${err.message || err}`, 4000);
    } finally {
      releaseGeneration();
    }
  }

  async function summarizeChunk(chunk, index, total) {
    const customPrompt = getSummaryPrompt();
    const single = total === 1;

    return callOpenAI({
      messages: [
        {
          role: "system",
          content: "你是专业的视频字幕总结助手。请严格根据字幕内容总结，不要编造。输出中文 Markdown。",
        },
        {
          role: "user",
          content:
            `${customPrompt}\n\n` +
            `下面是视频字幕第 ${index}/${total} 段。\n` +
            (single
              ? `请先写 ## 核心结论（2-4 段概括整个视频的主题、核心结论与主要脉络，不按时间线罗列），再按时间顺序写分时段总结。\n\n` +
                MINDMAP_FORMAT_INSTRUCTION + `\n\n`
              : `本段只输出按时间开头的分时段要点，不要写核心结论或开场概述。\n\n`) +
            `字幕：\n${chunk}`,
        },
      ],
      temperature: 0.25,
      max_tokens: 8192,
    });
  }

  async function mergeSummaries(partials) {
    const customPrompt = getSummaryPrompt();

    return callOpenAI({
      messages: [
        {
          role: "system",
          content: "你是专业的视频总结编辑。请整合分段总结，按时间顺序输出中文 Markdown，不要编造。",
        },
        {
          role: "user",
          content:
            `${customPrompt}\n\n` +
            `下面是同一个视频的多个分段总结，请整合为最终总结。\n\n` +
            `额外要求：\n` +
            `1. 开头先写 ## 核心结论（2-4 段概括整个视频的主题、核心结论与主要脉络，不按时间线罗列）。\n` +
            `2. 之后按时间顺序整合分时段总结，小节标题以时间开头（例如 ## [03:20] 主题内容）。\n` +
            `3. 保留重要时间点，不要编造分段总结中没有的信息。\n\n` +
            MINDMAP_FORMAT_INSTRUCTION + `\n\n` +
            partials.map((p, i) => `## 分段 ${i + 1}\n${p}`).join("\n\n"),
        },
      ],
      temperature: 0.25,
      max_tokens: 8192,
    });
  }

  async function runWithConcurrency(tasks, limit) {
    const results = new Array(tasks.length);
    let index = 0;

    async function worker() {
      while (index < tasks.length) {
        const current = index++;
        results[current] = await tasks[current]();
      }
    }

    await Promise.all(Array.from({ length: Math.min(limit, tasks.length) }, () => worker()));

    return results;
  }
