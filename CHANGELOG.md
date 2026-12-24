# 更新日志

按版本记录本仓库脚本与插件的变更。各子项目共享版本号，但使用独立 tag 发布：

- API Capture Toolkit：`api-capture/vX.Y.Z`
- B站合集/多P字幕批量下载：`bilibili-subtitle/vX.Y.Z`
- B站视频字幕 AI 总结助手：`bilibili-ai-summary/vX.Y.Z`
- B站字幕工具（融合版）：`bilibili-tools/vX.Y.Z`

## 1.1.0

> B站字幕工具项目统一升级至 `1.1.0`；API Capture Toolkit 仍为 `1.0.1`。

### 新增

- 新增融合版 `bilibili-tools.user.js`，组合「AI 字幕总结」与「合集字幕批量下载」。
- 新增 `core/` 领域核心与 `shell/` UI 组合层，功能模块通过 `registerFeature` 独立注册，彼此零感知，可自由组合 `sidebar` / `tabs` / `single` 布局。
- 新增公共样式 `styles/common.css`与工具头像 `assets/tool-avatar.png`（。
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
