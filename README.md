# web-utils

浏览器与编辑器工具仓库：集中管理脚本、浏览器扩展与编辑器扩展，覆盖 **B站字幕下载与 AI 总结**、**网页 API 抓包与导出**、**Markdown 内联思维导图预览** 等场景。

[![License: GPL-3.0](https://img.shields.io/badge/License-GPL--3.0-blue.svg)](LICENSE)
[![Stars](https://img.shields.io/github/stars/itsDopamine/web-utils?style=social)](https://github.com/itsDopamine/web-utils/stargazers)

## 亮点项目

### B站视频 → 字幕 + AI 笔记，一键搞定

开源 **B站 / 哔哩哔哩（Bilibili）字幕工具**：支持合集、多P视频与番剧的**字幕批量下载**（AI 字幕优先，导出 SRT / TXT / JSON、合并输出、限流防封）、**AI 字幕总结**（中文 Markdown、自定义 Prompt、DeepSeek / OpenAI 兼容接口）、**思维导图**（SVG / PNG 导出）、**时间戳点击跳转**与会话缓存，适合网课学习、播客访谈、长视频笔记与资料整理。

- **下载字幕**：一键扒下整个合集，SRT / TXT / JSON 随选，网课与访谈再也不用手敲。
- **AI 总结**：长视频自动提炼重点，秒出中文总结 + 思维导图，点时间戳直接回听原句。
- **按需选用**：融合版 `bilibili-tools.user.js` 一个浮球全都有，也可单独安装「字幕批量下载」或「AI 总结」。

[立即安装 B站字幕工具（GitHub Raw，支持自动更新）](https://raw.githubusercontent.com/itsDopamine/web-utils/main/userscripts/bilibili-tools.user.js)

<details>
<summary>搜索关键词</summary>

B站字幕下载 · 哔哩哔哩字幕导出 · Bilibili subtitle download / batch export · B站 AI 总结 · 视频总结 · AI 思维导图 · 时间戳跳转 · SRT/TXT/JSON · 网课笔记 · 学习资料备份 · DeepSeek · ChatGPT · OpenAI 兼容接口 · 硅基流动 · 通义千问

</details>

### API Capture Toolkit → 网页请求一键抓包导出

抓取任意网页的 `fetch` / XHR / `sendBeacon`，支持筛选去重、脱敏，并导出 Postman v2.1 / HAR 1.2 / 原始 JSON / cURL。[查看说明](extensions/browser/api-capture/README.md) · [安装脚本](userscripts/api-capture.user.js)

### Markmap Inline → Markdown 预览内联思维导图

在 VS Code 的 Markdown 预览中直接渲染 ` ```markmap ` 代码块，离线打包 `@markmap/element`，跟随编辑器明暗主题，支持 `minimal` / `minimal-colored` / `classic` / `cards` 主题、frontmatter 选项与 PNG/SVG/原文复制。[查看说明](extensions/ide/markmap-inline/README.zh-CN.md)

- [Open VSX](https://open-vsx.org/extension/itsDopamine/markmap-inline)

## 目录结构

```text
web-utils/
├── userscripts/                 # 脚本项目
│   ├── bilibili-tools/          # B站工具
│   │   ├── core/                # 视频识别、cid、字幕读取（不含 UI）
│   │   ├── shell/               # UI 组合层
│   │   ├── features/            # 独立功能模块
│   │   │   ├── subtitle-batch.js / subtitle-batch.css
│   │   │   └── ai-summary.js / ai-summary.css
│   │   ├── prompts/             # 默认提示词
│   │   │   └── default-summary.md
│   │   ├── styles/              # 公共样式（按钮/滚动条/深色模式）
│   │   │   └── common.css
│   │   ├── assets/              # 工具头像（内联 @icon 与浮球头像）
│   │   │   └── icon.png
│   │   ├── scripts/build.js     # 组装产物并同步
│   │   ├── dist/                # 构建产物
│   │   ├── package.json
│   │   └── README.md
│   ├── bilibili-subtitle-batch.user.js  # 可安装产物
│   ├── bilibili-ai-summary.user.js
│   ├── bilibili-tools.user.js
│   └── api-capture.user.js      # 由 extensions/browser/api-capture 构建同步
├── extensions/                  # 扩展目录
│   ├── browser/                 # 浏览器扩展
│   │   └── api-capture/         # API Capture Toolkit（DevTools 扩展 + 用户脚本）
│   └── ide/                     # IDE 扩展
│       └── markmap-inline/      # Markmap Inline（VS Code 扩展）
│           ├── src/             # 宿主钩子、预览挂载与样式
│           ├── scripts/build.js # esbuild 离线打包并生成 dist/extension/
│           ├── test/            # 单元测试
│           └── dist/            # 构建产物（不提交）
├── docs/                        # 使用说明、设计记录等补充文档
├── CHANGELOG.md
├── AGNETS.md                    # Agent 开发规则
├── LICENSE                      # GPL-3.0 许可证
└── README.md
```

## 已收录脚本与插件

| 名称                          | 形态 / 适用站点                                                   | 功能                                                                                                                                                  | 入口                                                                                                                                                                        | 许可    |
| ----------------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| B站合集/多P字幕批量下载       | 油猴脚本 · `www.bilibili.com/video/*`                             | 批量下载 B站合集/多P视频各分P字幕（AI 字幕优先），支持 SRT / TXT / JSON 导出、合并输出与限流控制                                                      | [`userscripts/bilibili-subtitle-batch.user.js`](userscripts/bilibili-subtitle-batch.user.js)                                                                                | GPL-3.0 |
| B站视频字幕 AI 总结助手       | 油猴脚本 · `www.bilibili.com/video/*`、`list/*`、`bangumi/play/*` | 读取 B站当前视频字幕并调用 OpenAI 兼容接口生成中文 Markdown 总结，支持多 API 配置、自定义 Prompt、字幕分段、时间跳转与总结缓存                        | [`userscripts/bilibili-ai-summary.user.js`](userscripts/bilibili-ai-summary.user.js)                                                                                        | GPL-3.0 |
| B站字幕工具（bilibili-tools） | 油猴脚本 · `www.bilibili.com/video/*`、`list/*`、`bangumi/play/*` | 合集/多P字幕批量下载（SRT/TXT/JSON）+ AI 总结与思维导图、时间跳转、多 API 配置与会话缓存                                                              | [`userscripts/bilibili-tools.user.js`](userscripts/bilibili-tools.user.js)                                                                                                  | GPL-3.0 |
| API Capture Toolkit           | 油猴脚本 + DevTools 扩展 · 任意网页                               | 抓取 `fetch` / XHR / `sendBeacon`，筛选去重、脱敏，导出 Postman v2.1 / HAR 1.2 / 原始 JSON / cURL                                                     | [`userscripts/api-capture.user.js`](userscripts/api-capture.user.js) · [`extensions/browser/api-capture/README.md`](extensions/browser/api-capture/README.md)               | GPL-3.0 |
| Markmap Inline                | VS Code 扩展 · Markdown 预览                                      | 在 Markdown 预览中内联渲染 ` ```markmap ` 代码块，离线打包 `@markmap/element`，自适应明暗主题，支持主题/配色 frontmatter 与全局设置、PNG/SVG/原文复制 | [`extensions/ide/markmap-inline/README.zh-CN.md`](extensions/ide/markmap-inline/README.zh-CN.md) · [GitHub Release VSIX](https://github.com/itsDopamine/web-utils/releases) | GPL-3.0 |

## 安装与更新

1. 浏览器安装 [Tampermonkey](https://www.tampermonkey.net/) 或 [ScriptCat](https://scriptcat.org/)。
2. 安装脚本时可以**使用 GitHub Raw 链接**，便于脚本管理器检查更新：

```text
https://raw.githubusercontent.com/itsDopamine/web-utils/main/userscripts/bilibili-subtitle-batch.user.js
https://raw.githubusercontent.com/itsDopamine/web-utils/main/userscripts/bilibili-ai-summary.user.js
https://raw.githubusercontent.com/itsDopamine/web-utils/main/userscripts/bilibili-tools.user.js
https://raw.githubusercontent.com/itsDopamine/web-utils/main/userscripts/api-capture.user.js
```

3. 新版本发布后，在脚本管理器中执行「检查更新」即可同步。
4. DevTools 扩展形态：在 `chrome://extensions` 或 `edge://extensions` 开启开发者模式，加载 `extensions/browser/api-capture/` 目录即可。
5. Markdown 内联导图：在 Cursor / VSCodium / Windsurf / Trae 等的扩展市场搜索 **Markmap Inline**（[Open VSX](https://open-vsx.org/extension/itsDopamine/markmap-inline)）安装；也可从 [GitHub Releases](https://github.com/itsDopamine/web-utils/releases) 下载 `markmap-inline-<版本>.vsix`，用`code --install-extension`安装，重载窗口后生效；或在 `extensions/ide/markmap-inline/` 执行 `npm install && npm run package` 自行打包。

## 开发与维护

约定见 [AGNETS.md](AGNETS.md)。

## 免责声明

这些脚本与扩展仅用于个人学习、数据备份与效率工具，请遵守目标网站的服务条款与 robots 约定，不要用于大规模抓取或商业用途。

## 许可证

[GPL-3.0](LICENSE)
