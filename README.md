# web-utils

个人浏览器工具收藏夹：集中管理自己写的油猴脚本（Userscript）与浏览器扩展（Extension），公开仓库，方便安装、备份与版本追踪。

## 目录结构

```text
web-utils/
├── userscripts/   # 油猴脚本，每个脚本一个独立的 *.user.js 文件
├── extensions/    # 浏览器扩展（Manifest V3），每个扩展一个子目录
├── docs/          # 使用说明、设计记录等补充文档
├── LICENSE        # MIT 许可证
└── README.md
```

## 已收录脚本

| 脚本 | 适用站点 | 功能 | 文件 |
| --- | --- | --- | --- |
| B站合集/多P字幕批量下载 | `www.bilibili.com/video/*` | 批量获取合集（`ugc_season`）/ 多P视频各分P字幕（AI 字幕优先），支持 SRT / TXT / JSON 导出、合并输出与限流控制 | [`userscripts/bilibili-subtitle-batch-download.user.js`](userscripts/bilibili-subtitle-batch-download.user.js) |

## 安装与更新

1. 浏览器安装 [Tampermonkey](https://www.tampermonkey.net/) 或 [Violentmonkey](https://violentmonkey.github.io/)。
2. 安装脚本时**使用 GitHub Raw 链接**，而不是本地文件，这样脚本管理器才能检查更新：

```text
https://raw.githubusercontent.com/itsDopamine/web-utils/main/userscripts/bilibili-subtitle-batch-download.user.js
```

3. 后续修改推送到 `main` 分支后，在脚本管理器中执行「检查更新」即可同步（更新依据为脚本头部的 `@version`）。

> 脚本头部的 `@namespace` 已设为 `https://github.com/itsDopamine/web-utils`，与仓库地址保持一致，便于脚本管理器正确识别同名脚本。

## 新增脚本约定

- 文件放在 `userscripts/` 下，命名为 `<功能描述>.user.js`，必须带完整的 `// ==UserScript==` 元数据头：`@name`、`@namespace`、`@version`、`@description`、`@author`、`@match`、`@license`、`@run-at`。
- 跨域请求只声明实际需要的 `@connect`，不要滥用 `@connect *`。
- 涉及批量请求的脚本内置限流（批次大小、批次间隔、单份间隔），避免触发平台风控。
- 每次功能改动同步递增 `@version`，并在本文件的「已收录脚本」表格补充条目。
- 浏览器扩展放在 `extensions/<扩展名>/`，包含 `manifest.json`、源码与说明，不提交打包密钥和构建产物。

## 免责声明

这些脚本仅用于个人学习、数据备份与效率工具，请遵守目标网站的服务条款与 robots 约定，不要用于大规模抓取或商业用途。

## 许可证

[MIT](LICENSE)
