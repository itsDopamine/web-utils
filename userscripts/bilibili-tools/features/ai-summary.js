/* 模块：B站视频字幕 AI 总结助手
 * 公共字幕读取逻辑位于 core/bilibili-subtitle-core.js；默认总结提示词位于 prompts/default-summary.md。
 * 通过 globalThis.__BILI_APP__.registerFeature 注册为独立功能模块。
 */
(function () {
  "use strict";

  const core = globalThis.__BILI_SUB_CORE__;
  const app = globalThis.__BILI_APP__;

  const STORE_KEYS = {
    apiBase: "bili_ai_summary_api_base",
    apiKey: "bili_ai_summary_api_key",
    apiModel: "bili_ai_summary_api_model",
    apiProfiles: "bili_ai_summary_api_profiles",
    activeApiProfileId: "bili_ai_summary_active_api_profile_id",
    summaryPrompt: "bili_ai_summary_custom_prompt",
    disableThinking: "bili_ai_summary_disable_thinking",
    requestTimeout: "bili_ai_summary_request_timeout",
  };

  const DEFAULT_API_BASE = "https://api.deepseek.com/v1";
  const DEFAULT_MODEL = "deepseek-v4-flash";
  const DEFAULT_REQUEST_TIMEOUT = 120000;

  const DEFAULT_SUMMARY_PROMPT = (globalThis.__BILI_PROMPTS__ || {}).summary || "";

  let panel = null;
  let isPanelOpen = false;
  let latestSubtitleText = "";
  let latestSummaryText = "";
  let latestDisplayText = "";

  let currentModule = "subtitle"; // subtitle / summary

  let isGenerating = false;
  let renderEpoch = 0; // 异步内容写入的版本号，过期的流程不得覆盖面板

  function beginRender() {
    renderEpoch += 1;
    return renderEpoch;
  }

  function $(selector, root = document) {
    return root.querySelector(selector);
  }

  function clamp(num, min, max) {
    return Math.max(min, Math.min(max, num));
  }

  function escapeHTML(str) {
    return String(str || "").replace(
      /[&<>"']/g,
      (s) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[s],
    );
  }

  const toast = (message, duration) => app.toast(message, duration);

  /***********************
   * API / 配置
   ***********************/
  function createProfileId() {
    return `profile_${Date.now()}_${Math.random().toString(16).slice(2)}`;
  }

  function getApiProfiles() {
    let profiles = GM_getValue(STORE_KEYS.apiProfiles, null);

    if (!Array.isArray(profiles) || !profiles.length) {
      const oldBase = GM_getValue(STORE_KEYS.apiBase, DEFAULT_API_BASE);
      const oldKey = GM_getValue(STORE_KEYS.apiKey, "");
      const oldModel = GM_getValue(STORE_KEYS.apiModel, DEFAULT_MODEL);

      profiles = [
        {
          id: createProfileId(),
          name: "默认配置",
          apiBase: oldBase || DEFAULT_API_BASE,
          apiKey: oldKey || "",
          apiModel: oldModel || DEFAULT_MODEL,
        },
      ];

      GM_setValue(STORE_KEYS.apiProfiles, profiles);
      GM_setValue(STORE_KEYS.activeApiProfileId, profiles[0].id);
    }

    return profiles;
  }

  function saveApiProfiles(profiles) {
    GM_setValue(STORE_KEYS.apiProfiles, profiles);
  }

  function getActiveApiProfileId() {
    const profiles = getApiProfiles();
    const savedId = GM_getValue(STORE_KEYS.activeApiProfileId, "");

    if (profiles.some((p) => p.id === savedId)) return savedId;

    const firstId = profiles[0]?.id || "";
    if (firstId) GM_setValue(STORE_KEYS.activeApiProfileId, firstId);
    return firstId;
  }

  function setActiveApiProfileId(id) {
    GM_setValue(STORE_KEYS.activeApiProfileId, id);
  }

  function getActiveApiProfile() {
    const profiles = getApiProfiles();
    const activeId = getActiveApiProfileId();
    return profiles.find((p) => p.id === activeId) || profiles[0];
  }

  function getApiBase() {
    const profile = getActiveApiProfile();
    return String(profile?.apiBase || DEFAULT_API_BASE).replace(/\/+$/, "");
  }

  function getApiKey() {
    const profile = getActiveApiProfile();
    return profile?.apiKey || "";
  }

  function getApiModel() {
    const profile = getActiveApiProfile();
    return profile?.apiModel || DEFAULT_MODEL;
  }

  function getSummaryPrompt() {
    return GM_getValue(STORE_KEYS.summaryPrompt, DEFAULT_SUMMARY_PROMPT) || DEFAULT_SUMMARY_PROMPT;
  }

  function setSummaryPrompt(prompt) {
    GM_setValue(STORE_KEYS.summaryPrompt, prompt || DEFAULT_SUMMARY_PROMPT);
  }

  function getDisableThinking() {
    return GM_getValue(STORE_KEYS.disableThinking, true);
  }

  function setDisableThinking(value) {
    GM_setValue(STORE_KEYS.disableThinking, !!value);
  }

  function getRequestTimeout() {
    const saved = Number(GM_getValue(STORE_KEYS.requestTimeout, DEFAULT_REQUEST_TIMEOUT));
    return clamp(saved || DEFAULT_REQUEST_TIMEOUT, 10000, 600000);
  }

  function setRequestTimeout(ms) {
    const value = clamp(Number(ms) || DEFAULT_REQUEST_TIMEOUT, 10000, 600000);
    GM_setValue(STORE_KEYS.requestTimeout, value);
    return value;
  }

  function isVideoPage() {
    return /bilibili\.com\/video\/|bilibili\.com\/bangumi\/play\/|bilibili\.com\/list\//.test(location.href);
  }

  function markdownToHTML(text) {
    let html = escapeHTML(text || "");

    html = html.replace(/^### (.*)$/gm, "<h3>$1</h3>");
    html = html.replace(/^## (.*)$/gm, "<h2>$1</h2>");
    html = html.replace(/^# (.*)$/gm, "<h1>$1</h1>");

    html = html.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
    html = html.replace(/`([^`]+)`/g, "<code>$1</code>");

    html = html.replace(/\[([0-9]{1,2}:[0-9]{2}(?::[0-9]{2})?)\]/g, (_, time) => {
      return `<span class="bili-ai-time" data-seek="${core.timeToSeconds(time)}">[${time}]</span>`;
    });

    html = html.replace(/^\s*[-*]\s+(.*)$/gm, "<li>$1</li>");
    html = html.replace(/(<li>[\s\S]*?<\/li>)/g, "<ul>$1</ul>");
    html = html.replace(/<\/ul>\s*<ul>/g, "");

    html = html.replace(/\n{2,}/g, "</p><p>");
    html = `<p>${html}</p>`;

    html = html.replace(/<p>\s*(<h[1-3]>)/g, "$1");
    html = html.replace(/(<\/h[1-3]>)\s*<\/p>/g, "$1");
    html = html.replace(/<p>\s*(<ul>)/g, "$1");
    html = html.replace(/(<\/ul>)\s*<\/p>/g, "$1");

    return html;
  }

  function createPanel(container) {
    if (panel) return;

    panel = document.createElement("div");
    panel.id = "bili-ai-summary-panel";

    const header = document.createElement("div");
    header.className = "bili-app-head";
    header.innerHTML = `
      <div class="bili-app-head-title">
        <b>AI 字幕总结</b>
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
      <button class="bili-ai-tab-btn" id="bili-ai-outline-btn" data-module="subtitle">字幕分段</button>
      <button id="bili-ai-copy-btn">复制</button>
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
      generateSummary(false);
    });

    $("#bili-ai-outline-btn", panel).addEventListener("click", showOutline);
    $("#bili-ai-copy-btn", panel).addEventListener("click", copyCurrentResult);

    $("#bili-ai-refresh-btn", panel).addEventListener("click", () => {
      if (!confirm("确定要重新生成 AI 总结吗？这会重新请求接口并消耗额度。")) {
        return;
      }

      setActiveModule("summary");
      latestSummaryText = "";
      latestDisplayText = "";
      generateSummary(true);
    });

    $("#bili-ai-close-btn", panel).addEventListener("click", () => app.close());

    panel.addEventListener("click", (e) => {
      const timeEl = e.target.closest(".bili-ai-time");
      if (!timeEl) return;

      const seconds = Number(timeEl.dataset.seek || 0);
      seekVideoTo(seconds);
    });

    setActiveModule(currentModule);
  }

  async function showDefaultSubtitleSegments() {
    if (isGenerating) return;
    const epoch = beginRender();
    try {
      setActiveModule("subtitle");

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
        setContentMarkdown(cached, { saveAsSummary: true, epoch });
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
    try {
      setActiveModule("subtitle");

      latestSubtitleText = "";
      latestSummaryText = "";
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
    const content = text || "";
    latestDisplayText = content;

    if (options.saveAsSummary) {
      latestSummaryText = content;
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
    const refreshSubtitleBtn = $("#bili-ai-refresh-subtitle-btn", panel);

    if (summaryBtn) {
      summaryBtn.classList.toggle("primary", module === "summary");
    }

    if (subtitleBtn) {
      subtitleBtn.classList.toggle("primary", module === "subtitle");
    }

    if (refreshSubtitleBtn) {
      refreshSubtitleBtn.style.display = module === "subtitle" ? "" : "none";
    }
  }

  function seekVideoTo(seconds) {
    const video = document.querySelector("video");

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

  /***********************
   * 配置面板
   ***********************/
  function showConfigView() {
    const epoch = beginRender();
    createPanel();

    const profiles = getApiProfiles();
    const activeId = getActiveApiProfileId();
    const activeProfile = getActiveApiProfile();

    const optionsHTML = profiles
      .map((p) => {
        return `<option value="${escapeHTML(p.id)}" ${p.id === activeId ? "selected" : ""}>${escapeHTML(p.name || "未命名配置")}</option>`;
      })
      .join("");

    const timeoutSeconds = Math.round(getRequestTimeout() / 1000);

    setContentHTML(`
      <div class="bili-ai-config">
        <div class="bili-ai-field-row">
          <div class="bili-ai-field">
            <label>当前 API 配置</label>
            <select id="bili-ai-api-profile-select">
              ${optionsHTML}
            </select>
          </div>

          <div class="bili-ai-field">
            <label>配置名称</label>
            <input id="bili-ai-api-profile-name" value="${escapeHTML(activeProfile?.name || "")}" placeholder="例如：OpenAI / OpenRouter / 硅基流动 / 本地模型">
          </div>
        </div>

        <div class="bili-ai-field">
          <label>Base URL（OpenAI 兼容接口）</label>
          <input id="bili-ai-api-base" value="${escapeHTML(activeProfile?.apiBase || DEFAULT_API_BASE)}" placeholder="例如：https://api.openai.com/v1">
          <div class="bili-ai-muted">
            支持 OpenAI、阿里云百炼兼容模式、OpenRouter、硅基流动等 OpenAI 兼容接口，一般填到 /v1 为止（如百炼的 compatible-mode/v1）。
          </div>
        </div>

        <div class="bili-ai-field">
          <label>API Key</label>
          <input id="bili-ai-api-key" value="${escapeHTML(activeProfile?.apiKey || "")}" placeholder="请输入 API Key" type="password">
        </div>

        <div class="bili-ai-field">
          <label>模型名称</label>
          <input id="bili-ai-api-model" value="${escapeHTML(activeProfile?.apiModel || DEFAULT_MODEL)}" placeholder="例如：gpt-4o-mini">
        </div>

        <div class="bili-ai-config-actions">
          <button class="primary" id="bili-ai-save-config">保存当前 API</button>
          <button id="bili-ai-add-config">新增 API</button>
          <button id="bili-ai-test-config">测试连接</button>
          <button id="bili-ai-delete-config">删除当前 API</button>
        </div>

        <div class="bili-ai-field">
          <label style="display:flex; align-items:center; gap:8px; cursor:pointer;">
            <input
              id="bili-ai-disable-thinking"
              type="checkbox"
              ${getDisableThinking() ? "checked" : ""}
              style="width:auto;"
            >
            关闭思考模式 / 禁用 Reasoning
          </label>
          <div class="bili-ai-muted">
            开启后会尽量关闭模型深度思考。若接口不支持，脚本会自动去掉相关参数重试。
          </div>
        </div>

        <div class="bili-ai-field">
          <label>请求超时时间，单位：秒</label>
          <input id="bili-ai-timeout-seconds" type="number" min="10" max="600" step="10" value="${timeoutSeconds}">
          <div class="bili-ai-muted">
            建议 60-180 秒。最小 10 秒，最大 600 秒。生成长视频总结时建议设置更长。
          </div>
        </div>

        <div class="bili-ai-field">
          <label>自定义总结 Prompt</label>
          <textarea id="bili-ai-summary-prompt" placeholder="请输入总结 Prompt">${escapeHTML(getSummaryPrompt())}</textarea>
        </div>

        <div class="bili-ai-config-actions">
          <button class="primary" id="bili-ai-save-prompt">保存 Prompt / 思考 / 超时</button>
          <button id="bili-ai-reset-prompt">恢复默认 Prompt</button>
        </div>

        <div class="bili-ai-muted">
          当前选择的 API 配置、自定义 Prompt、关闭思考模式和超时时间会用于「AI总结」和「重新生成」。
        </div>
      </div>
    `, epoch);

    $("#bili-ai-api-profile-select", panel).addEventListener("change", (e) => {
      setActiveApiProfileId(e.target.value);
      toast("已切换 API 配置");
      showConfigView();
    });

    $("#bili-ai-save-config", panel).addEventListener("click", () => {
      const profiles = getApiProfiles();
      const activeId = getActiveApiProfileId();
      const index = profiles.findIndex((p) => p.id === activeId);

      const nextProfile = {
        id: activeId || createProfileId(),
        name: $("#bili-ai-api-profile-name", panel).value.trim() || "未命名配置",
        apiBase: $("#bili-ai-api-base", panel).value.trim() || DEFAULT_API_BASE,
        apiKey: $("#bili-ai-api-key", panel).value.trim(),
        apiModel: $("#bili-ai-api-model", panel).value.trim() || DEFAULT_MODEL,
      };

      if (index >= 0) {
        profiles[index] = nextProfile;
      } else {
        profiles.push(nextProfile);
      }

      saveApiProfiles(profiles);
      setActiveApiProfileId(nextProfile.id);

      toast("API 配置已保存");
      showConfigView();
    });

    $("#bili-ai-add-config", panel).addEventListener("click", () => {
      const profiles = getApiProfiles();

      const newProfile = {
        id: createProfileId(),
        name: `新配置 ${profiles.length + 1}`,
        apiBase: DEFAULT_API_BASE,
        apiKey: "",
        apiModel: DEFAULT_MODEL,
      };

      profiles.push(newProfile);
      saveApiProfiles(profiles);
      setActiveApiProfileId(newProfile.id);

      toast("已新增 API 配置");
      showConfigView();
    });

    $("#bili-ai-delete-config", panel).addEventListener("click", () => {
      let profiles = getApiProfiles();
      const activeId = getActiveApiProfileId();

      if (profiles.length <= 1) {
        toast("至少保留一个 API 配置");
        return;
      }

      if (!confirm("确定删除当前 API 配置吗？")) return;

      profiles = profiles.filter((p) => p.id !== activeId);
      saveApiProfiles(profiles);
      setActiveApiProfileId(profiles[0].id);

      toast("API 配置已删除");
      showConfigView();
    });

    $("#bili-ai-test-config", panel).addEventListener("click", async () => {
      const base = $("#bili-ai-api-base", panel).value.trim() || DEFAULT_API_BASE;
      const key = $("#bili-ai-api-key", panel).value.trim();
      const model = $("#bili-ai-api-model", panel).value.trim() || DEFAULT_MODEL;

      if (!key) {
        toast("请先填写 API Key");
        return;
      }

      const testEpoch = beginRender();
      setContentLoading("正在测试连接...", testEpoch);

      try {
        await callOpenAI({
          apiBase: base,
          apiKey: key,
          model,
          messages: [{ role: "user", content: "请回复：连接成功" }],
          max_tokens: 256,
        });
        if (testEpoch !== renderEpoch) return;

        toast("连接成功");
        showConfigView();
      } catch (err) {
        setContentError(`测试失败：\n${err.message || err}`, testEpoch);
      }
    });

    $("#bili-ai-save-prompt", panel).addEventListener("click", () => {
      const prompt = $("#bili-ai-summary-prompt", panel).value.trim();

      if (!prompt) {
        toast("Prompt 不能为空");
        return;
      }

      const disableThinking = $("#bili-ai-disable-thinking", panel)?.checked ?? true;
      const timeoutSeconds = Number($("#bili-ai-timeout-seconds", panel)?.value || 120);

      setSummaryPrompt(prompt);
      setDisableThinking(disableThinking);
      setRequestTimeout(timeoutSeconds * 1000);

      toast(`已保存：Prompt / ${disableThinking ? "已关闭思考" : "未关闭思考"} / 超时 ${clamp(timeoutSeconds, 10, 600)} 秒`);
    });

    $("#bili-ai-reset-prompt", panel).addEventListener("click", () => {
      if (!confirm("确定恢复默认总结 Prompt 吗？")) return;

      setSummaryPrompt(DEFAULT_SUMMARY_PROMPT);
      toast("已恢复默认 Prompt");
      showConfigView();
    });
  }

  /***********************
   * 当前播放器视频识别
   ***********************/
  function getCurrentVideoKey() {
    const perfInfo = core.getLatestPlayerInfoFromPerformance();
    const bvid = core.getBvid(perfInfo) || perfInfo.bvid || "";
    const aid = core.getAid(perfInfo) || perfInfo.aid || "";
    const cid = perfInfo.cid || "";
    const p = core.getCurrentPageIndex();

    if (cid) return `cid=${cid}`;
    if (bvid) return `bvid=${bvid}::p=${p}`;
    if (aid) return `aid=${aid}::p=${p}`;

    return `${location.pathname}${location.search}`;
  }

  /***********************
   * 会话内 AI 总结缓存：sessionStorage 按标签页自动失效，不查有效期
   ***********************/
  const SESSION_CACHE_PREFIX = "bili_ai_summary_cache::";

  function subtitleFingerprint(text) {
    const s = String(text || "");
    return `${s.length}:${s.slice(0, 120)}:${s.slice(-120)}`;
  }

  // 以当前页面 URL 的 BV/av 号 + 分P 作为稳定唯一 ID，
  // 不使用 performance 中的 cid（B站预加载其它视频时会串号）
  function getVideoCacheKey() {
    const pathMatch = location.pathname.match(/\/(?:video|bangumi\/play)\/(BV[0-9A-Za-z]+|av\d+)/);
    if (pathMatch) return `${pathMatch[1]}::p=${core.getCurrentPageIndex()}`;
    const perf = core.getLatestPlayerInfoFromPerformance();
    const bvid = core.getBvid(perf) || perf.bvid || perf.aid;
    if (bvid) return `${bvid}::p=${core.getCurrentPageIndex()}`;
    return `${location.pathname}${location.search}`;
  }

  function getSessionCacheKey() {
    return SESSION_CACHE_PREFIX + getVideoCacheKey();
  }

  function getCachedSummary(subtitleText) {
    try {
      const raw = sessionStorage.getItem(getSessionCacheKey());
      if (!raw) return null;
      const entry = JSON.parse(raw);
      if (!entry || !entry.text || entry.fingerprint !== subtitleFingerprint(subtitleText)) return null;
      return entry.text;
    } catch (_) {
      return null;
    }
  }

  function setCachedSummary(subtitleText, text) {
    try {
      sessionStorage.setItem(
        getSessionCacheKey(),
        JSON.stringify({
          text,
          fingerprint: subtitleFingerprint(subtitleText),
        }),
      );
    } catch (_) {}
  }

  function deleteCachedSummary() {
    try {
      sessionStorage.removeItem(getSessionCacheKey());
    } catch (_) {}
  }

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

  async function generateSummary(force = false) {
    if (isGenerating) {
      toast("正在生成中，请稍候");
      return;
    }

    const epoch = beginRender();
    setActiveModule("summary");

    if (latestSummaryText && !force) {
      setContentMarkdown(latestSummaryText, { epoch });
      toast("已显示上次 AI 总结。如需重新生成，请点「重新生成」");
      return;
    }

    if (!getApiKey()) {
      toast("请先配置 API Key");
      showConfigView();
      return;
    }

    try {
      isGenerating = true;

      if (!latestSubtitleText) {
        setContentLoading("正在识别当前播放器视频并读取字幕...", epoch);
        latestSubtitleText = await loadSubtitle();
        if (epoch !== renderEpoch) return;
      }

      setSubtitleInfo(`已读取当前播放器字幕：${latestSubtitleText.length} 字`, "", epoch);

      if (!force) {
        const cached = getCachedSummary(latestSubtitleText);
        if (cached) {
          setContentMarkdown(cached, { saveAsSummary: true, epoch });
          return;
        }
      }

      setContentLoading(force ? "正在重新生成 AI 总结..." : "正在首次生成 AI 总结...", epoch);

      const chunks = splitSubtitle(latestSubtitleText);
      let partials = [];

      if (chunks.length === 1) {
        partials = [await summarizeChunk(chunks[0], 1, 1)];
      } else {
        partials = await runWithConcurrency(
          chunks.map((chunk, index) => async () => {
            setContentLoading(`正在总结分段 ${index + 1}/${chunks.length}...`, epoch);
            return summarizeChunk(chunk, index + 1, chunks.length);
          }),
          2,
        );
      }
      if (epoch !== renderEpoch) return;

      let finalText;

      if (partials.length === 1) {
        finalText = partials[0];
      } else {
        setContentLoading("正在整合分段总结...", epoch);
        finalText = await mergeSummaries(partials);
      }
      if (epoch !== renderEpoch) return;

      setContentMarkdown(finalText, { saveAsSummary: true, epoch });
      setCachedSummary(latestSubtitleText, finalText);
      toast(force ? "已重新生成总结" : "首次总结完成");
    } catch (err) {
      setContentError(`生成失败：\n${err.message || err}`, epoch);
    } finally {
      isGenerating = false;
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
              ? `请先写 ## 核心结论（2-4 段概括整个视频的主题、核心结论与主要脉络，不按时间线罗列），再按时间顺序写分时段总结。\n\n`
              : `本段只输出按时间开头的分时段要点，不要写核心结论或开场概述。\n\n`) +
            `字幕：\n${chunk}`,
        },
      ],
      temperature: 0.25,
      max_tokens: 4096,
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
            partials.map((p, i) => `## 分段 ${i + 1}\n${p}`).join("\n\n"),
        },
      ],
      temperature: 0.25,
      max_tokens: 4096,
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

  /***********************
   * 字幕分段
   ***********************/
  async function showOutline() {
    const epoch = beginRender();
    try {
      setActiveModule("subtitle");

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

  function buildSubtitleSegments(text) {
    const lines = text.split(/\n+/).filter(Boolean);

    if (!lines.length) {
      return "没有可用字幕。";
    }

    const items = lines.map((line) => {
      const match = line.match(/^\[([0-9:]+)\]\s*(.*)$/);
      const time = match ? match[1] : "00:00";
      const content = match ? match[2] : line;

      return {
        time,
        seconds: core.timeToSeconds(time),
        content,
      };
    });

    const groups = [];
    let current = [];
    let startTime = "00:00";
    let startSecond = 0;

    const MAX_LINES = 12;
    const MAX_SECONDS = 90;

    for (const item of items) {
      if (!current.length) {
        startTime = item.time;
        startSecond = item.seconds;
      }

      const tooManyLines = current.length >= MAX_LINES;
      const tooLongTime = item.seconds - startSecond >= MAX_SECONDS;

      if (current.length && (tooManyLines || tooLongTime)) {
        groups.push({
          time: startTime,
          lines: current,
        });

        current = [];
        startTime = item.time;
        startSecond = item.seconds;
      }

      current.push(item);
    }

    if (current.length) {
      groups.push({
        time: startTime,
        lines: current,
      });
    }

    let md = "# 字幕分段\n\n";

    groups.forEach((group, index) => {
      const first = group.lines[0]?.content || "";
      const title = first.length > 32 ? first.slice(0, 32) + "..." : first;

      md += `## [${group.time}] 第 ${index + 1} 段：${title}\n\n`;

      group.lines.forEach((item) => {
        md += `- [${item.time}] ${item.content}\n`;
      });

      md += "\n";
    });

    return md;
  }

  /***********************
   * 复制
   ***********************/
  async function copyCurrentResult() {
    const text = latestDisplayText || latestSummaryText || latestSubtitleText;

    if (!text) {
      toast("暂无可复制内容");
      return;
    }

    try {
      await navigator.clipboard.writeText(text);
      toast("已复制当前显示内容");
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
        toast("已复制当前显示内容");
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
    latestDisplayText = "";
    currentModule = "subtitle";
    isGenerating = false;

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
        showDefaultSubtitleSegments();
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
})();
