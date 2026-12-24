/* ai-summary 子模块：API 配置 / 偏好读写
 * 构建时与同目录其他文件按序合并到同一个 IIFE，共享词法作用域。
 */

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
