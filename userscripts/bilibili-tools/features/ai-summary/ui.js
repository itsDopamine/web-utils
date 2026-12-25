/* ai-summary 子模块：面板创建、内容渲染与时间跳转
 * 构建时与同目录其他文件按序合并到同一个 IIFE，共享词法作用域。
 */

  function isVideoPage() {
    return /bilibili\.com\/video\/|bilibili\.com\/bangumi\/play\/|bilibili\.com\/list\//.test(location.href);
  }

  function createPanel(container) {
    if (panel) return;

    panel = document.createElement("div");
    panel.id = "bili-ai-summary-panel";

    const header = document.createElement("div");
    header.className = "bili-app-head";
    header.innerHTML = `
      <div class="bili-app-head-title">
        <b>AI 字幕总结<span class="bili-ai-reuse-tag" id="bili-ai-reuse-tag" hidden title="如需重新生成，请点「重新生成」">已显示上次 AI 总结</span></b>
        <div class="bili-app-head-sub" id="bili-ai-subtitle" title="等待读取字幕">等待读取字幕</div>
      </div>
      <div class="bili-app-head-actions">
        <button class="bili-ai-mini-btn" id="bili-ai-refresh-subtitle-btn" title="重新读取当前视频字幕">刷新字幕</button>
        <button class="bili-ai-mini-btn" id="bili-ai-config-btn">配置</button>
      </div>
    `;

    const content = document.createElement("div");
    content.className = "bili-ai-content";
    content.id = "bili-ai-content";

    const footer = document.createElement("div");
    footer.className = "bili-ai-footer";
    footer.innerHTML = `
      <button class="bili-ai-tab-btn" id="bili-ai-generate-btn" data-module="summary">AI总结</button>
      <button class="bili-ai-tab-btn" id="bili-ai-mindmap-btn" data-module="mindmap">思维导图</button>
      <button class="bili-ai-tab-btn" id="bili-ai-outline-btn" data-module="subtitle">字幕分段</button>
      <button id="bili-ai-copy-btn" title="复制当前面板内容">复制</button>
      <button id="bili-ai-refresh-btn">重新生成</button>
      <button id="bili-ai-close-btn">关闭</button>
    `;

    panel.appendChild(header);
    panel.appendChild(content);
    panel.appendChild(footer);

    container.appendChild(panel);

    $("#bili-ai-config-btn", panel).addEventListener("click", showConfigView);
    $("#bili-ai-refresh-subtitle-btn", panel).addEventListener("click", refreshSubtitleSegments);

    $("#bili-ai-generate-btn", panel).addEventListener("click", () => {
      setActiveModule("summary");
      generateSummary(false);
    });

    $("#bili-ai-outline-btn", panel).addEventListener("click", showOutline);
    $("#bili-ai-mindmap-btn", panel).addEventListener("click", showMindmap);
    $("#bili-ai-copy-btn", panel).addEventListener("click", copyCurrentResult);

    $("#bili-ai-refresh-btn", panel).addEventListener("click", () => {
      if (!confirm("确定要重新生成 AI 总结吗？这会重新请求接口并消耗额度。")) {
        return;
      }

      latestSummaryText = "";
      latestMindmap = null;
      latestDisplayText = "";
      generateSummary(true);
    });

    $("#bili-ai-close-btn", panel).addEventListener("click", () => app.close());

    panel.addEventListener("click", (e) => {
      let target = e.target;
      // 指针捕获等场景下 click 的 target 可能被重定向到画布，按坐标补查真实命中元素
      if (target instanceof Element && target.closest(".bili-ai-mm-canvas")) {
        target = document.elementFromPoint(e.clientX, e.clientY) || target;
      }
      const timeEl = target.closest?.(".bili-ai-time, .bili-ai-mm-node[data-time]");
      if (timeEl) {
        const seconds = Number(timeEl.dataset.seek || timeEl.dataset.time || 0);
        if (seconds > 0) seekVideoTo(seconds);
        return;
      }

      const mmBtn = target.closest?.("[data-mm]");
      if (mmBtn) handleMindmapAction(mmBtn.dataset.mm);
    });

    setActiveModule(currentModule);
  }

  function setReuseHint(visible) {
    reuseSummaryActive = !!visible;
    if (!panel) return;
    const el = $("#bili-ai-reuse-tag", panel);
    if (el) el.hidden = !(reuseSummaryActive && currentModule === "summary");
  }

  function setGeneratingControls() {
    const copyBtn = $("#bili-ai-copy-btn", panel);
    const refreshBtn = $("#bili-ai-refresh-btn", panel);
    // 生成期间字幕分段可独立查看与复制，其余面板禁用复制避免复制旧结果
    if (copyBtn) copyBtn.disabled = isGenerating && currentModule !== "subtitle";
    if (refreshBtn) refreshBtn.disabled = isGenerating;
    updateCopyButtonLabel();
  }

  function updateCopyButtonLabel() {
    const btn = $("#bili-ai-copy-btn", panel);
    if (!btn) return;
    const target = COPY_TARGETS[currentModule] || COPY_TARGETS.summary;
    btn.textContent = target.button;
    btn.title = `复制当前「${target.label}」内容`;
  }

  // 切回 AI 总结面板时按当前任务状态恢复视图，避免生成中被锁死或失败信息被覆盖
  function restorePanelView() {
    if (isGenerating) {
      if (currentModule === "subtitle") showOutline();
      else setContentLoading(latestLoadingText || GENERATING_TEXT);
      return;
    }
    if (latestError) {
      setActiveModule("summary");
      setContentError(latestError);
      return;
    }
    showDefaultSubtitleSegments();
  }

  async function showDefaultSubtitleSegments() {
    if (isGenerating) return;
    const epoch = beginRender();
    try {
      setActiveModule("subtitle");
      setReuseHint(false);

      if (latestSubtitleText) {
        const md = buildSubtitleSegments(latestSubtitleText);
        setSubtitleInfo(`已读取当前播放器字幕：${latestSubtitleText.length} 字`, "", epoch);
        setContentMarkdown(md, { epoch });
        return;
      }

      setContentLoading("正在识别当前播放器视频并读取字幕...", epoch);
      latestSubtitleText = await loadSubtitle();
      if (epoch !== renderEpoch) return;

      setSubtitleInfo(`已读取当前播放器字幕：${latestSubtitleText.length} 字`, "", epoch);

      const cached = getCachedSummary(latestSubtitleText);
      if (cached) {
        setActiveModule("summary");
        setContentMarkdown(cached.summary, { saveAsSummary: true, mindmap: cached.mindmap, epoch });
        setReuseHint(true);
        return;
      }

      const md = buildSubtitleSegments(latestSubtitleText);
      setContentMarkdown(md, { epoch });
    } catch (err) {
      setSubtitleInfo("字幕读取失败", "err", epoch);
      setContentError(`读取字幕失败：\n${err.message || err}`, epoch);
    }
  }

  async function refreshSubtitleSegments() {
    const epoch = beginRender();
    cancelGeneration();
    latestError = "";
    setReuseHint(false);
    try {
      setActiveModule("subtitle");

      latestSubtitleText = "";
      latestSummaryText = "";
      latestMindmap = null;
      latestDisplayText = "";
      deleteCachedSummary();

      setSubtitleInfo("正在刷新字幕...", "", epoch);
      setContentLoading("正在重新识别当前播放器视频并读取字幕...", epoch);

      latestSubtitleText = await loadSubtitle();
      if (epoch !== renderEpoch) return;

      setSubtitleInfo(`已刷新当前播放器字幕：${latestSubtitleText.length} 字`, "", epoch);

      const md = buildSubtitleSegments(latestSubtitleText);
      setContentMarkdown(md, { epoch });

      toast("字幕已刷新，旧 AI 总结已清空");
    } catch (err) {
      setSubtitleInfo("字幕刷新失败", "err", epoch);
      setContentError(`刷新字幕失败：\n${err.message || err}`, epoch);
    }
  }

  function setContentHTML(html, epoch) {
    if (epoch != null && epoch !== renderEpoch) return;
    const content = $("#bili-ai-content", panel);
    if (content) content.innerHTML = html;
  }

  function setContentMarkdown(text, options = {}) {
    if (options.epoch != null && options.epoch !== renderEpoch) return;
    const content = options.saveAsSummary ? sanitizeSummaryText(text) : text || "";
    latestDisplayText = content;

    if (options.saveAsSummary) {
      latestSummaryText = content;
      latestMindmap = options.mindmap || null;
    }

    setContentHTML(markdownToHTML(content));
  }

  function setContentLoading(text, epoch) {
    setContentHTML(`
      <div class="bili-ai-loading">
        <div class="bili-ai-spinner"></div>
        <div>${escapeHTML(text || "处理中...")}</div>
      </div>
    `, epoch);
  }

  function setContentError(text, epoch) {
    setContentHTML(`<div class="bili-ai-error">${escapeHTML(text)}</div>`, epoch);
  }

  function setSubtitleInfo(text, cls = "", epoch) {
    if (epoch != null && epoch !== renderEpoch) return;
    const el = $("#bili-ai-subtitle", panel);
    if (el) {
      el.textContent = text;
      el.title = text;
      el.className = "bili-app-head-sub" + (cls ? " " + cls : "");
    }
  }

  function setActiveModule(module) {
    currentModule = module;

    if (!panel) return;

    const summaryBtn = $("#bili-ai-generate-btn", panel);
    const subtitleBtn = $("#bili-ai-outline-btn", panel);
    const mindmapBtn = $("#bili-ai-mindmap-btn", panel);
    const refreshSubtitleBtn = $("#bili-ai-refresh-subtitle-btn", panel);

    if (summaryBtn) {
      summaryBtn.classList.toggle("primary", module === "summary");
    }

    if (subtitleBtn) {
      subtitleBtn.classList.toggle("primary", module === "subtitle");
    }

    if (mindmapBtn) {
      mindmapBtn.classList.toggle("primary", module === "mindmap");
    }

    if (refreshSubtitleBtn) {
      refreshSubtitleBtn.style.display = module === "subtitle" ? "" : "none";
    }

    setGeneratingControls();
    setReuseHint(reuseSummaryActive);
  }

  function seekVideoTo(seconds) {
    const video = document.querySelector("video.bpx-player-video-element") || document.querySelector("video");

    if (!video) {
      toast("没有找到视频播放器");
      return;
    }

    video.currentTime = Math.max(0, seconds || 0);

    if (video.paused) {
      video.play().catch(() => {});
    }

    toast(`已跳转到 ${core.formatTime(seconds)}`);
  }
