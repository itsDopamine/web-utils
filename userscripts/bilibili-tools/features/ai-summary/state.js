/* ai-summary 子模块：共享状态、常量与基础工具
 * 构建时与同目录其他文件按序合并到同一个 IIFE，共享词法作用域。
 */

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

  const BILI_PROMPTS = globalThis.__BILI_PROMPTS__ || {};
  const DEFAULT_SUMMARY_PROMPT = BILI_PROMPTS.summary || "";
  const MINDMAP_FORMAT_INSTRUCTION = BILI_PROMPTS.mindmap || "";

  let panel = null;
  let isPanelOpen = false;
  let latestSubtitleText = "";
  let latestSummaryText = "";
  let latestMindmap = null;
  let latestDisplayText = "";
  let mmScale = 1;

  let currentModule = "subtitle"; // subtitle / summary

  let isGenerating = false;
  let renderEpoch = 0; // 视图内容写入的版本号，过期的流程不得覆盖面板
  let generationId = 0; // 生成任务编号，仅由新任务或主动取消推进，与视图切换解耦
  let latestLoadingText = ""; // 生成中的进度文案，切回面板时恢复
  let latestError = ""; // 最近一次生成失败信息，切回面板时恢复
  let reuseSummaryActive = false; // 当前显示的是复用/缓存总结（仅在 AI总结面板展示标签）

  function beginRender() {
    renderEpoch += 1;
    return renderEpoch;
  }

  function setGenerating(flag) {
    isGenerating = !!flag;
    if (typeof setGeneratingControls === "function") setGeneratingControls();
  }

  function cancelGeneration() {
    generationId += 1;
    setGenerating(false);
    latestLoadingText = "";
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

  const GENERATING_TEXT = "正在生成 AI 总结与思维导图...";
  const COPY_TARGETS = {
    summary: { label: "AI 总结", button: "复制总结" },
    mindmap: { label: "思维导图 JSON", button: "复制导图" },
    subtitle: { label: "字幕分段", button: "复制字幕" },
  };
  const toast = (message, duration) => app.toast(message, duration);
