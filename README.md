# web-utils

浏览器工具仓库：集中管理脚本（Userscript）与浏览器扩展（Extension）。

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
│   │   │   └── tool-avatar.png
│   │   ├── scripts/build.js     # 组装产物并同步
│   │   ├── dist/                # 构建产物
│   │   ├── package.json
│   │   └── README.md
│   ├── bilibili-subtitle-batch.user.js  # 可安装产物
│   ├── bilibili-ai-summary.user.js
│   ├── bilibili-tools.user.js
│   └── api-capture.user.js      # 由 extensions/api-capture 构建同步
├── extensions/                  # 浏览器扩展（Manifest V3）目录
│   └── api-capture/             # API Capture Toolkit
├── docs/                        # 使用说明、设计记录等补充文档
├── CHANGELOG.md
├── AGNETS.md                    # Agent 开发规则
├── LICENSE                      # GPL-3.0 许可证
└── README.md
```

## 已收录脚本与插件

| 名称                          | 形态 / 适用站点                                                   | 功能                                                                                                                           | 入口                                                                                                                                          | 许可    |
| ----------------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| B站合集/多P字幕批量下载       | 油猴脚本 · `www.bilibili.com/video/*`                             | 批量下载 B站合集/多P视频各分P字幕（AI 字幕优先），支持 SRT / TXT / JSON 导出、合并输出与限流控制                               | [`userscripts/bilibili-subtitle-batch.user.js`](userscripts/bilibili-subtitle-batch.user.js)                                                  | GPL-3.0 |
| B站视频字幕 AI 总结助手       | 油猴脚本 · `www.bilibili.com/video/*`、`list/*`、`bangumi/play/*` | 读取 B站当前视频字幕并调用 OpenAI 兼容接口生成中文 Markdown 总结，支持多 API 配置、自定义 Prompt、字幕分段、时间跳转与总结缓存 | [`userscripts/bilibili-ai-summary.user.js`](userscripts/bilibili-ai-summary.user.js)                                                          | GPL-3.0 |
| B站字幕工具（bilibili-tools） | 油猴脚本 · `www.bilibili.com/video/*`、`list/*`、`bangumi/play/*` | 「字幕批量下载」+「AI 字幕总结」                                                                                               | [`userscripts/bilibili-tools.user.js`](userscripts/bilibili-tools.user.js)                                                                    | GPL-3.0 |
| API Capture Toolkit           | 油猴脚本 + DevTools 扩展 · 任意网页                               | 抓取 `fetch` / XHR / `sendBeacon`，筛选去重、脱敏，导出 Postman v2.1 / HAR 1.2 / 原始 JSON / cURL                              | [`userscripts/api-capture.user.js`](userscripts/api-capture.user.js) · [`extensions/api-capture/README.md`](extensions/api-capture/README.md) | GPL-3.0 |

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
4. DevTools 扩展形态：在 `chrome://extensions` 或 `edge://extensions` 开启开发者模式，加载 `extensions/api-capture/` 目录即可。

## 开发与维护

约定见 [AGNETS.md](AGNETS.md)。

## 免责声明

这些脚本与扩展仅用于个人学习、数据备份与效率工具，请遵守目标网站的服务条款与 robots 约定，不要用于大规模抓取或商业用途。

## 许可证

[GPL-3.0](LICENSE)
