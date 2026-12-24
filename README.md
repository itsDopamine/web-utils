# web-utils

个人浏览器工具仓库：集中管理自己写的油猴脚本（Userscript）与浏览器扩展（Extension），公开仓库，方便安装、备份与版本追踪。各子项目独立维护版本与发版，互不干扰。

## 目录结构

```text
web-utils/
├── userscripts/                 # 可直接安装的油猴脚本（*.user.js）
│   ├── bilibili-subtitle-batch-download.user.js
│   └── api-capture.user.js      # 由 extensions/api-capture 构建同步
├── extensions/                  # 浏览器扩展（Manifest V3），每个扩展一个子目录
│   └── api-capture/             # API Capture Toolkit，含源码、测试与发版脚本
├── docs/                        # 使用说明、设计记录等补充文档
├── LICENSE                      # MIT 许可证
└── README.md
```

## 已收录脚本与插件

| 名称 | 形态 / 适用站点 | 功能 | 入口 |
| --- | --- | --- | --- |
| B站合集/多P字幕批量下载 | 油猴脚本 · `www.bilibili.com/video/*` | 批量获取合集（`ugc_season`）/ 多P视频各分P字幕（AI 字幕优先），支持 SRT / TXT / JSON 导出、合并输出与限流控制 | [`userscripts/bilibili-subtitle-batch-download.user.js`](userscripts/bilibili-subtitle-batch-download.user.js) |
| API Capture Toolkit | 油猴脚本 + DevTools 扩展 · 任意网页 | 抓取 `fetch` / XHR / `sendBeacon`，筛选去重、脱敏，导出 Postman v2.1 / HAR 1.2 / 原始 JSON / cURL | [`userscripts/api-capture.user.js`](userscripts/api-capture.user.js) · [`extensions/api-capture/README.md`](extensions/api-capture/README.md) |

## 安装与更新

1. 浏览器安装 [Tampermonkey](https://www.tampermonkey.net/) 或 [Violentmonkey](https://violentmonkey.github.io/)。
2. 安装脚本时**使用 GitHub Raw 链接**，而不是本地文件，这样脚本管理器才能检查更新：

```text
https://raw.githubusercontent.com/itsDopamine/web-utils/main/userscripts/bilibili-subtitle-batch-download.user.js
https://raw.githubusercontent.com/itsDopamine/web-utils/main/userscripts/api-capture.user.js
```

3. 后续修改推送到 `main` 分支后，在脚本管理器中执行「检查更新」即可同步（更新依据为脚本头部的 `@version`）。
4. DevTools 扩展形态：在 `chrome://extensions` 或 `edge://extensions` 开启开发者模式，加载 `extensions/api-capture/` 目录即可。

> 脚本头部的 `@namespace` 统一为 `https://github.com/itsDopamine/web-utils`，与仓库地址保持一致，便于脚本管理器正确识别同名脚本。

## 独立版本发布

每个子项目独立维护版本号与 GitHub Release，通过 tag 前缀隔离，互不干扰：

| 子项目 | 版本来源 | tag 格式 | 发版命令 |
| --- | --- | --- | --- |
| API Capture Toolkit | `extensions/api-capture/package.json` / `manifest.json` | `api-capture/vX.Y.Z` | 在 `extensions/api-capture/` 下执行 `npm run release:prepare -- --dry-run`、`npm run release:publish -- patch` |
| 独立油猴脚本 | 脚本头部 `@version` | `<脚本名>/vX.Y.Z` | 递增 `@version` 并打对应前缀 tag |

`npm run build` / `npm run release:prepare` 会自动把新构建的油猴脚本同步到 `userscripts/api-capture.user.js`，无需手工复制。发版脚本的 Token 配置与使用说明见 [`extensions/api-capture/README.md`](extensions/api-capture/README.md#发版)。

每次发版前先在 [`CHANGELOG.md`](CHANGELOG.md) 对应版本下补充「新增 / 变更 / 修复」条目；`release:publish` 生成的 GitHub Release 说明会优先取该版本段落，再附上安装指引，避免直接堆砌原始提交列表。

整个仓库共用一份发版凭证：由根目录模板 `.release.example.json` 复制出 `.release.json` 并填入 Token（已被 `.gitignore` 忽略，不会提交）。

## 新增脚本或扩展约定

- 油猴脚本放在 `userscripts/` 下，命名为 `<功能描述>.user.js`，必须带完整的 `// ==UserScript==` 元数据头：`@name`、`@namespace`、`@version`、`@description`、`@author`、`@match`、`@license`、`@run-at`。
- 跨域请求只声明实际需要的 `@connect`，不要滥用 `@connect *`。
- 涉及批量请求的脚本内置限流（批次大小、批次间隔、单份间隔），避免触发平台风控。
- 浏览器扩展放在 `extensions/<扩展名>/`，包含 `manifest.json`、源码、测试与说明，不提交打包密钥、Token 配置文件和构建产物；油猴产物同步到 `userscripts/`。
- 每次发版同步递增子项目版本号，并在本文件的「已收录脚本与插件」表格补充或更新条目。

## 免责声明

这些脚本与扩展仅用于个人学习、数据备份与效率工具，请遵守目标网站的服务条款与 robots 约定，不要用于大规模抓取或商业用途。

## 许可证

[MIT](LICENSE)
