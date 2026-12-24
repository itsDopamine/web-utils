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
