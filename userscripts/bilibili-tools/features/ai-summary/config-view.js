/* ai-summary 子模块：配置面板交互
 * 构建时与同目录其他文件按序合并到同一个 IIFE，共享词法作用域。
 */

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
