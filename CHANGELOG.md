# 更新日志

按版本记录本仓库脚本与插件的变更。每个版本按需列出本次有更新的工具；B站字幕工具三个产物（融合版 / 批量下载 / AI 总结）共用版本一并更新，API Capture Toolkit 独立维护版本。

## 1.2.0

> B站字幕工具项目统一升级至 `1.2.0`；API Capture Toolkit 仍为 `1.0.1`。

### 新增

- AI 总结新增「思维导图」：与总结一次返回，按内容逻辑（而非时间线）组织，最多三级分支；自绘 SVG 逻辑图（彩色贝塞尔曲线、空心圆分支点、无边框文字），时间戳渲染为独立蓝色胶囊并支持点击跳转，支持缩放、适应宽度与保存 SVG / PNG。
- 新增 `prompts/mindmap-format.md` 统一管理导图输出协议，与 `default-summary.md` 一同由 `scripts/build.js` 注入 `__BILI_PROMPTS__`，移除 JS 中硬编码的提示词。
- `features/ai-summary/` 模块化拆分：原单文件按职责拆为 9 个子模块与 `index.css`；`build.js` 的 `FEATURES[id].js` 支持数组配置，按序合并到同一 IIFE 共享词法作用域，产物仍是单文件油猴脚本。
- AI 总结新增 `sessionStorage` 会话缓存，以 URL 中 BV/av + 分P 作为稳定视频 ID，避免刷新页面重复首次自动总结，标签页关闭自动失效。

### 变更

- 总结与合并请求的 `max_tokens` 提升至 8192（接口不支持时自动降级 4096），解决长视频总结被截断。
- 默认总结 Prompt 增加「核心结论」全局总结段，并强化 Markdown 标题层级样式。
- 脚本元数据头补充 `@namespace` / `@homepage` / `@supportURL`。
- 底部按钮顺序调整为「AI总结 / 思维导图 / 字幕分段」，融合版 Tab「批量下载」更名为「字幕下载」。
- 明确仓库 tag 语义与发版约定：tag 记录一次仓库发布，按需列出本次有更新的工具；API Capture 发版脚本版本基线解耦仓库 tag。

### 修复

- 导图输出缺定界符、被输出长度截断导致解析失败：解析器兼容缺失定界符、截断 JSON 补齐括号挽回、节点超限时均衡裁剪保证一级议题不丢，并严格将导图内容从总结正文剔除，旧会话缓存自动清洗。
- 修复 AI 总结失败时面板在字幕与错误之间闪动（引入渲染版本号 `renderEpoch`）。
- 修复 `sessionStorage` 缓存 key 使用 `performance cid` 导致同视频多 key 的问题。
- 修复生成过程中切换「思维导图」Tab 会中断生成并显示「未返回结构」的问题，生成中同步加载态、完成后自动刷新导图。
- 修复带三级子节点的二级连线横穿文字与时间胶囊的渲染问题，并放宽文案宽度估算与间距。

## 1.1.0

> B站字幕工具项目统一升级至 `1.1.0`；API Capture Toolkit 仍为 `1.0.1`。

### 新增

- 新增融合版 `bilibili-tools.user.js`，组合「AI 字幕总结」与「合集字幕批量下载」。
- 新增 `core/` 领域核心与 `shell/` UI 组合层，功能模块通过 `registerFeature` 独立注册，彼此零感知，可自由组合 `sidebar` / `tabs` / `single` 布局。
- 新增公共样式 `styles/common.css` 与工具头像 `assets/tool-avatar.png`。
- 新增 `prompts/default-summary.md` 作为 AI 默认总结提示词唯一来源，构建时注入。
- 批量下载：打开时自动加载并缓存分P列表；新增「停止下载」可随时中断批量任务与限流等待；全选勾选框与操作按钮同行靠右。
- AI 总结：配置面板「当前 API 配置」与「配置名称」并排一行，Base URL 增加 OpenAI 兼容接口说明。
- 公共 toast 与未登录提示（`app.toast` / `app.notifyNotLoggedIn`），批量下载未登录时直接阻止开始，途中检测到登录权限立即中止。

### 变更

- 协议统一为 GPL-3.0。
- 面板高度改为由统一的 min/max 与视口可用高度决定，切换 Tab 时高度恒定，最大高度收窄为 540px。
- 标题栏副标题按状态区分。
- 字幕读取失败按真实原因区分「未登录 B站」「需要登录权限」「该分P确实无字幕」，不再笼统提示无公开字幕。
- `getCid` 改为优先从 `/x/web-interface/view` 取与当前 `bvid + p` 严格配对的 cid，避免合集/多P预加载串台。

### 修复

- 阿里云百炼兼容模式：测试连接 `max_tokens` 提升至 256，仅发送 `enable_thinking: false`，修复思考模型返回空 `content` 与参数不兼容 400 错误。
- 修复面板宽度、按钮排版、全选位置与最外侧滚动条等 UI 问题。

## 1.0.1

### 新增

- 初始化仓库，
- 新增 B站合集/多P字幕批量下载脚本（`@version 1.0.1`）。
- 新增 B站视频字幕 AI 总结助手，支持 OpenAI 兼容 API 配置与自定义 Prompt（`@version 1.0.1`）。
- 新增 API Capture Toolkit（Chrome/Edge DevTools 扩展 + 油猴脚本双形态，`@version 1.0.1`）。
- 新增 `userscripts/api-capture.user.js` 。
- 新增 `userscripts/bilibili-tools.user.js`。
- 新增 `CHANGELOG.md`，发版说明优先从对应版本段落生成。

### 变更

- 全仓库协议统一为 GPL-3.0。
