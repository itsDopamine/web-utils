/* ai-summary 子模块：流程编排、路由监听、菜单与注册入口
 * 构建时与同目录其他文件按序合并到同一个 IIFE，共享词法作用域。
 */

  /***********************
   * 字幕分段
   ***********************/
  async function showOutline() {
    const epoch = beginRender();
    try {
      setActiveModule("subtitle");
      setReuseHint(false);

      if (!latestSubtitleText) {
        setContentLoading("正在识别当前播放器视频并读取字幕...", epoch);
        latestSubtitleText = await loadSubtitle();
        if (epoch !== renderEpoch) return;
      }

      const md = buildSubtitleSegments(latestSubtitleText);
      setContentMarkdown(md, { epoch });
    } catch (err) {
      setContentError(`生成字幕分段失败：\n${err.message || err}`, epoch);
    }
  }

  /***********************
   * 复制
   ***********************/
  async function copyCurrentResult() {
    if (isGenerating && currentModule !== "subtitle") return;
    const target = COPY_TARGETS[currentModule] || COPY_TARGETS.summary;
    let text = "";
    if (currentModule === "mindmap") {
      text = latestMindmap ? JSON.stringify(latestMindmap, null, 2) : "";
    } else if (currentModule === "subtitle") {
      text = latestSubtitleText ? buildSubtitleSegments(latestSubtitleText) : "";
    } else {
      text = latestSummaryText || "";
    }

    if (!text) {
      toast(`暂无可复制的${target.label}`);
      return;
    }

    try {
      await navigator.clipboard.writeText(text);
      toast(`已复制${target.label}`);
    } catch (_) {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.left = "-9999px";
      textarea.style.top = "-9999px";

      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();

      try {
        document.execCommand("copy");
        toast(`已复制${target.label}`);
      } catch (_) {
        toast("复制失败，请手动复制");
      }

      textarea.remove();
    }
  }

  /***********************
   * 路由监听
   ***********************/
  function resetForNewVideo() {
    const epoch = beginRender();
    latestSubtitleText = "";
    latestSummaryText = "";
    latestMindmap = null;
    latestDisplayText = "";
    currentModule = "subtitle";
    latestError = "";
    cancelGeneration();
    setReuseHint(false);

    if (panel && isPanelOpen) {
      setSubtitleInfo("等待读取字幕", "", epoch);

      setContentHTML(`
        <p>检测到视频切换，已清空旧字幕和旧总结。</p>
        <p class="bili-ai-muted">面板会默认显示当前视频的「字幕分段」。</p>
        <p class="bili-ai-muted">点击「AI总结」只会首次生成；已有总结时只显示本次会话的结果。</p>
        <p class="bili-ai-muted">只有点击「重新生成」才会重新请求 AI。</p>
      `, epoch);

      setActiveModule("subtitle");

      setTimeout(() => {
        if (isPanelOpen && epoch === renderEpoch) {
          showDefaultSubtitleSegments();
        }
      }, 300);
    }
  }

  function watchUrlChange() {
    // 以 URL 的 BV/av + 分P 判断是否换视频，忽略查询参数与预加载 cid 的变化
    let lastVideoKey = getVideoCacheKey();

    setInterval(() => {
      const currentVideoKey = getVideoCacheKey();
      if (currentVideoKey !== lastVideoKey) {
        lastVideoKey = currentVideoKey;
        resetForNewVideo();
      }
    }, 600);
  }

  /***********************
   * 菜单命令
   ***********************/
  function registerMenus() {
    if (typeof GM_registerMenuCommand !== "function") return;

    GM_registerMenuCommand("打开 AI 总结面板", () => app.activate("ai"));

    GM_registerMenuCommand("配置 AI 接口 / Prompt / 超时", () => {
      app.activate("ai");
      showConfigView();
    });

    GM_registerMenuCommand("恢复默认总结 Prompt", () => {
      setSummaryPrompt(DEFAULT_SUMMARY_PROMPT);
      toast("已恢复默认 Prompt");
    });

    GM_registerMenuCommand("调试：打印当前视频识别信息", () => {
      const perfInfo = core.getLatestPlayerInfoFromPerformance();

      const info = {
        location: location.href,
        bvid: core.getBvid(perfInfo),
        aid: core.getAid(perfInfo),
        pageIndex: core.getCurrentPageIndex(),
        videoKey: getCurrentVideoKey(),
        perfInfo,
        currentModule,
        requestTimeoutSeconds: Math.round(getRequestTimeout() / 1000),
        disableThinking: getDisableThinking(),
      };

      console.log("[Bili AI Summary] 当前视频识别信息：", info);
      alert(JSON.stringify(info, null, 2));
    });
  }

  /***********************
   * 初始化
   ***********************/
  function init() {
    if (!isVideoPage()) return;

    app.registerFeature({
      id: "ai",
      title: "AI 总结",
      icon: "✦",
      mount: (container) => {
        createPanel(container);
        registerMenus();
        watchUrlChange();
      },
      onActivate: () => {
        isPanelOpen = true;
        restorePanelView();
      },
      onDeactivate: () => {
        isPanelOpen = false;
      },
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
