// ==UserScript==
// @name         B站字幕工具（bilibili-tools）
// @namespace    https://github.com/itsDopamine
// @homepage     https://github.com/itsDopamine/web-utils
// @supportURL   https://github.com/itsDopamine/web-utils/issues
// @version      1.2.3
// @description  B站/Bilibili 字幕工具｜一键把视频变成字幕与 AI 笔记：批量下载 SRT/TXT/JSON、AI 总结、思维导图、时间戳跳转，网课学习必备
// @author       itsDopamine
// @icon         data:image/png;base64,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
// @match        https://www.bilibili.com/video/*
// @match        https://www.bilibili.com/list/*
// @match        https://www.bilibili.com/bangumi/play/*
// @grant        GM_xmlhttpRequest
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_deleteValue
// @grant        GM_registerMenuCommand
// @connect      *
// @license      GPL-3.0
// @run-at       document-idle
// ==/UserScript==

globalThis.__BILI_SHELL_CONFIG__ = {"layout":"tabs","order":["ai","batch"],"launcherText":"字幕工具","launcherTitle":"B站字幕工具","defaultWidth":480,"minWidth":420,"maxWidth":960,"storage":{"fabPos":"bili_app_suite_fab_pos","panelWidth":"bili_app_suite_panel_width"}};
globalThis.__BILI_STYLES__ = {"ai":"#bili-ai-summary-panel {\r\n  width: 100%;\r\n  min-height: 0;\r\n  background: var(--bili-bg);\r\n  color: var(--bili-text);\r\n  overflow: hidden;\r\n  display: flex;\r\n  flex-direction: column;\r\n}\r\n\r\n/* 标题栏 .bili-app-head 及其按钮、副标题由 styles/common.css 统一维护 */\r\n.bili-ai-content {\r\n  flex: 1 1 auto;\r\n  min-height: 0;\r\n  overflow-y: auto;\r\n  overflow-x: hidden;\r\n  overscroll-behavior: contain;\r\n  padding: 14px;\r\n  font-size: 14px;\r\n  line-height: 1.75;\r\n}\r\n\r\n.bili-ai-content h1,\r\n.bili-ai-content h2,\r\n.bili-ai-content h3 {\r\n  margin: 14px 0 8px;\r\n  line-height: 1.4;\r\n  font-weight: 700;\r\n  color: var(--bili-text);\r\n}\r\n\r\n.bili-ai-content h1 {\r\n  font-size: 19px;\r\n}\r\n.bili-ai-content h2 {\r\n  font-size: 16px;\r\n  padding-left: 8px;\r\n  border-left: 3px solid var(--bili-primary);\r\n}\r\n.bili-ai-content h3 {\r\n  font-size: 15px;\r\n}\r\n.bili-ai-content p {\r\n  margin: 8px 0;\r\n}\r\n.bili-ai-content ul {\r\n  padding-left: 20px;\r\n  margin: 8px 0;\r\n}\r\n.bili-ai-content li {\r\n  margin: 4px 0;\r\n}\r\n\r\n.bili-ai-content code {\r\n  background: var(--bili-surface);\r\n  padding: 1px 4px;\r\n  border-radius: 4px;\r\n}\r\n\r\n.bili-ai-time {\r\n  display: inline-block;\r\n  padding: 1px 7px;\r\n  margin-right: 4px;\r\n  border-radius: 999px;\r\n  background: rgba(0, 161, 214, 0.12);\r\n  color: var(--bili-primary);\r\n  font-size: 12px;\r\n  font-weight: 700;\r\n  cursor: pointer;\r\n  user-select: none;\r\n  white-space: nowrap;\r\n}\r\n\r\n.bili-ai-time:hover {\r\n  background: rgba(0, 161, 214, 0.22);\r\n  color: #008ac0;\r\n}\r\n\r\n.bili-ai-loading {\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  gap: 10px;\r\n  color: var(--bili-muted);\r\n  padding: 26px 8px;\r\n  text-align: center;\r\n}\r\n\r\n.bili-ai-spinner {\r\n  width: 26px;\r\n  height: 26px;\r\n  border: 3px solid rgba(0, 161, 214, 0.18);\r\n  border-top-color: var(--bili-primary);\r\n  border-radius: 50%;\r\n  animation: biliAiSpin 0.8s linear infinite;\r\n}\r\n\r\n@keyframes biliAiSpin {\r\n  to {\r\n    transform: rotate(360deg);\r\n  }\r\n}\r\n\r\n.bili-ai-footer {\r\n  flex: 0 0 auto;\r\n  position: sticky;\r\n  bottom: 0;\r\n  padding: 10px;\r\n  background: var(--bili-bg);\r\n  border-top: 1px solid var(--bili-border);\r\n  display: flex;\r\n  gap: 8px;\r\n}\r\n\r\n.bili-ai-footer button {\r\n  flex: 1 1 0;\r\n  min-width: 0;\r\n  padding: 8px 4px;\r\n}\r\n\r\n.bili-ai-config {\r\n  display: grid;\r\n  gap: 10px;\r\n}\r\n\r\n/* 配置面板前两项（当前 API 配置 + 配置名称）并排一行 */\r\n.bili-ai-field-row {\r\n  display: grid;\r\n  grid-template-columns: 1fr 1fr;\r\n  gap: 10px;\r\n}\r\n\r\n.bili-ai-field label {\r\n  display: block;\r\n  font-size: 12px;\r\n  color: var(--bili-muted);\r\n  margin-bottom: 4px;\r\n}\r\n\r\n.bili-ai-field input,\r\n.bili-ai-field select,\r\n.bili-ai-field textarea {\r\n  width: 100%;\r\n  box-sizing: border-box;\r\n  border: 1px solid var(--bili-border);\r\n  border-radius: 8px;\r\n  padding: 8px 9px;\r\n  outline: none;\r\n  font-size: 13px;\r\n  background: var(--bili-bg);\r\n  color: var(--bili-text);\r\n}\r\n\r\n.bili-ai-field textarea {\r\n  min-height: 150px;\r\n  resize: vertical;\r\n  line-height: 1.5;\r\n  font-family: inherit;\r\n}\r\n\r\n.bili-ai-config-actions {\r\n  display: flex;\r\n  gap: 8px;\r\n  flex-wrap: wrap;\r\n}\r\n\r\n.bili-ai-config-actions button {\r\n  padding: 8px 10px;\r\n}\r\n\r\n.bili-ai-error {\r\n  color: var(--bili-err);\r\n  white-space: pre-wrap;\r\n}\r\n\r\n.bili-ai-muted {\r\n  color: var(--bili-muted);\r\n  font-size: 13px;\r\n}\r\n\r\n#bili-ai-summary-panel .bili-app-head-title b {\r\n  display: flex;\r\n  align-items: center;\r\n  height: 20px;\r\n  line-height: 20px;\r\n  overflow: hidden;\r\n  white-space: nowrap;\r\n}\r\n.bili-ai-reuse-tag {\r\n  flex: 0 1 auto;\r\n  min-width: 0;\r\n  margin-left: 8px;\r\n  padding: 0 6px;\r\n  border-radius: 6px;\r\n  background: var(--bili-surface);\r\n  color: var(--bili-primary);\r\n  font-size: 11px;\r\n  font-weight: 500;\r\n  line-height: 16px;\r\n  white-space: nowrap;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n}\r\n\r\n/* 思维导图 */\r\n.bili-ai-mm-toolbar {\r\n  margin-bottom: 10px;\r\n}\r\n.bili-ai-mm-toolbar-row {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  gap: 6px;\r\n}\r\n.bili-ai-mm-toolbar-row button {\r\n  padding: 5px 9px;\r\n  font-size: 11px;\r\n}\r\n.bili-ai-mm-toolbar-row button.primary {\r\n  margin-left: auto;\r\n}\r\n.bili-ai-mm-toolbar-row button.primary + button {\r\n  margin-left: 0;\r\n}\r\n.bili-ai-mm-zoom {\r\n  min-width: 42px;\r\n  text-align: center;\r\n  font-size: 11px;\r\n  color: var(--bili-muted);\r\n  font-variant-numeric: tabular-nums;\r\n}\r\n.bili-ai-mm-hint {\r\n  margin-top: 6px;\r\n  font-size: 11px;\r\n  color: var(--bili-muted);\r\n  white-space: nowrap;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n}\r\n.bili-ai-content:has(.bili-ai-mm-canvas) {\r\n  display: flex;\r\n  flex-direction: column;\r\n}\r\n.bili-ai-mm-canvas {\r\n  flex: 1 1 auto;\r\n  display: flex;\r\n  overflow: auto;\r\n  position: relative;\r\n  border: 1px solid var(--bili-border);\r\n  border-radius: 8px;\r\n  background: var(--bili-card);\r\n  min-height: 200px;\r\n  cursor: grab;\r\n  user-select: none;\r\n  -webkit-user-select: none;\r\n}\r\n.bili-ai-mm-canvas.dragging {\r\n  cursor: grabbing;\r\n}\r\n.bili-ai-mm-stage {\r\n  position: relative;\r\n  flex: 0 0 auto;\r\n  margin: auto;\r\n}\r\n.bili-ai-mm-svg {\r\n  display: block;\r\n  transform-origin: 0 0;\r\n  user-select: none;\r\n  -webkit-user-select: none;\r\n}\r\n.bili-ai-mm-svg,\r\n.bili-ai-mm-svg * {\r\n  pointer-events: auto;\r\n}\r\n.bili-ai-mm-node[data-time] {\r\n  cursor: pointer;\r\n}\r\n.bili-ai-mm-empty {\r\n  padding: 28px 12px;\r\n  text-align: center;\r\n  color: var(--bili-muted);\r\n  font-size: 13px;\r\n}\r\n","batch":"#blbd-panel {\r\n  width: 100%;\r\n  min-height: 0;\r\n  display: flex;\r\n  flex-direction: column;\r\n  background: var(--bili-bg);\r\n  font-family: inherit;\r\n  color: var(--bili-text);\r\n}\r\n/* 标题栏 .bili-app-head 及其按钮、副标题由 styles/common.css 统一维护 */\r\n#blbd-body {\r\n  flex: 1 1 auto;\r\n  min-height: 0;\r\n  padding: 12px 14px;\r\n  overflow-y: auto;\r\n  font-size: 13px;\r\n  line-height: 1.6;\r\n}\r\n#blbd-list-head {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 8px;\r\n  margin-bottom: 6px;\r\n}\r\n.blbd-check-all {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  font-size: 12px;\r\n  color: var(--bili-muted);\r\n  cursor: pointer;\r\n  user-select: none;\r\n}\r\n.blbd-check-all input {\r\n  width: 15px;\r\n  height: 15px;\r\n  margin: 0;\r\n  cursor: pointer;\r\n}\r\n#blbd-opts {\r\n  display: grid;\r\n  grid-template-columns: 1fr 1fr;\r\n  gap: 8px;\r\n  margin-bottom: 10px;\r\n}\r\n#blbd-opts label {\r\n  display: block;\r\n  font-size: 11px;\r\n  color: var(--bili-muted);\r\n  margin-bottom: 2px;\r\n}\r\n#blbd-opts input,\r\n#blbd-opts select {\r\n  width: 100%;\r\n  box-sizing: border-box;\r\n  padding: 5px 6px;\r\n  border: 1px solid var(--bili-border);\r\n  border-radius: 6px;\r\n  font-size: 12px;\r\n  font-family: inherit;\r\n  background: var(--bili-bg);\r\n}\r\n#blbd-opts input:focus,\r\n#blbd-opts select:focus {\r\n  outline: none;\r\n  border-color: var(--bili-primary);\r\n}\r\n#blbd-list {\r\n  background: var(--bili-card);\r\n  border-radius: 6px;\r\n  padding: 8px;\r\n  margin-bottom: 10px;\r\n  max-height: 180px;\r\n  overflow-y: auto;\r\n  border: 1px solid var(--bili-border);\r\n}\r\n#blbd-list .blbd-item {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  padding: 3px 0;\r\n  font-size: 12px;\r\n}\r\n#blbd-list .blbd-item input {\r\n  margin: 0;\r\n}\r\n#blbd-list .blbd-item .t {\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n  flex: 1;\r\n}\r\n#blbd-list .blbd-empty {\r\n  color: var(--bili-muted);\r\n  font-size: 12px;\r\n  text-align: center;\r\n  padding: 10px 0;\r\n}\r\n#blbd-actions {\r\n  display: flex;\r\n  gap: 8px;\r\n  flex: 0 0 auto;\r\n  margin-left: auto;\r\n}\r\n#blbd-actions button {\r\n  padding: 5px 8px;\r\n  white-space: nowrap;\r\n}\r\n#blbd-stop:not(:disabled) {\r\n  background: var(--bili-err);\r\n  color: #fff;\r\n}\r\n#blbd-stop:not(:disabled):hover {\r\n  background: #e04375;\r\n}\r\n#blbd-log:empty {\r\n  display: none;\r\n}\r\n#blbd-log {\r\n  background: var(--bili-card);\r\n  border-radius: 6px;\r\n  padding: 8px;\r\n  max-height: 160px;\r\n  overflow-y: auto;\r\n  font-size: 12px;\r\n  color: var(--bili-muted);\r\n  white-space: pre-wrap;\r\n  word-break: break-word;\r\n}\r\n#blbd-log .ok {\r\n  color: var(--bili-ok);\r\n}\r\n#blbd-log .err {\r\n  color: var(--bili-err);\r\n}\r\n#blbd-log .warn {\r\n  color: var(--bili-warn);\r\n}\r\n"};
globalThis.__BILI_COMMON_CSS__ = "/* 公共样式（唯一维护处）：配色变量、按钮、表单、滚动条、深色模式 */\n.bili-app-panel {\n  --bili-bg: #fff;\n  --bili-card: #f6f7f8;\n  --bili-surface: #f1f2f3;\n  --bili-surface-hover: #e3e5e7;\n  --bili-text: #18191c;\n  --bili-muted: #61666d;\n  --bili-border: #e3e5e7;\n  --bili-primary: #00a1d6;\n  --bili-primary-hover: #0092c2;\n  --bili-disabled: #c9d3dc;\n  --bili-scrollbar: rgba(0, 0, 0, 0.2);\n  --bili-scrollbar-hover: rgba(0, 0, 0, 0.38);\n  --bili-ok: #2ac864;\n  --bili-warn: #f6a609;\n  --bili-err: #f25d8e;\n  --bili-panel-min-height: 440px;\n  --bili-panel-max-height: 540px;\n}\n\nhtml[data-theme=\"dark\"] .bili-app-panel,\nbody.dark .bili-app-panel {\n  --bili-bg: #202124;\n  --bili-card: #292a2d;\n  --bili-surface: #3a3b3f;\n  --bili-surface-hover: #4a4b50;\n  --bili-text: #e3e5e7;\n  --bili-muted: #a2a7ad;\n  --bili-border: rgba(255, 255, 255, 0.12);\n  --bili-scrollbar: rgba(255, 255, 255, 0.24);\n  --bili-scrollbar-hover: rgba(255, 255, 255, 0.42);\n}\n\n/* 面板高度只由可用空间与统一 min/max 决定，与当前 Tab 内容无关，切换 Tab 时高度恒定 */\n.bili-app-panel {\n  height: min(var(--bili-panel-max-height), var(--bili-panel-available, 100vh));\n  min-height: min(var(--bili-panel-min-height), var(--bili-panel-available, 100vh));\n  max-height: var(--bili-panel-max-height);\n}\n\n/* 各模块标题栏统一高度与副标题单行省略 */\n.bili-app-head {\n  flex: 0 0 auto;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  min-height: 58px;\n  box-sizing: border-box;\n  padding: 10px 14px;\n  border-bottom: 1px solid var(--bili-border);\n}\n.bili-app-head-title {\n  flex: 1 1 auto;\n  min-width: 0;\n}\n.bili-app-head-title b {\n  display: block;\n  font-size: 14px;\n  font-weight: 700;\n  line-height: 20px;\n}\n.bili-app-head-sub {\n  height: 16px;\n  line-height: 16px;\n  font-size: 11px;\n  color: var(--bili-muted);\n  margin-top: 2px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.bili-app-head-sub.loading {\n  color: var(--bili-ok);\n}\n.bili-app-head-sub.ok {\n  color: var(--bili-primary);\n}\n.bili-app-head-sub.err {\n  color: var(--bili-err);\n}\n.bili-app-head-actions {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex: 0 0 auto;\n}\n.bili-app-head-actions button {\n  padding: 5px 8px;\n  white-space: nowrap;\n}\n\n.bili-app-panel button {\n  font-family: inherit;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--bili-text);\n  background: var(--bili-surface);\n  border: none;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: background 0.15s, color 0.15s;\n}\n\n.bili-app-panel button:hover {\n  background: var(--bili-surface-hover);\n}\n\n.bili-app-panel button.primary,\n.bili-app-panel button.active,\n.bili-app-panel #blbd-run {\n  background: var(--bili-primary);\n  color: #fff;\n}\n\n.bili-app-panel button.primary:hover,\n.bili-app-panel button.active:hover,\n.bili-app-panel #blbd-run:hover {\n  background: var(--bili-primary-hover);\n}\n\n.bili-app-panel button:disabled {\n  background: var(--bili-disabled);\n  color: #fff;\n  cursor: not-allowed;\n}\n\n.bili-app-panel input,\n.bili-app-panel select,\n.bili-app-panel textarea {\n  border-color: var(--bili-border);\n  color: var(--bili-text);\n}\n\n.bili-app-panel input:focus,\n.bili-app-panel select:focus,\n.bili-app-panel textarea:focus {\n  border-color: var(--bili-primary);\n}\n\n.bili-app-panel,\n.bili-app-panel * {\n  scrollbar-width: thin;\n  scrollbar-color: var(--bili-scrollbar) transparent;\n}\n\n.bili-app-panel ::-webkit-scrollbar {\n  width: 8px;\n  height: 8px;\n}\n\n.bili-app-panel ::-webkit-scrollbar-track {\n  background: transparent;\n}\n\n.bili-app-panel ::-webkit-scrollbar-thumb {\n  background: var(--bili-scrollbar);\n  border: 2px solid transparent;\n  border-radius: 99px;\n  background-clip: content-box;\n}\n\n.bili-app-panel ::-webkit-scrollbar-thumb:hover {\n  background: var(--bili-scrollbar-hover);\n  background-clip: content-box;\n}";
globalThis.__BILI_PROMPTS__ = {"summary":"请你根据视频字幕生成中文 Markdown 总结。\n\n输出结构（严格按以下顺序）：\n\n一、核心结论（放在最前面）\n\n- 用 2-4 段概括整个视频的主题、核心结论、背景与主要脉络，不按时间线罗列。\n- 标题使用：## 核心结论\n\n二、分时段总结\n\n- 必须按字幕中的时间顺序分段总结。\n- 每个主要小节标题必须以时间开头，例如：## [03:20] 主题内容。\n- 每个时间段下面写 2-4 条要点。\n- 所有时间必须保留为 [mm:ss] 或 [hh:mm:ss] 格式。\n\n通用要求：\n\n1. 保留关键观点、重要细节、结论和转折。\n2. 不要编造字幕中没有的信息。\n3. 不要输出无关寒暄。","mindmap":"在总结之后，额外输出一份与总结内容一致的思维导图 JSON，总结和思维导图用定界符分隔。严格遵循下面格式：第一行必须是 <<<SUMMARY>>>，最后一行必须是 <<<END>>>，定界符之外不要附加任何解释文字，JSON 不要放在 Markdown 代码块中：\n\n<<<SUMMARY>>>\n\n（完整中文 Markdown 总结，固定包含 ## 核心结论，再按时间顺序写分时段总结）\n\n<<<MINDMAP>>>\n\n{\"name\":\"视频主题\",\"children\":[{\"name\":\"核心议题一\",\"children\":[{\"name\":\"关键论点\",\"time\":200,\"children\":[{\"name\":\"支撑该论点的数据或案例\"}]}]},{\"name\":\"核心议题二\",\"children\":[{\"name\":\"关键论点二\"}]}]}\n\n<<<END>>>\n\n思维导图目标：读者不读全文，单看导图就能快速客观掌握视频主旨、主要观点、支撑依据。按内容观点逻辑归类组织，不要直接把时间线目录平移过来；时间戳仅作为论据定位锚点，不作为分类维度。\n\n组织规则：\n\n1. 根节点：视频主题，8–14 个中文字符，不带书名号、标点符号。\n2. 一级节点：3–6 个核心议题 / 核心主张，按内容重要程度排序；跨时段合并同类信息，禁止按视频叙事顺序罗列零散事件，禁止设置“核心结论”“时间线”这类模板节点，一级节点不加 time。\n3. 二级节点：对应议题下的关键论点、证据、对比、案例、影响；每个一级分支下控制 2–5 条；存在对立观点时并列分开写，保留原文限定词，不将推测表述为确定事实。\n4. 三级节点（可选）：仅当一条论点包含多条并列数据、案例、来源时使用，收拢分项信息；二级节点本身一句话就能说明白则不新增三级；单条二级下三级不超过 3 条。\n5. 层级上限：根节点 → 一级 → 二级 → 三级，最多四层；全部节点总数严格控制在 30 个以内（建议 18–26 个），所有 name 文字合计不超过 500 字，禁止逐句搬运总结；事件多时合并次要事件，优先保留最能代表视频主旨的议题。\n\n文案规范：\n\n- 根节点：8–14 字；一级节点：6–24 字；二级节点：10–38 字；三级节点：14–60 字。\n- 统一使用短语或短句，一眼可读；一个节点只承载单一信息，不使用“并且、以及”拼接多个事实；不带句号、逗号、省略号。\n- 保留关键数字、对比关系、主体、限定修饰词（如“据视频称、部分、并非”），剔除客套铺垫、修饰性形容词。\n\n时间戳规范：\n\n- 只在可定位回看的论据、案例、数据节点上加时间标记；根节点、一级节点一律不加 time。\n- 时间戳只填在独立的 `time` 字段（秒数整数，如 3 分 20 秒填 200），`name` 中不要写 `[mm:ss]` 或任何时间文字，时间戳由样式单独渲染成可点击跳转的时间标签。\n\n客观性与 JSON 格式强制约束：\n\n- 导图信息只能取自前面生成的 SUMMARY，严禁编造原文不存在的信息，不添加个人主观评价，同一条信息不要多处重复。\n- 必须完整输出 <<<SUMMARY>>>、<<<MINDMAP>>>、<<<END>>> 三个定界符，且 JSON 完整闭合，不得在半句中截断。\n- JSON 语法必须合法：全部双引号，无尾逗号，无注释，无代码标记。"};
globalThis.__BILI_AVATAR__ = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 768 768' width='1536' height='1536'%3E %3Cdefs%3E %3ClinearGradient id='screen' gradientUnits='userSpaceOnUse' x1='171.5' y1='244.5' x2='436.2' y2='476.3'%3E %3Cstop offset='0' stop-color='%234fa9ef'/%3E %3Cstop offset='.25' stop-color='%234e99e9'/%3E %3Cstop offset='.5' stop-color='%23567ceb'/%3E %3Cstop offset='.75' stop-color='%238462f2'/%3E %3Cstop offset='1' stop-color='%23bc68f9'/%3E %3C/linearGradient%3E %3ClinearGradient id='card' gradientUnits='userSpaceOnUse' x1='404' y1='296' x2='625' y2='571'%3E %3Cstop offset='0' stop-color='%23a3cffe'/%3E %3Cstop offset='.55' stop-color='%23c9d9ff'/%3E %3Cstop offset='1' stop-color='%23eee4fd'/%3E %3C/linearGradient%3E %3CradialGradient id='play' cx='50%25' cy='50%25' r='70%25'%3E %3Cstop offset='0' stop-color='%237ffcff'/%3E %3Cstop offset='.55' stop-color='%2353fff7'/%3E %3Cstop offset='1' stop-color='%233ffef3'/%3E %3C/radialGradient%3E %3CclipPath id='win'%3E %3Crect x='156.5' y='216' width='440.5' height='335.5' rx='21'/%3E %3C/clipPath%3E %3Cfilter id='cardShadow' x='-15%25' y='-10%25' width='135%25' height='125%25'%3E %3CfeDropShadow dx='2' dy='6' stdDeviation='7' flood-color='%230b2050' flood-opacity='.26'/%3E %3C/filter%3E %3Cfilter id='bubbleShadow' x='-15%25' y='-15%25' width='135%25' height='140%25'%3E %3CfeDropShadow dx='2' dy='8' stdDeviation='9' flood-color='%23102c60' flood-opacity='.22'/%3E %3C/filter%3E %3Cfilter id='playShadow' x='-20%25' y='-20%25' width='150%25' height='150%25'%3E %3CfeDropShadow dx='3' dy='4' stdDeviation='2' flood-color='%236b63f0' flood-opacity='.55'/%3E %3C/filter%3E %3C/defs%3E %3Ccircle cx='384' cy='384' r='384' fill='%2318396e'/%3E %3Cg clip-path='url(%23win)'%3E %3Crect x='156.5' y='216' width='440.5' height='42' fill='%23f0f2fe'/%3E %3Crect x='156.5' y='258' width='440.5' height='231' fill='url(%23screen)'/%3E %3Crect x='156.5' y='489' width='440.5' height='4' fill='%23a994fb'/%3E %3Crect x='156.5' y='489' width='135.5' height='4' fill='%233cfff4'/%3E %3Crect x='156.5' y='493' width='440.5' height='58.5' fill='%23f2f5fe'/%3E %3C/g%3E %3Ccircle cx='183.5' cy='238.5' r='6.5' fill='%23e058de'/%3E %3Ccircle cx='208.5' cy='238.5' r='6.5' fill='%232df7e7'/%3E %3Ccircle cx='233' cy='238.5' r='6.5' fill='%23c3dafa'/%3E %3Crect x='529' y='236' width='44' height='6' rx='3' fill='%23d7e3f9'/%3E %3Cpath d='M263 340.5a6 6 0 0 1 9-5.2l61 40.5a6 6 0 0 1 0 10.4l-61 40.5a6 6 0 0 1-9-5.2Z' fill='url(%23play)' filter='url(%23playShadow)'/%3E %3Ccircle cx='200.5' cy='522' r='14' fill='%23365aae'/%3E %3Cpath d='M197.5 516.2a1.2 1.2 0 0 1 1.8-1l8 5.8a1.2 1.2 0 0 1 0 2l-8 5.8a1.2 1.2 0 0 1-1.8-1Z' fill='%23f2f5fe'/%3E %3Cpath d='M239 516.2a1.2 1.2 0 0 1 1.8-1l8 5.8a1.2 1.2 0 0 1 0 2l-8 5.8a1.2 1.2 0 0 1-1.8-1Z' fill='%233258ad'/%3E %3Crect x='253.5' y='514.5' width='3' height='16.5' rx='1.5' fill='%233258ad'/%3E %3Cg filter='url(%23cardShadow)'%3E %3Crect x='404.5' y='296.5' width='220' height='274' rx='15' fill='url(%23card)'/%3E %3C/g%3E %3Cpath d='M404.5 336.5h220' stroke='%238fb8f5' stroke-opacity='.35' stroke-width='1.5'/%3E %3Ccircle cx='427.75' cy='318' r='4.5' fill='%23fbed1b'/%3E %3Ccircle cx='446.75' cy='318' r='4.75' fill='%23ffaffd'/%3E %3Ccircle cx='465.5' cy='318' r='5' fill='%2317efe0'/%3E %3Crect x='424' y='359' width='51' height='7' rx='3.5' fill='%23194e9a'/%3E %3Crect x='424' y='383' width='66' height='5' rx='2.5' fill='%23fff'/%3E %3Crect x='424' y='394' width='66' height='7' rx='3.5' fill='%23194e9a'/%3E %3Crect x='423' y='421.5' width='57' height='19' rx='9.5' fill='%2342fff0'/%3E %3Crect x='437.5' y='430' width='27.5' height='3' rx='1.5' fill='%2316c1d3'/%3E %3Crect x='424' y='472' width='137' height='5' rx='2.5' fill='%23fff'/%3E %3Crect x='424' y='487' width='125.5' height='5.5' rx='2.75' fill='%2338fdf3'/%3E %3Crect x='423.5' y='503' width='61' height='5.5' rx='2.75' fill='%2338fdf3'/%3E %3Crect x='431' y='529.5' width='70.5' height='5.5' rx='2.75' fill='%23fff'/%3E %3Crect x='524' y='527' width='52' height='20' rx='10' fill='%2342fff0'/%3E %3Crect x='536.5' y='535' width='27.5' height='3' rx='1.5' fill='%2319cfda'/%3E %3Cg filter='url(%23bubbleShadow)'%3E %3Cpath d='M517 443.5 525.5 426h16.5Z' fill='%23fdfdff'/%3E %3Crect x='502' y='332' width='199' height='94' rx='16' fill='%23fdfdff'/%3E %3C/g%3E %3Cpath d='M535.75 345.25 539.16 352.56 547.16 353.54 541.26 359.04 542.8 366.96 535.75 363.05 528.7 366.96 530.24 359.04 524.34 353.54 532.34 352.56Z' fill='%23ffda2b' stroke='%23ffda2b' stroke-width='2' stroke-linejoin='round'/%3E %3Crect x='558' y='357' width='95' height='6' rx='3' fill='%236cfef5'/%3E %3Crect x='523.5' y='377.5' width='160' height='5' rx='2.5' fill='%2338fdf3'/%3E %3Crect x='523.5' y='391.5' width='129.5' height='4' rx='2' fill='%23e3f3ff'/%3E %3Crect x='524' y='402.5' width='27.5' height='4.5' rx='2.25' fill='%2338fdf3'/%3E %3Crect x='560' y='402.5' width='44' height='4.5' rx='2.25' fill='%23e3f3ff'/%3E %3C/svg%3E";

/* B站字幕公共核心：视频识别、cid 与字幕轨道读取、时间戳文本转换
 * 由 userscripts/bilibili-tools/scripts/build.js 注入到各油猴脚本产物中，不单独安装。
 */
(function (global) {
  "use strict";

  const API = "https://api.bilibili.com";

  function gmFetchJSON(url, timeout = 30000) {
    return new Promise((resolve, reject) => {
      GM_xmlhttpRequest({
        method: "GET",
        url,
        responseType: "json",
        timeout,
        headers: { Accept: "application/json,text/plain,*/*" },
        onload(res) {
          if (res.status < 200 || res.status >= 300) {
            reject(new Error(`请求失败：HTTP ${res.status}`));
            return;
          }
          let data = res.response;
          if (!data && res.responseText) {
            try {
              data = JSON.parse(res.responseText);
            } catch (_) {
              reject(new Error("JSON 解析失败"));
              return;
            }
          }
          resolve(data);
        },
        onerror() {
          reject(new Error("网络请求失败：" + url));
        },
        ontimeout() {
          reject(new Error("网络请求超时：" + url));
        },
      });
    });
  }

  function formatTime(seconds) {
    seconds = Number(seconds) || 0;
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    if (h > 0) {
      return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    }
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function timeToSeconds(time) {
    const parts = String(time || "")
      .split(":")
      .map(Number);
    if (parts.length === 2) return parts[0] * 60 + parts[1];
    if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
    return 0;
  }

  function getLatestPlayerInfoFromPerformance() {
    try {
      const entries = performance
        .getEntriesByType("resource")
        .map((e) => e.name)
        .filter(Boolean)
        .reverse();
      for (const name of entries) {
        let url;
        try {
          url = new URL(name);
        } catch (_) {
          continue;
        }
        if (!/bilibili\.com$/.test(url.hostname)) continue;
        const path = url.pathname;
        const isPlayerApi =
          path.includes("/x/player/v2") ||
          path.includes("/x/player/wbi/v2") ||
          path.includes("/x/player/playurl") ||
          path.includes("/x/player/wbi/playurl");
        if (!isPlayerApi) continue;
        const bvid = url.searchParams.get("bvid") || "";
        const aid = url.searchParams.get("aid") || "";
        const cid = url.searchParams.get("cid") || "";
        if (bvid || aid || cid) return { bvid, aid, cid, source: name };
      }
    } catch (err) {
      console.warn("[BiliSubCore] 读取 performance 播放器信息失败：", err);
    }
    return { bvid: "", aid: "", cid: "", source: "" };
  }

  function getBvid(perfInfo) {
    const pathMatch = location.pathname.match(/\/(?:video|bangumi\/play)\/(BV[0-9A-Za-z]+|av\d+)/);
    if (pathMatch) return pathMatch[1];

    const perf = perfInfo || getLatestPlayerInfoFromPerformance();
    if (perf.bvid) return perf.bvid;

    const canonical = document.querySelector('link[rel="canonical"]')?.href || document.querySelector('meta[property="og:url"]')?.content || "";
    const canonicalMatch = canonical.match(/\/video\/(BV[0-9A-Za-z]+)/);
    if (canonicalMatch) return canonicalMatch[1];

    const activeLink =
      document.querySelector('a[href*="/video/BV"][class*="active"]') ||
      document.querySelector('a[href*="/video/BV"][aria-current="true"]') ||
      document.querySelector('.active a[href*="/video/BV"]') ||
      document.querySelector('.cur a[href*="/video/BV"]') ||
      document.querySelector('a[href*="/video/BV"]');
    const hrefMatch = (activeLink?.href || "").match(/\/video\/(BV[0-9A-Za-z]+)/);
    return hrefMatch ? hrefMatch[1] : "";
  }

  function getAid(perfInfo) {
    const perf = perfInfo || getLatestPlayerInfoFromPerformance();
    if (perf.aid) return perf.aid;
    const state = window.__INITIAL_STATE__;
    return state?.videoData?.aid || state?.aid || "";
  }

  function getCurrentPageIndex() {
    try {
      const p = Number(new URL(location.href).searchParams.get("p") || 1);
      if (Number.isFinite(p) && p > 0) return p;
    } catch (_) {}
    return 1;
  }

  // 获取与当前 bvid/aid + p 严格配对的 cid（与批量下载分P使用同一 view 接口）
  async function getCid(aid, bvid, perfInfo) {
    const pageIndex = getCurrentPageIndex();
    const perf = perfInfo || getLatestPlayerInfoFromPerformance();
    const param = /^BV/i.test(bvid || "")
      ? `bvid=${encodeURIComponent(bvid)}`
      : `aid=${encodeURIComponent(String(aid || bvid || "").replace(/^av/i, ""))}`;

    if (param && !param.endsWith("=")) {
      try {
        const j = await gmFetchJSON(`${API}/x/web-interface/view?${param}`);
        const data = j && j.code === 0 ? j.data : null;
        if (data) {
          const pages = Array.isArray(data.pages) ? data.pages : [];
          // performance 里的 cid 只有在确认属于当前 bvid 的分P时才采用，避免合集预加载串台
          if (perf.cid && (!perf.bvid || perf.bvid === bvid) && pages.some((p) => String(p.cid) === String(perf.cid))) {
            return perf.cid;
          }
          const page = pages[pageIndex - 1] || pages[0];
          if (page?.cid) return page.cid;
          if (data.cid) return data.cid;
        }
      } catch (err) {
        console.warn("[BiliSubCore] view 接口获取 cid 失败：", err);
      }
    }

    if (param && !param.endsWith("=")) {
      try {
        const json = await gmFetchJSON(`${API}/x/player/pagelist?${param}&_=${Date.now()}`);
        const pages = json?.data || [];
        if (Array.isArray(pages) && pages.length) {
          const page = pages[pageIndex - 1] || pages[0];
          if (page?.cid) return page.cid;
        }
      } catch (err) {
        console.warn("[BiliSubCore] pagelist 接口获取 cid 失败：", err);
      }
    }

    const state = window.__INITIAL_STATE__;
    return state?.epInfo?.cid || state?.videoData?.cid || state?.videoInfo?.cid || state?.cid || "";
  }

  // 检测当前浏览器是否已登录 B站；无法确定时返回 null
  async function isLoggedIn() {
    try {
      const j = await gmFetchJSON(`${API}/x/web-interface/nav`, 10000);
      if (j && j.code === 0 && j.data && typeof j.data.isLogin === "boolean") return j.data.isLogin;
    } catch (_) {}
    return null;
  }

  async function listSubtitleTracks(bvid, cid, aid) {
    let query = `cid=${cid}`;
    if (bvid) query = `bvid=${bvid}&${query}`;
    else if (aid) query = `aid=${aid}&${query}`;
    const j = await gmFetchJSON(`${API}/x/player/wbi/v2?${query}`);
    if (j.code !== 0) throw new Error(`字幕接口失败: ${j.code} ${j.message}`);
    const d = j.data || {};
    if (d.need_login_subtitle) {
      const err = new Error("该分P字幕需要登录 B站 后读取，请先在浏览器中登录 B站 再重试");
      err.needLogin = true;
      throw err;
    }
    const subs = (d.subtitle && d.subtitle.subtitles) || [];
    return subs.filter((s) => s.subtitle_url && s.lan);
  }

  // 字幕轨道为空时，区分「未登录」与「确实无字幕」
  async function explainNoSubtitle() {
    const loggedIn = await isLoggedIn();
    if (loggedIn === false) {
      return { loggedIn, needLogin: true, message: "未登录 B站，无法获取当前视频字幕，请先在浏览器中登录 B站 再重试" };
    }
    if (loggedIn === null) {
      return { loggedIn, needLogin: false, message: "当前视频没有公开字幕（登录状态未知，建议登录 B站 后重试）" };
    }
    return { loggedIn, needLogin: false, message: "该分P确实没有可用字幕（未上传字幕且无 AI 字幕）" };
  }

  function pickTrack(subs, pref) {
    if (pref && pref !== "auto") {
      const hit = pref === "ai" ? subs.find((s) => String(s.lan).startsWith("ai-")) : subs.find((s) => s.lan === pref);
      if (hit) return hit;
    }
    return subs.find((s) => s.lan === "ai-zh") || subs.find((s) => s.lan === "ai-en") || subs.find((s) => String(s.lan).startsWith("ai-")) || subs[0];
  }

  async function fetchSubtitleBody(track) {
    const url = String(track.subtitle_url || track.url || "").startsWith("//")
      ? "https:" + (track.subtitle_url || track.url)
      : track.subtitle_url || track.url;
    if (!url) return [];
    const j = await gmFetchJSON(url);
    return j.body || j.data?.body || [];
  }

  function bodyToTimestampText(body) {
    if (!Array.isArray(body) || !body.length) return "";
    return body
      .map((item) => {
        const time = formatTime(item.from || item.start || 0);
        const content = item.content || item.text || "";
        return `[${time}] ${content}`;
      })
      .filter(Boolean)
      .join("\n");
  }

  function findSubtitleUrlsDeep(obj, result = [], seen = new WeakSet()) {
    if (!obj || typeof obj !== "object") return result;
    if (seen.has(obj)) return result;
    seen.add(obj);
    if (Array.isArray(obj)) {
      obj.forEach((item) => findSubtitleUrlsDeep(item, result, seen));
      return result;
    }
    const u = obj.subtitle_url || obj.url;
    if (typeof u === "string" && /subtitle|\.json|bfs/i.test(u)) result.push(obj);
    Object.keys(obj).forEach((key) => {
      if (typeof obj[key] === "object") findSubtitleUrlsDeep(obj[key], result, seen);
    });
    return result;
  }

  global.__BILI_SUB_CORE__ = {
    API,
    gmFetchJSON,
    formatTime,
    timeToSeconds,
    getLatestPlayerInfoFromPerformance,
    getBvid,
    getAid,
    getCurrentPageIndex,
    getCid,
    isLoggedIn,
    explainNoSubtitle,
    listSubtitleTracks,
    pickTrack,
    fetchSubtitleBody,
    bodyToTimestampText,
    findSubtitleUrlsDeep,
  };
})(globalThis);

/* B站脚本 UI 组合层
 * 只负责浮球、面板、布局与导航，不包含任何业务逻辑。
 * 功能模块通过 globalThis.__BILI_APP__.registerFeature({ id, title, icon, mount, onActivate, onDeactivate }) 接入。
 * 布局由构建产物注入的 __BILI_SHELL_CONFIG__ 决定：sidebar（左侧导航）/ tabs（顶部标签）/ single（单模块）。
 */
(function (global) {
  "use strict";

  const cfg = global.__BILI_SHELL_CONFIG__ || {};
  const featureStyles = global.__BILI_STYLES__ || {};
  const avatar = global.__BILI_AVATAR__ || "";

  const UI_CSS = `
.bili-app-fab{position:fixed;width:48px;height:48px;border-radius:999px;border:none;outline:none;cursor:grab;
  background:linear-gradient(135deg,#00a1d6,#7c4dff);color:#fff;font-size:12px;font-weight:700;
  line-height:1.15;text-align:center;
  box-shadow:0 8px 24px rgba(0,0,0,.22);display:flex;align-items:center;justify-content:center;
  user-select:none;z-index:2147483646;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"PingFang SC","Microsoft YaHei",sans-serif}
.bili-app-fab:active{cursor:grabbing}
.bili-app-fab-avatar{background-size:cover;background-position:center;background-repeat:no-repeat}
.bili-app-panel{position:fixed;z-index:2147483645;display:none;flex-direction:column;overflow:hidden;
  background:var(--bili-bg);color:var(--bili-text);border:1px solid var(--bili-border);border-radius:14px;
  box-shadow:0 16px 44px rgba(0,0,0,.22);
  font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"PingFang SC","Microsoft YaHei",sans-serif}
.bili-app-panel.open{display:flex}
.bili-app-main{flex:1 1 auto;min-width:0;min-height:0;display:flex;flex-direction:column;overflow:hidden}
.bili-app-pane{flex:1 1 auto;min-width:0;min-height:0;display:none;flex-direction:column;overflow:hidden}
.bili-app-pane.active{display:flex}
.bili-app-pane>*{flex:1 1 auto;min-width:0;min-height:0}
/* 左侧导航布局 */
.bili-app-panel[data-layout="sidebar"]{flex-direction:row}
.bili-app-rail{flex:0 0 104px;display:flex;flex-direction:column;gap:8px;padding:12px 8px;
  background:var(--bili-card);border-right:1px solid var(--bili-border);box-sizing:border-box}
.bili-app-rail-btn{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;padding:11px 4px}
.bili-app-rail-btn .bili-app-icon{font-size:18px;line-height:1}
.bili-app-rail-foot{margin-top:auto;display:flex}
.bili-app-rail-close{width:100%;padding:7px 0}
/* 顶部标签布局 */
.bili-app-tabs{flex:0 0 auto;display:flex;gap:6px;padding:10px 12px;
  border-bottom:1px solid var(--bili-border);background:var(--bili-card)}
.bili-app-tabs button{flex:1;min-width:0;padding:7px 0}
.bili-app-tabs button.bili-app-tabs-close{flex:0 0 auto;padding:7px 12px}
/* 多模块布局由外壳统一提供关闭入口，隐藏模块自带的重复关闭按钮 */
.bili-app-panel[data-layout="sidebar"] #blbd-close,
.bili-app-panel[data-layout="sidebar"] #bili-ai-close-btn,
.bili-app-panel[data-layout="tabs"] #blbd-close,
.bili-app-panel[data-layout="tabs"] #bili-ai-close-btn{display:none}
/* 面板调宽手柄 */
.bili-app-resize-handle{position:absolute;left:-22px;top:0;width:22px;height:100%;cursor:ew-resize;z-index:3;
  background:linear-gradient(to right,rgba(0,161,214,.05),rgba(0,161,214,.22))}
.bili-app-resize-handle::after{content:"";position:absolute;right:5px;top:16px;bottom:16px;width:3px;
  border-radius:99px;background:rgba(0,161,214,.85)}
`;

  const STORAGE = Object.assign({ fabPos: "bili_app_fab_pos", panelWidth: "bili_app_panel_width" }, cfg.storage || {});
  const DEFAULT_FAB_POS = Object.assign({ right: 24, top: 180 }, cfg.fabPos || {});
  const DEFAULT_WIDTH = cfg.defaultWidth || 420;
  const MIN_WIDTH = cfg.minWidth || 320;
  const MAX_WIDTH = cfg.maxWidth || 900;

  const features = [];
  let shell = null;
  let activeId = null;

  function clamp(n, min, max) {
    return Math.max(min, Math.min(max, n));
  }

  function gmGet(key, fallback) {
    try {
      const v = GM_getValue(key, fallback);
      return v === undefined ? fallback : v;
    } catch (_) {
      return fallback;
    }
  }

  function gmSet(key, value) {
    try {
      GM_setValue(key, value);
    } catch (_) {}
  }

  function injectStyle(id, css) {
    if (!css || document.getElementById(id)) return;
    const style = document.createElement("style");
    style.id = id;
    style.textContent = css;
    document.head.appendChild(style);
  }

  function getFabPos() {
    try {
      const saved = gmGet(STORAGE.fabPos, null);
      if (saved && typeof saved === "object") {
        return {
          right: typeof saved.right === "number" ? saved.right : DEFAULT_FAB_POS.right,
          top: typeof saved.top === "number" ? saved.top : DEFAULT_FAB_POS.top,
        };
      }
    } catch (_) {}
    return { ...DEFAULT_FAB_POS };
  }

  function saveFabPos(pos) {
    gmSet(STORAGE.fabPos, pos);
  }

  function resetFabPos() {
    saveFabPos({ ...DEFAULT_FAB_POS });
    if (shell) {
      shell.fab.style.right = `${DEFAULT_FAB_POS.right}px`;
      shell.fab.style.top = `${DEFAULT_FAB_POS.top}px`;
      updatePlacement();
    }
  }

  function getPanelWidth() {
    const saved = Number(gmGet(STORAGE.panelWidth, DEFAULT_WIDTH));
    return clamp(saved || DEFAULT_WIDTH, MIN_WIDTH, MAX_WIDTH);
  }

  function resetPanelWidth() {
    gmSet(STORAGE.panelWidth, DEFAULT_WIDTH);
    updatePlacement();
  }

  function updatePlacement() {
    if (!shell) return;
    const fabRect = shell.fab.getBoundingClientRect();
    const width = getPanelWidth();
    const gap = 6;
    const margin = 8;

    const left = clamp(fabRect.right - width, margin, window.innerWidth - width - margin);
    const style = shell.panel.style;
    style.width = `${width}px`;
    style.left = `${left}px`;
    style.top = "";
    style.bottom = "";

    // 高度交给公共样式（height:auto + min/max），这里只注入可用高度上限与锚点位置
    const isUpperHalf = fabRect.top + fabRect.height / 2 < window.innerHeight / 2;
    const available = isUpperHalf
      ? window.innerHeight - (fabRect.bottom + gap) - margin
      : fabRect.top - gap - margin;
    shell.panel.style.setProperty("--bili-panel-available", `${Math.max(160, available)}px`);
    if (isUpperHalf) {
      style.top = `${fabRect.bottom + gap}px`;
    } else {
      style.bottom = `${window.innerHeight - fabRect.top + gap}px`;
    }
  }

  function bindFabDrag() {
    const fab = shell.fab;
    let dragging = false;
    let moved = false;
    let startX = 0;
    let startY = 0;
    let startRight = 0;
    let startTop = 0;

    fab.addEventListener("mousedown", (e) => {
      if (e.button !== 0) return;
      dragging = true;
      moved = false;
      startX = e.clientX;
      startY = e.clientY;
      const rect = fab.getBoundingClientRect();
      startRight = window.innerWidth - rect.right;
      startTop = rect.top;
      document.body.style.userSelect = "none";
      e.preventDefault();
    });

    document.addEventListener("mousemove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) moved = true;
      const rect = fab.getBoundingClientRect();
      const right = clamp(startRight - dx, 8, window.innerWidth - (rect.width || 48) - 8);
      const top = clamp(startTop + dy, 8, window.innerHeight - (rect.height || 48) - 8);
      fab.style.right = `${right}px`;
      fab.style.top = `${top}px`;
      saveFabPos({ right, top });
      if (shell.panel.classList.contains("open")) updatePlacement();
    });

    document.addEventListener("mouseup", () => {
      if (!dragging) return;
      dragging = false;
      document.body.style.userSelect = "";
      setTimeout(() => {
        moved = false;
      }, 0);
    });

    fab.addEventListener("click", (e) => {
      if (moved) return;
      if (shell.panel.classList.contains("open")) close();
      else activate(activeId || defaultFeatureId());
      e.preventDefault();
    });
  }

  function bindResizeHandle() {
    const handle = shell.resizeHandle;
    let resizing = false;
    let startX = 0;
    let startWidth = 0;
    let liveWidth = 0;

    handle.addEventListener("mousedown", (e) => {
      if (e.button !== 0) return;
      resizing = true;
      startX = e.clientX;
      startWidth = shell.panel.getBoundingClientRect().width;
      liveWidth = startWidth;
      document.body.style.userSelect = "none";
      document.body.style.cursor = "ew-resize";
      e.preventDefault();
      e.stopPropagation();
    });

    document.addEventListener("mousemove", (e) => {
      if (!resizing) return;
      liveWidth = clamp(startWidth - (e.clientX - startX), MIN_WIDTH, MAX_WIDTH);
      shell.panel.style.width = `${liveWidth}px`;
    });

    document.addEventListener("mouseup", () => {
      if (!resizing) return;
      resizing = false;
      document.body.style.userSelect = "";
      document.body.style.cursor = "";
      if (liveWidth) gmSet(STORAGE.panelWidth, liveWidth);
      liveWidth = 0;
      updatePlacement();
    });
  }

  function renderNav() {
    const layout = shell.layout;
    const nav = shell.nav;
    nav.innerHTML = "";
    if (layout === "single") return;

    const order = cfg.order || [];
    const sorted = [...features].sort((a, b) => {
      const ia = order.indexOf(a.id);
      const ib = order.indexOf(b.id);
      return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib);
    });

    for (const f of sorted) {
      const btn = document.createElement("button");
      btn.className = layout === "sidebar" ? "bili-app-rail-btn" : "";
      btn.dataset.feature = f.id;
      btn.innerHTML = layout === "sidebar" ? `<span class="bili-app-icon">${f.icon || "•"}</span><span>${f.title || f.id}</span>` : f.title || f.id;
      btn.addEventListener("click", () => activate(f.id));
      nav.appendChild(btn);
    }

    if (layout === "sidebar") {
      const foot = document.createElement("div");
      foot.className = "bili-app-rail-foot";
      foot.innerHTML = '<button class="bili-app-rail-close" type="button">关闭</button>';
      foot.querySelector("button").addEventListener("click", close);
      nav.appendChild(foot);
    } else if (layout === "tabs") {
      const closeBtn = document.createElement("button");
      closeBtn.className = "bili-app-tabs-close";
      closeBtn.textContent = "✕";
      closeBtn.title = "关闭";
      closeBtn.addEventListener("click", close);
      nav.appendChild(closeBtn);
    }
  }

  function ensureShell() {
    if (shell) return shell;
    injectStyle("bili-app-shell-style", UI_CSS);
    Object.keys(featureStyles).forEach((id) => {
      injectStyle(`bili-app-feature-style-${id}`, featureStyles[id]);
    });
    // 公共样式最后注入，统一按钮、表单、滚动条与深色模式
    injectStyle("bili-app-common-style", global.__BILI_COMMON_CSS__);

    const layout = cfg.layout || (features.length > 1 ? "sidebar" : "single");
    const fab = document.createElement("button");
    fab.id = "bili-app-fab";
    fab.className = "bili-app-fab";
    fab.title = cfg.launcherTitle || "B站字幕工具";
    if (avatar) {
      fab.classList.add("bili-app-fab-avatar");
      fab.style.background = `center/cover no-repeat url("${avatar}")`;
      fab.setAttribute("aria-label", cfg.launcherText || fab.title);
    } else {
      fab.textContent = cfg.launcherText || "B站工具";
    }
    const pos = getFabPos();
    fab.style.right = `${pos.right}px`;
    fab.style.top = `${pos.top}px`;

    const panel = document.createElement("div");
    panel.id = "bili-app-panel";
    panel.className = "bili-app-panel";
    panel.dataset.layout = layout;

    const nav = document.createElement("div");
    nav.className = layout === "sidebar" ? "bili-app-rail" : "bili-app-tabs";
    const main = document.createElement("div");
    main.className = "bili-app-main";
    const resizeHandle = document.createElement("div");
    resizeHandle.className = "bili-app-resize-handle";

    panel.appendChild(resizeHandle);
    panel.appendChild(nav);
    panel.appendChild(main);

    document.body.appendChild(fab);
    document.body.appendChild(panel);

    shell = { layout, fab, panel, nav, main, resizeHandle };
    bindFabDrag();
    bindResizeHandle();
    renderNav();

    window.addEventListener("resize", () => {
      if (panel.classList.contains("open")) updatePlacement();
    });
    return shell;
  }

  function getFeature(id) {
    return features.find((f) => f.id === id) || null;
  }

  function defaultFeatureId() {
    return (cfg.order || []).find((id) => getFeature(id)) || (features[0] && features[0].id);
  }

  function activate(id) {
    const feature = getFeature(id);
    if (!feature) return;
    const s = ensureShell();
    const previous = getFeature(activeId);
    if (previous && previous !== feature && typeof previous.onDeactivate === "function") {
      previous.onDeactivate();
    }
    activeId = id;
    s.panel.classList.add("open");
    s.nav.querySelectorAll("[data-feature]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.feature === id);
    });
    s.main.querySelectorAll(".bili-app-pane").forEach((pane) => {
      pane.classList.toggle("active", pane.dataset.feature === id);
    });
    if (typeof feature.onActivate === "function") feature.onActivate();
    updatePlacement();
  }

  function close() {
    if (!shell) return;
    shell.panel.classList.remove("open");
    const current = getFeature(activeId);
    if (current && typeof current.onDeactivate === "function") current.onDeactivate();
  }

  function registerFeature(descriptor) {
    if (!descriptor || !descriptor.id || getFeature(descriptor.id)) return;
    const s = ensureShell();
    const feature = descriptor;
    features.push(feature);

    const pane = document.createElement("div");
    pane.className = "bili-app-pane";
    pane.dataset.feature = feature.id;
    s.main.appendChild(pane);
    if (typeof feature.mount === "function") feature.mount(pane);

    renderNav();
    // 页面加载时只注册模块，不自动展开面板；首次打开时按 shell.order 选默认标签
  }

  function registerMenus() {
    if (typeof GM_registerMenuCommand !== "function") return;
    GM_registerMenuCommand("打开 B站字幕工具面板", () => activate(activeId || defaultFeatureId()));
    GM_registerMenuCommand("重置浮球位置", () => {
      resetFabPos();
      toast("浮球位置已重置");
    });
    GM_registerMenuCommand("重置面板宽度", () => {
      resetPanelWidth();
      toast("面板宽度已重置");
    });
  }

  // 公共 toast：各模块统一调用 app.toast，避免重复实现
  function toast(message, duration = 2200) {
    const el = document.createElement("div");
    el.textContent = message;
    el.style.cssText =
      "position:fixed;z-index:2147483647;left:50%;top:24px;transform:translateX(-50%);" +
      "padding:9px 14px;border-radius:999px;background:rgba(0,0,0,.78);color:#fff;" +
      "font-size:13px;pointer-events:none;box-shadow:0 6px 20px rgba(0,0,0,.2);";
    document.body.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity .25s";
      setTimeout(() => el.remove(), 300);
    }, duration);
  }

  // 公共未登录提示：批量下载时多个分P连续失败，节流避免重复弹窗
  let lastLoginToastAt = 0;
  function notifyNotLoggedIn() {
    const now = Date.now();
    if (now - lastLoginToastAt < 3000) return;
    lastLoginToastAt = now;
    toast("未登录 B站，无法读取字幕，请先登录 B站 后重试", 3000);
  }

  global.__BILI_APP__ = {
    registerFeature,
    activate,
    close,
    refreshLayout: updatePlacement,
    resetFabPos,
    resetPanelWidth,
    toast,
    notifyNotLoggedIn,
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", registerMenus);
  } else {
    registerMenus();
  }
})(globalThis);

(function () {
"use strict";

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

/* ai-summary 子模块：Markdown 渲染与字幕分段
 * 构建时与同目录其他文件按序合并到同一个 IIFE，共享词法作用域。
 */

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

/* ai-summary 子模块：视频标识与 sessionStorage 会话缓存
 * 构建时与同目录其他文件按序合并到同一个 IIFE，共享词法作用域。
 */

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
      if (!entry || entry.fingerprint !== subtitleFingerprint(subtitleText)) return null;
      if (typeof entry === "string") return { summary: entry, mindmap: null };
      const summary = sanitizeSummaryText(entry.summary || entry.text);
      if (!summary) return null;
      let mindmap = entry.mindmap || null;
      if (!mindmap) {
        const raw = String(entry.summary || entry.text || "");
        const idx = raw.indexOf('{"name":');
        if (idx !== -1) mindmap = parseMindmapJSON(raw.slice(idx));
      }
      return { summary, mindmap };
    } catch (_) {
      return null;
    }
  }

  function setCachedSummary(subtitleText, summary, mindmap) {
    try {
      sessionStorage.setItem(
        getSessionCacheKey(),
        JSON.stringify({
          summary,
          mindmap,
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

/* ai-summary 子模块：思维导图解析、SVG 布局与导出
 * 构建时与同目录其他文件按序合并到同一个 IIFE，共享词法作用域。
 */

  /***********************
   * AI 总结与思维导图结构解析
   ***********************/
  function normalizeMindmapNode(node, depth = 0) {
    if (!node || typeof node !== "object") return null;
    const name = String(node.name || node.title || "").trim().slice(0, 64);
    if (!name) return null;
    const timeNum = Number(node.time);
    const out = { name };
    if (Number.isFinite(timeNum) && timeNum > 0) out.time = Math.round(timeNum);
    if (depth < 3 && Array.isArray(node.children)) {
      const maxChildren = [6, 5, 3][depth] ?? 3;
      const children = node.children
        .map((c) => normalizeMindmapNode(c, depth + 1))
        .filter(Boolean)
        .slice(0, maxChildren);
      if (children.length) out.children = children;
    }
    return out;
  }

  function countMindmapNodes(node) {
    return 1 + (node.children || []).reduce((sum, c) => sum + countMindmapNodes(c), 0);
  }

  // 模型可能忽略节点数量约束：超限时先去掉三级细节，再均分各一级分支的二级名额，保证一级议题不丢
  function trimMindmapTree(root, maxNodes = 36) {
    if (!root || countMindmapNodes(root) <= maxNodes) return root;
    (function stripThirdLevel(node, depth) {
      if (depth >= 2) {
        delete node.children;
        return;
      }
      (node.children || []).forEach((c) => stripThirdLevel(c, depth + 1));
    })(root, 0);
    if (countMindmapNodes(root) <= maxNodes) return root;
    const kids = root.children || [];
    const perBranch = Math.max(1, Math.floor((maxNodes - 1) / kids.length));
    kids.forEach((k) => {
      if (k.children && k.children.length > perBranch - 1) k.children = k.children.slice(0, perBranch - 1);
    });
    return root;
  }

  function stripDelimiters(text) {
    return String(text || "")
      .replace(/^\s*<<<SUMMARY>>>\s*/, "")
      .replace(/<<<(?:SUMMARY|MINDMAP|END)>>>/g, "")
      .trim();
  }

  // 总结正文里绝不允许残留导图 JSON：无论定界符是否齐全都按边界截断
  function sanitizeSummaryText(text) {
    const raw = String(text || "");
    let cut = raw.length;
    const tag = raw.indexOf("<<<MINDMAP>>>");
    if (tag !== -1) cut = Math.min(cut, tag);
    const fence = raw.search(/\n\s*```(?:json)?\s*\n\s*\{"name"\s*:/i);
    if (fence !== -1) cut = Math.min(cut, fence);
    const bare = raw.search(/\n\s*\{"name"\s*:\s*"[^"\n]*",\s*"children"\s*:/);
    if (bare !== -1) cut = Math.min(cut, bare);
    return stripDelimiters(raw.slice(0, cut));
  }

  // 输出被 max_tokens 截断时，从最后一个完整节点处补齐缺失的括号，尽量挽回已生成的结构
  function repairTruncatedMindmapJSON(text) {
    const closes = [];
    const stack = [];
    let inStr = false;
    let esc = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (inStr) {
        if (esc) esc = false;
        else if (ch === "\\") esc = true;
        else if (ch === '"') inStr = false;
        continue;
      }
      if (ch === '"') {
        inStr = true;
        continue;
      }
      if (ch === "{" || ch === "[") {
        stack.push(ch);
        continue;
      }
      if (ch === "}" || ch === "]") {
        const want = ch === "}" ? "{" : "[";
        if (stack.pop() !== want) return [];
        if (stack.length) closes.push({ pos: i + 1, stack: stack.slice() });
      }
    }
    if (!stack.length) return [];
    const candidates = [];
    for (let i = closes.length - 1; i >= 0 && candidates.length < 8; i--) {
      const { pos, stack: open } = closes[i];
      const tail = open.slice().reverse().map((c) => (c === "{" ? "}" : "]")).join("");
      candidates.push(text.slice(0, pos).replace(/,\s*$/, "") + tail);
    }
    return candidates;
  }

  function parseMindmapJSON(jsonPart) {
    for (const candidate of [jsonPart, ...repairTruncatedMindmapJSON(jsonPart)]) {
      try {
        const tree = trimMindmapTree(normalizeMindmapNode(JSON.parse(candidate)));
        if (tree) return tree;
      } catch (_) {}
    }
    return null;
  }

  function parseAIResult(raw) {
    const text = String(raw || "");
    let mIdx = text.indexOf("<<<MINDMAP>>>");
    let jsonStart = mIdx === -1 ? -1 : mIdx + "<<<MINDMAP>>>".length;

    // 模型漏写定界符时，尝试从独立的导图 JSON 起点切分，避免导图混入总结
    if (mIdx === -1) {
      const match = /\n\s*(\{"name"\s*:)/.exec(text);
      if (match) {
        const start = match.index + match[1].length - 1;
        if (parseMindmapJSON(text.slice(start))) {
          mIdx = match.index;
          jsonStart = start;
        }
      }
    }
    if (mIdx === -1) return { summary: sanitizeSummaryText(text), mindmap: null };

    const summary = sanitizeSummaryText(text.slice(0, mIdx));
    const eIdx = text.indexOf("<<<END>>>", jsonStart);
    const jsonPart = text
      .slice(jsonStart, eIdx === -1 ? undefined : eIdx)
      .trim()
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/, "");
    return { summary: summary || sanitizeSummaryText(text), mindmap: parseMindmapJSON(jsonPart) };
  }

  /***********************
   * 思维导图：AI 返回结构 + 自绘 SVG + 保存
   ***********************/
  const MM_MIN_SCALE = 0.2;
  const MM_MAX_SCALE = 4;

  function showMindmap() {
    setActiveModule("mindmap");
    mmScale = 1;
    if (isGenerating) {
      setContentLoading(GENERATING_TEXT);
      return;
    }
    if (!latestMindmap) {
      setContentHTML('<div class="bili-ai-mm-empty">本次总结未返回思维导图结构，请点「重新生成」。</div>');
      return;
    }
    setContentHTML(buildMindmapHTML(latestMindmap));
    bindMindmapInteractions();
    // 默认按面板宽度适配，但保留可读下限，避免过宽导图被缩成小字或一进来就大幅裁切
    const canvas = $("#bili-ai-content .bili-ai-mm-canvas", panel);
    const svg = $("#bili-ai-content .bili-ai-mm-svg", panel);
    if (canvas && svg) {
      const width = Number(svg.getAttribute("width")) || 1;
      mmScale = clamp(canvas.clientWidth / width, 0.55, 1);
    }
    applyMindmapScale();
  }


  function buildMindmapHTML(root) {
    const COLORS = ["#3b82f6", "#22c55e", "#f59e0b", "#ef4444", "#a855f7", "#06b6d4"];
    const ROOT_X = 14;
    const L1_TEXT_X = 104;
    const L2_GAP = 50;
    const L3_GAP = 42;
    const LINE_H = 26;
    const BRANCH_GAP = 18;
    const CIRCLE_R = 4.5;
    const parts = [];

    // 兼容旧数据：把 name 中残留的 [mm:ss] 拆成独立 time 字段
    function normalizeNode(node) {
      const raw = String(node.name || "").replace(/\s+/g, " ").trim();
      const m = raw.match(/\[(\d{1,2}:\d{2}(?::\d{2})?)\]/);
      const fallback = m ? core.timeToSeconds(m[1]) : 0;
      const num = Number(node.time) || fallback;
      return {
        name: m ? raw.replace(m[0], "").replace(/\s+/g, " ").trim() : raw,
        time: Number.isFinite(num) && num > 0 ? Math.round(num) : 0,
        children: (node.children || []).map(normalizeNode),
      };
    }

    const tree = normalizeNode(root);
    const branches = tree.children || [];

    function textWidth(str, size) {
      let w = 0;
      for (const ch of String(str || "")) w += /[\u2e80-\uffff]/.test(ch) ? size * 1.03 : size * 0.62;
      return w;
    }

    function circle(cx, cy, color) {
      return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${CIRCLE_R}" fill="#ffffff" stroke="${color}" stroke-width="1.6"/>`;
    }

    function curve(x1, y1, x2, y2, color) {
      const cx = (x1 + x2) / 2;
      return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} C${cx.toFixed(1)} ${y1.toFixed(1)}, ${cx.toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`;
    }

    function label(text, x, y, size, weight, time) {
      const w = textWidth(text, size);
      const timeText = time ? core.formatTime(time) : "";
      const bw = time ? textWidth(timeText, 10.5) + 14 : 0;
      const baseline = y + size * 0.35 + 1;
      let out = `<g class="bili-ai-mm-node"${time ? ` data-time="${time}"` : ""}>`;
      out += `<title>${escapeHTML(text)}${time ? `（${timeText}，点击跳转）` : ""}</title>`;
      out += `<text x="${x.toFixed(1)}" y="${baseline.toFixed(1)}" fill="#18191c" font-size="${size}" font-weight="${weight}" font-family="sans-serif">${escapeHTML(text)}</text>`;
      if (time) {
        const bx = x + w + 10;
        const by = y - 9;
        out += `<rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${bw.toFixed(1)}" height="18" rx="9" fill="#e8f6fc" stroke="#00a1d6" stroke-width="1"/>`;
        out += `<text x="${(bx + bw / 2).toFixed(1)}" y="${(by + 12.5).toFixed(1)}" text-anchor="middle" fill="#008ac0" font-size="10.5" font-weight="700" font-family="monospace">${timeText}</text>`;
      }
      out += "</g>";
      return { svg: out, width: w + (bw ? bw + 10 : 0) };
    }

    function branchRows(b) {
      const kids = b.children || [];
      if (!kids.length) return 1;
      return kids.reduce((sum, k) => sum + (k.children && k.children.length > 1 ? k.children.length : 1), 0);
    }

    let maxX = 240;
    let cursorY = 38;
    const totalHeight = branches.reduce((sum, b) => sum + branchRows(b) * LINE_H + BRANCH_GAP, 0);
    const rootY = (38 + totalHeight - BRANCH_GAP) / 2;

    for (let i = 0; i < branches.length; i++) {
      const b = branches[i];
      const color = COLORS[i % COLORS.length];
      const kids = b.children || [];
      const blockHeight = branchRows(b) * LINE_H + BRANCH_GAP;
      const branchY = cursorY + (blockHeight - BRANCH_GAP) / 2;

      const l1 = label(b.name, L1_TEXT_X, branchY, 13, 600, b.time);
      const c1x = L1_TEXT_X + l1.width + 12;
      parts.push(l1.svg);
      parts.push(circle(c1x, branchY, color));
      parts.push(curve(ROOT_X + CIRCLE_R, rootY, L1_TEXT_X - 8, branchY, color));
      maxX = Math.max(maxX, c1x + CIRCLE_R);

      let y = cursorY + LINE_H / 2;
      for (const kid of kids) {
        const grand = kid.children || [];
        const rows = grand.length > 1 ? grand.length : 1;
        const kidY = y + (rows - 1) * LINE_H / 2;
        const l2x = c1x + L2_GAP;
        const l2 = label(kid.name, l2x, kidY, 12.5, 500, kid.time);
        parts.push(l2.svg);
        maxX = Math.max(maxX, l2x + l2.width);

        if (grand.length) {
          const c2x = l2x + l2.width + 12;
          parts.push(circle(c2x, kidY, color));
          parts.push(curve(c1x + CIRCLE_R, branchY, l2x - 8, kidY, color));
          maxX = Math.max(maxX, c2x + CIRCLE_R);

          if (grand.length === 1) {
            const l3x = c2x + 38;
            const l3 = label(grand[0].name, l3x, kidY, 12, 400, grand[0].time);
            parts.push(`<line x1="${(c2x + CIRCLE_R).toFixed(1)}" y1="${kidY.toFixed(1)}" x2="${(l3x - 8).toFixed(1)}" y2="${kidY.toFixed(1)}" stroke="${color}" stroke-width="1.6"/>`);
            parts.push(circle(l3x - 8, kidY, color));
            parts.push(l3.svg);
            maxX = Math.max(maxX, l3x + l3.width);
          } else {
            const l3x = c2x + L3_GAP;
            for (let j = 0; j < grand.length; j++) {
              const gy = y + j * LINE_H;
              const l3 = label(grand[j].name, l3x, gy, 12, 400, grand[j].time);
              parts.push(curve(c2x + CIRCLE_R, kidY, l3x - 8, gy, color));
              parts.push(l3.svg);
              maxX = Math.max(maxX, l3x + l3.width);
            }
          }
        } else {
          parts.push(curve(c1x + CIRCLE_R, branchY, l2x - 8, kidY, color));
        }
        y += rows * LINE_H;
      }
      cursorY += blockHeight;
    }

    parts.push(circle(ROOT_X, rootY, COLORS[0]));
    parts.push(label(tree.name, 12, 10, 12, 700, 0).svg);

    const width = Math.ceil(maxX + 24);
    const height = Math.ceil(Math.max(cursorY + 16, 140));
    const svg =
      `<svg class="bili-ai-mm-svg" xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">` +
      `<rect x="0" y="0" width="${width}" height="${height}" fill="#ffffff"/>` +
      `<style>.bili-ai-mm-node[data-time]{cursor:pointer}</style>` +
      parts.join("") +
      "</svg>";

    return (
      `<div class="bili-ai-mm-toolbar">` +
      `<div class="bili-ai-mm-toolbar-row">` +
      `<button data-mm="zoom-out" title="缩小">－</button>` +
      `<button data-mm="zoom-fit" title="适应宽度并复位">适应</button>` +
      `<button data-mm="zoom-in" title="放大">＋</button>` +
      `<span class="bili-ai-mm-zoom" id="bili-ai-mm-zoom">100%</span>` +
      `<button class="primary" data-mm="save-svg">保存 SVG</button>` +
      `<button data-mm="save-png">保存 PNG</button>` +
      `</div>` +
      `<div class="bili-ai-mm-hint">拖动平移 · Ctrl+滚轮缩放 · 双击放大</div>` +
      `</div>` +
      `<div class="bili-ai-mm-canvas"><div class="bili-ai-mm-stage">${svg}</div></div>`
    );
  }

  function applyMindmapScale() {
    const stage = $("#bili-ai-content .bili-ai-mm-stage", panel);
    const svg = $("#bili-ai-content .bili-ai-mm-svg", panel);
    if (!svg) return;
    mmScale = clamp(mmScale, MM_MIN_SCALE, MM_MAX_SCALE);
    svg.style.transform = `scale(${mmScale})`;
    if (stage) {
      stage.style.width = `${Math.ceil(Number(svg.getAttribute("width")) * mmScale)}px`;
      stage.style.height = `${Math.ceil(Number(svg.getAttribute("height")) * mmScale)}px`;
    }
    const zoomLabel = $("#bili-ai-mm-zoom", panel);
    if (zoomLabel) zoomLabel.textContent = `${Math.round(mmScale * 100)}%`;
  }

  function mindmapCenterOffset(canvas, stage) {
    return {
      x: Math.max(0, (canvas.clientWidth - stage.offsetWidth) / 2),
      y: Math.max(0, (canvas.clientHeight - stage.offsetHeight) / 2),
    };
  }

  // 以画布内指定点（默认中心）为锚点缩放，保持该点位置不变
  function zoomMindmapAt(canvas, targetScale, clientX, clientY) {
    const stage = $("#bili-ai-content .bili-ai-mm-stage", panel);
    const rect = canvas.getBoundingClientRect();
    const px = clientX == null ? rect.width / 2 : clientX - rect.left;
    const py = clientY == null ? rect.height / 2 : clientY - rect.top;
    const oldScale = mmScale || 1;
    const oldOffset = stage ? mindmapCenterOffset(canvas, stage) : { x: 0, y: 0 };
    const contentX = (canvas.scrollLeft + px - oldOffset.x) / oldScale;
    const contentY = (canvas.scrollTop + py - oldOffset.y) / oldScale;
    mmScale = clamp(targetScale, MM_MIN_SCALE, MM_MAX_SCALE);
    applyMindmapScale();
    const newOffset = stage ? mindmapCenterOffset(canvas, stage) : { x: 0, y: 0 };
    canvas.scrollLeft = Math.max(0, contentX * mmScale + newOffset.x - px);
    canvas.scrollTop = Math.max(0, contentY * mmScale + newOffset.y - py);
  }

  function bindMindmapInteractions() {
    const canvas = $("#bili-ai-content .bili-ai-mm-canvas", panel);
    if (!canvas) return;

    // Ctrl/Meta + 滚轮（含触控板捏合）连续缩放；普通滚轮仍用于原生滚动平移
    canvas.addEventListener("wheel", (e) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      zoomMindmapAt(canvas, mmScale * Math.exp(-e.deltaY * 0.002), e.clientX, e.clientY);
    }, { passive: false });

    let drag = null;
    let suppressClick = false;

    canvas.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 || e.pointerType === "touch") return;
      drag = {
        id: e.pointerId,
        x: e.clientX,
        y: e.clientY,
        left: canvas.scrollLeft,
        top: canvas.scrollTop,
        moved: false,
        captured: false,
      };
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!drag || drag.id !== e.pointerId) return;
      const dx = e.clientX - drag.x;
      const dy = e.clientY - drag.y;
      if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 4) return;
      // 确认是拖动后才捕获指针，避免普通点击的 target 被重定向到画布导致时间跳转失效
      if (!drag.captured) {
        drag.moved = true;
        drag.captured = true;
        canvas.classList.add("dragging");
        try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
      }
      canvas.scrollLeft = drag.left - dx;
      canvas.scrollTop = drag.top - dy;
    });

    const endDrag = (e) => {
      if (!drag || drag.id !== e.pointerId) return;
      suppressClick = drag.moved;
      if (drag.captured) {
        try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
      }
      drag = null;
      canvas.classList.remove("dragging");
      setTimeout(() => { suppressClick = false; }, 0);
    };
    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);

    // 拖动结束后抑制误触发，普通点击直接处理时间跳转，不依赖面板委托的 target
    canvas.addEventListener("click", (e) => {
      if (suppressClick) {
        e.stopPropagation();
        e.preventDefault();
        return;
      }
      let target = e.target;
      if (target instanceof Element && target.closest(".bili-ai-mm-canvas")) {
        target = document.elementFromPoint(e.clientX, e.clientY) || target;
      }
      const timeEl = target.closest?.(".bili-ai-mm-node[data-time]");
      if (timeEl) {
        const seconds = Number(timeEl.dataset.time || 0);
        if (seconds > 0) {
          e.stopPropagation();
          seekVideoTo(seconds);
        }
      }
    });

    canvas.addEventListener("dblclick", (e) => {
      if (e.target.closest?.(".bili-ai-mm-node[data-time]")) return;
      zoomMindmapAt(canvas, mmScale * 1.25, e.clientX, e.clientY);
    });
  }

  function handleMindmapAction(action) {
    const canvas = $("#bili-ai-content .bili-ai-mm-canvas", panel);
    const svg = $("#bili-ai-content .bili-ai-mm-svg", panel);
    if (!canvas || !svg) return;
    if (action === "zoom-in") zoomMindmapAt(canvas, mmScale * 1.25);
    else if (action === "zoom-out") zoomMindmapAt(canvas, mmScale / 1.25);
    else if (action === "zoom-fit") {
      mmScale = clamp(Math.min(1, canvas.clientWidth / Number(svg.getAttribute("width"))), MM_MIN_SCALE, MM_MAX_SCALE);
      applyMindmapScale();
      canvas.scrollLeft = 0;
      canvas.scrollTop = 0;
    }
    else if (action === "save-svg") return downloadMindmap("svg");
    else if (action === "save-png") return downloadMindmap("png");
    else return;
  }

  function mindmapBaseName() {
    const title = String(document.title || "")
      .replace(/[-_|]\s*哔哩哔哩.*$/i, "")
      .replace(/[\\/:*?"<>|]/g, "_")
      .trim()
      .slice(0, 40);
    return `${title || getVideoCacheKey()}_思维导图`;
  }

  function serializeMindmapSVG() {
    const svg = $("#bili-ai-content .bili-ai-mm-svg", panel);
    if (!svg) return "";
    const clone = svg.cloneNode(true);
    clone.removeAttribute("class");
    clone.style.transform = "";
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    return new XMLSerializer().serializeToString(clone);
  }

  function downloadBlob(filename, blob) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function downloadMindmap(format) {
    const svgText = serializeMindmapSVG();
    if (!svgText) return;
    const svg = $("#bili-ai-content .bili-ai-mm-svg", panel);
    const base = mindmapBaseName();
    if (format === "svg") {
      downloadBlob(`${base}.svg`, new Blob([svgText], { type: "image/svg+xml;charset=utf-8" }));
      toast("已保存思维导图 SVG");
      return;
    }
    const width = Number(svg.getAttribute("width")) * 2;
    const height = Number(svg.getAttribute("height")) * 2;
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(img, 0, 0, width, height);
      canvas.toBlob((blob) => {
        if (blob) {
          downloadBlob(`${base}.png`, blob);
          toast("已保存思维导图 PNG");
        } else {
          toast("PNG 保存失败，请改用 SVG");
        }
      }, "image/png");
    };
    img.onerror = () => toast("PNG 保存失败，请改用 SVG");
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgText);
  }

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
})();

/* 模块：B站合集/多P字幕批量下载
 * 公共字幕读取逻辑位于 core/bilibili-subtitle-core.js。
 * 通过 globalThis.__BILI_APP__.registerFeature 注册为独立功能模块。
 */
(function () {
  "use strict";

  const core = globalThis.__BILI_SUB_CORE__;
  const app = globalThis.__BILI_APP__;
  const $ = (sel, root = document) => root.querySelector(sel);

  // ---------------- 限流相关配置（可在面板里改） ----------------
  const LIMIT = {
    batchSize: 10, // 每批最多下载几份
    batchDelay: 2000, // 每批之间的休息时间（毫秒）
    interDelay: 300, // 单份之间的小间隔（毫秒），进一步降低请求频率
  };

  const safeName = (s) => (s || "").replace(/[\\/:*?"<>|]/g, "_").slice(0, 50);
  let stopRequested = false;

  // 可被「停止下载」随时打断的等待
  function abortSleep(ms) {
    return new Promise((resolve) => {
      const start = Date.now();
      const timer = setInterval(() => {
        if (stopRequested || Date.now() - start >= ms) {
          clearInterval(timer);
          resolve();
        }
      }, 100);
    });
  }

  // ---------------- 分P信息 ----------------
  // 返回 { type: 'season'|'pages'|'single', title, parts: [{bvid,cid,part,idx,seasonTitle,section}] }
  async function getParts(bvid) {
    const param = /^BV/i.test(bvid) ? `bvid=${bvid}` : `aid=${bvid.replace(/^av/i, "")}`;
    const j = await core.gmFetchJSON(`${core.API}/x/web-interface/view?${param}`);
    if (j.code !== 0) throw new Error(`获取视频信息失败: ${j.code} ${j.message}`);
    const data = j.data;
    const title = data.title;

    // 1) 合集（ugc_season）：每个 episode 是独立 BV 视频，含自己的 cid
    const season = data.ugc_season;
    if (season && Array.isArray(season.sections)) {
      const parts = [];
      for (const sec of season.sections) {
        for (const ep of sec.episodes || []) {
          if (!ep.cid) continue;
          parts.push({
            bvid: ep.bvid || bvid,
            cid: ep.cid,
            part: ep.title || "P" + (ep.page || parts.length + 1),
            idx: parts.length + 1,
            seasonTitle: season.title,
            section: sec.title || "",
          });
        }
      }
      if (parts.length) return { type: "season", title: season.title, parts };
    }

    // 2) 多P（单视频分P）—— 文件1 getDownloadPages 的核心逻辑
    const pages = data.pages || [];
    if (pages.length > 1) {
      const parts = pages.map((p) => ({
        bvid,
        cid: p.cid,
        part: p.part || "P" + p.page,
        idx: p.page,
        seasonTitle: title,
        section: "",
      }));
      return { type: "pages", title, parts };
    }

    // 3) 单P
    return {
      type: "single",
      title,
      parts: [{ bvid, cid: data.cid, part: title, idx: 1, seasonTitle: title, section: "" }],
    };
  }

  // ---------------- 字幕获取（复用共享核心） ----------------
  // ---------------- 字幕格式转换 ----------------
  function secToSrtTime(sec) {
    const ms = Math.max(0, Math.round(sec * 1000));
    const h = Math.floor(ms / 3600000);
    const m = Math.floor((ms % 3600000) / 60000);
    const s = Math.floor((ms % 60000) / 1000);
    const mm = ms % 1000;
    const pad = (n, l = 2) => String(n).padStart(l, "0");
    return `${pad(h)}:${pad(m)}:${pad(s)},${pad(mm, 3)}`;
  }

  function toSRT(body) {
    return body.map((e, i) => `${i + 1}\n${secToSrtTime(e.from)} --> ${secToSrtTime(e.to)}\n${e.content}`).join("\n\n") + "\n";
  }

  function toTXT(body, gap) {
    const paras = [];
    let cur = [];
    let prevTo = null;
    for (const e of body) {
      if (prevTo !== null && e.from - prevTo > gap) {
        paras.push(cur.join(""));
        cur = [];
      }
      cur.push(e.content);
      prevTo = e.to;
    }
    if (cur.length) paras.push(cur.join(""));
    return paras.join("\n\n");
  }

  function renderContent(body, format, mergeGap) {
    if (format === "srt") return toSRT(body);
    if (format === "json") return JSON.stringify(body, null, 2);
    return toTXT(body, mergeGap);
  }

  function extOf(format) {
    return format === "srt" ? "srt" : format === "json" ? "json" : "txt";
  }

  function triggerDownload(filename, text, format) {
    const mime = format === "json" ? "application/json" : "text/plain";
    const blob = new Blob([text], { type: `${mime};charset=utf-8` });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  // ---------------- 限流批量下载核心 ----------------
  // parts: 分P数组；opts: {trackPref, format, mergeGap, combine, batchSize, batchDelay, interDelay}
  async function batchDownload(parts, opts) {
    let done = 0;
    let skipped = 0;
    let loginBlocked = false;
    const skippedList = [];
    const combined = [];
    const total = parts.length;

    for (let i = 0; i < total; i++) {
      if (stopRequested) {
        log("⏹ 已手动停止下载", "warn");
        break;
      }
      const part = parts[i];
      const n = i + 1;
      log(`[${n}/${total}] 处理：${part.part}`);
      try {
        const bvid = /^BV/i.test(part.bvid || "") ? part.bvid : "";
        const aid = /^av/i.test(part.bvid || "") ? part.bvid.replace(/^av/i, "") : "";
        const tracks = await core.listSubtitleTracks(bvid, part.cid, aid);
        if (!tracks.length) {
          const info = await core.explainNoSubtitle();
          if (info.needLogin) {
            loginBlocked = true;
            app.notifyNotLoggedIn();
          }
          throw new Error(info.message);
        }
        const track = core.pickTrack(tracks, opts.trackPref);
        const body = await core.fetchSubtitleBody(track);
        if (!body.length) throw new Error("字幕内容为空");

        const content = renderContent(body, opts.format, opts.mergeGap);
        const base = safeName(part.seasonTitle).slice(0, 40);
        const partName = safeName(part.part).slice(0, 40);
        const ext = extOf(opts.format);
        const fname = `${String(part.idx).padStart(3, "0")}_${base}_${partName}.${ext}`;

        triggerDownload(fname, content, opts.format);
        if (opts.combine) {
          combined.push(`\n\n========== [${part.idx}] ${part.part} (轨道:${track.lan}) ==========\n\n${content}`);
        }
        done++;
        log(`  ✅ ${fname}（${content.length} 字，轨道 ${track.lan}）`, "ok");
      } catch (e) {
        if (e?.needLogin) {
          loginBlocked = true;
          app.notifyNotLoggedIn();
        }
        skipped++;
        skippedList.push(`${part.part}：${e.message}`);
        log(`  ❌ ${part.part} - ${e.message}`, "err");
      }

      if (loginBlocked) {
        log("⏹ 检测到未登录，已停止后续分P下载；请先登录 B站 后重试", "warn");
        break;
      }

      // —— 限流：每批 batchSize 份后休息 batchDelay，最后一批不休息 ——
      const processed = i + 1;
      if (processed % opts.batchSize === 0 && processed < total) {
        log(`⏸ 已处理 ${processed} 份，休息 ${opts.batchDelay / 1000}s 防止封控…`, "warn");
        await abortSleep(opts.batchDelay);
      } else if (opts.interDelay && processed < total) {
        await abortSleep(opts.interDelay);
      }
      if (stopRequested) {
        log("⏹ 已手动停止下载", "warn");
        break;
      }
    }

    if (opts.combine && combined.length && !stopRequested && !loginBlocked) {
      const base = safeName(parts[0].seasonTitle || "合集").slice(0, 40);
      triggerDownload(`${base}_合并字幕.${extOf(opts.format)}`, combined.join(""), opts.format);
      log("📦 已生成合并字幕文件", "ok");
    }

    const status = loginBlocked ? "已因未登录中止" : stopRequested ? "已停止" : "完成";
    log(`🏁 ${status}：成功 ${done} 份，跳过 ${skipped} 份`, loginBlocked ? "warn" : "ok");
    if (skippedList.length) log("跳过清单：\n" + skippedList.join("\n"), "err");
  }

  // ---------------- UI ----------------

  let panelBuilt = false;
  let allParts = []; // 当前加载的全部分P
  let cachedMeta = null;
  let cachedBvid = null;
  let loadingParts = false;

  function log(msg, cls = "") {
    const box = $("#blbd-log");
    if (!box) return console.log("[BLBD]", msg);
    const div = document.createElement("div");
    if (cls) div.className = cls;
    div.textContent = msg;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
  }

  function buildUI(container) {
    if (panelBuilt) return;
    panelBuilt = true;

    const panel = document.createElement("div");
    panel.id = "blbd-panel";
    panel.innerHTML = `
      <div id="blbd-head" class="bili-app-head">
        <div class="bili-app-head-title">
          <b>合集字幕批量下载</b>
          <div id="blbd-sub" class="bili-app-head-sub" title="正在加载分P列表中…">正在加载分P列表中…</div>
        </div>
        <div class="bili-app-head-actions">
          <button id="blbd-load" title="重新请求并刷新分P列表">重新加载分P</button>
          <button id="blbd-close" class="blbd-x" title="关闭">✕</button>
        </div>
      </div>
      <div id="blbd-body">
        <div id="blbd-opts">
          <div><label>每批份数（限流）</label><input id="blbd-batchSize" type="number" min="1" max="50" value="${LIMIT.batchSize}"></div>
          <div><label>批次休息（毫秒）</label><input id="blbd-batchDelay" type="number" min="0" step="500" value="${LIMIT.batchDelay}"></div>
          <div><label>单份间隔（毫秒）</label><input id="blbd-interDelay" type="number" min="0" step="100" value="${LIMIT.interDelay}"></div>
          <div><label>字幕轨道偏好</label>
            <select id="blbd-track">
              <option value="auto">自动（AI中文→AI英文→其他AI→任意）</option>
              <option value="ai-zh">仅 AI 中文</option>
              <option value="ai-en">仅 AI 英文</option>
              <option value="ai">任意 AI 字幕</option>
              <option value="any">任意字幕（含上传）</option>
            </select>
          </div>
          <div><label>输出格式</label>
            <select id="blbd-format">
              <option value="srt">SRT 字幕（带时间轴）</option>
              <option value="txt">TXT 纯文本讲稿</option>
              <option value="json">JSON 原始数据</option>
            </select>
          </div>
          <div><label>段落合并间隔(秒,TXT用)</label><input id="blbd-gap" type="number" min="0" step="0.1" value="1.0"></div>
        </div>
        <div id="blbd-list-head">
          <label class="blbd-check-all" title="全选 / 全不选"><input type="checkbox" id="blbd-toggle-all" checked><span>全选</span></label>
          <div id="blbd-actions">
            <button id="blbd-run">开始批量下载</button>
            <button id="blbd-stop" disabled title="中断当前批量下载">停止下载</button>
            <button id="blbd-combine" class="ghost" title="勾选后额外生成一个合并文件">合并输出：关</button>
          </div>
        </div>
        <div id="blbd-list"><div class="blbd-empty">尚未加载分P列表</div></div>
        <div id="blbd-log"></div>
      </div>`;
    container.appendChild(panel);
    $("#blbd-close").addEventListener("click", () => app.close());
    $("#blbd-load").addEventListener("click", () => loadParts(true));
    $("#blbd-toggle-all").addEventListener("change", (e) => setAllChecks(e.target.checked));
    $("#blbd-list").addEventListener("change", updateToggleAllLabel);
    $("#blbd-run").addEventListener("click", runBatch);
    $("#blbd-stop").addEventListener("click", () => {
      if (!stopRequested) {
        stopRequested = true;
        $("#blbd-stop").disabled = true;
        log("正在停止…", "warn");
      }
    });

    let combineOn = false;
    $("#blbd-combine").addEventListener("click", () => {
      combineOn = !combineOn;
      $("#blbd-combine").textContent = "合并输出：" + (combineOn ? "开" : "关");
    });
    window.__blbdCombine = () => combineOn;
  }

  function getCheckboxes() {
    return Array.from(document.querySelectorAll("#blbd-list input[type=checkbox]"));
  }

  function areAllChecked() {
    const boxes = getCheckboxes();
    return boxes.length > 0 && boxes.every((c) => c.checked);
  }

  function updateToggleAllLabel() {
    const box = $("#blbd-toggle-all");
    if (box) box.checked = areAllChecked();
  }

  function setAllChecks(val) {
    getCheckboxes().forEach((c) => (c.checked = val));
    updateToggleAllLabel();
  }

  function setSubInfo(text, cls = "") {
    const sub = $("#blbd-sub");
    if (!sub) return;
    sub.textContent = text;
    sub.title = text;
    sub.className = "bili-app-head-sub" + (cls ? " " + cls : "");
  }

  function renderParts(meta) {
    const list = $("#blbd-list");
    const typeName = { season: "合集", pages: "多P视频", single: "单P视频" }[meta.type] || "视频";
    setSubInfo(`${typeName}：${meta.title}（共 ${meta.parts.length} 个分P）`, "ok");

    if (!meta.parts.length) {
      list.innerHTML = `<div class="blbd-empty">未找到任何分P</div>`;
      return;
    }
    list.innerHTML = "";
    meta.parts.forEach((p, i) => {
      const item = document.createElement("div");
      item.className = "blbd-item";
      const label = p.section ? `[${p.section}] ${p.part}` : p.part;
      item.innerHTML = `<input type="checkbox" data-i="${i}" checked><span class="t" title="${label}">${label}</span>`;
      list.appendChild(item);
    });
    updateToggleAllLabel();
  }

  async function loadParts(force = false) {
    const bvid = core.getBvid();
    const logBox = $("#blbd-log");
    if (!bvid) {
      if (logBox) logBox.innerHTML = "";
      setSubInfo("无法从地址解析 BV 号", "err");
      return;
    }
    if (!force && cachedMeta && cachedBvid === bvid) {
      allParts = cachedMeta.parts;
      renderParts(cachedMeta);
      if (logBox) logBox.innerHTML = "";
      return;
    }
    if (loadingParts) return;
    loadingParts = true;
    if (logBox) logBox.innerHTML = "";
    setSubInfo("正在加载分P列表中…", "loading");
    try {
      const meta = await getParts(bvid);
      allParts = meta.parts;
      cachedMeta = meta;
      cachedBvid = bvid;
      renderParts(meta);
      if (logBox) logBox.innerHTML = "";
    } catch (e) {
      setSubInfo(`分P读取失败：${e.message}（可点击「重新加载分P」重试）`, "err");
      if (logBox) logBox.innerHTML = "";
    } finally {
      loadingParts = false;
    }
  }

  async function runBatch() {
    if (!allParts.length) {
      log("请先「重新加载分P」", "err");
      return;
    }
    const checked = Array.from(document.querySelectorAll("#blbd-list input[type=checkbox]:checked")).map((c) => allParts[+c.dataset.i]);
    if (!checked.length) {
      log("未勾选任何分P", "err");
      return;
    }
    if ((await core.isLoggedIn()) === false) {
      app.notifyNotLoggedIn();
      log("⏹ 未登录 B站，已阻止批量下载；请先登录 B站 后重试", "err");
      return;
    }
    const runBtn = $("#blbd-run");
    const stopBtn = $("#blbd-stop");
    stopRequested = false;
    runBtn.disabled = true;
    stopBtn.disabled = false;
    try {
      const opts = {
        trackPref: $("#blbd-track").value,
        format: $("#blbd-format").value,
        mergeGap: Math.max(0, parseFloat($("#blbd-gap").value) || 1.0),
        combine: window.__blbdCombine(),
        batchSize: Math.max(1, parseInt($("#blbd-batchSize").value, 10) || LIMIT.batchSize),
        batchDelay: Math.max(0, parseInt($("#blbd-batchDelay").value, 10) || LIMIT.batchDelay),
        interDelay: Math.max(0, parseInt($("#blbd-interDelay").value, 10) || LIMIT.interDelay),
      };
      log(`开始：共 ${checked.length} 份，每批 ${opts.batchSize} 份后休息 ${opts.batchDelay / 1000}s`);
      await batchDownload(checked, opts);
    } catch (e) {
      log("❌ " + e.message, "err");
    } finally {
      runBtn.disabled = false;
      stopBtn.disabled = true;
    }
  }

  // ---------------- 启动 ----------------
  function boot() {
    if (!core.getBvid()) return;
    app.registerFeature({
      id: "batch",
      title: "字幕下载",
      icon: "⬇",
      mount: buildUI,
      onActivate: () => loadParts(false),
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
