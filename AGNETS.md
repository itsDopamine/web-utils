# Agent 开发规则

本文件记录 AI Agent 与开发者在仓库内改动代码时需遵守的约定。

## 目录与分包

- 每个工具以独立子项目组织：脚本项目放在 `userscripts/<工具名>/`、扩展项目放在 `extensions/`，源码、构建脚本与说明都收敛在子项目目录内，不在仓库根目录散放源码。
- 构建后把可安装的 `<功能描述>.user.js` 同步到顶层 `userscripts/`；油猴脚本必须带完整的 `// ==UserScript==` 元数据头：`@name`、`@namespace`、`@homepage`、`@supportURL`、`@version`、`@description`、`@author`、`@match`、`@license`、`@run-at`。
- 浏览器扩展放在 `extensions/browser/<扩展名>/`，包含 `manifest.json`、源码、测试与说明，不提交打包密钥、Token 配置文件和构建产物；油猴产物同步到 `userscripts/`。
- IDE 扩展放在 `extensions/ide/<扩展名>/`，以 `package.json` 的 `contributes` 作为扩展清单，源码置于 `src/`、构建脚本置于 `scripts/`、测试置于 `test/`。

## B站字幕工具（userscripts/bilibili-tools）

- 功能改动只动 `features/`，公共能力动 `core/`，UI 形态动 `shell/`，提示词动 `prompts/`，不直接编辑 `dist/` 或顶层 `userscripts/*.user.js`（产物每次构建都会覆盖）。
- 新增功能模块：在 `features/` 下新增一对 `<功能>.js`（调用 `registerFeature`）与 `<功能>.css`，再在 `scripts/build.js` 的 `FEATURES`、`PRODUCTS` 的 `features` 与 `shell.order` 中加入即可；外壳自动给它分配容器、导航项、样式与浮球/面板能力。
- 改动任一模块、提示词或外壳后运行构建，并顺带回归三个产物。
- 版本统一由 `userscripts/bilibili-tools/package.json` 与 `scripts/build.js` 的 `VERSION` 管理，变更记入 `CHANGELOG.md`；各产物独立安装、独立检查更新。

## 通用约定

- 跨域请求只声明实际需要的 `@connect`，不要滥用 `@connect *`。
- 涉及批量请求的脚本内置限流（批次大小、批次间隔、单份间隔），避免触发平台风控。
- 每次发版同步递增子项目版本号，并在 `README.md` 的「已收录脚本与插件」表格补充或更新条目。
- 未经用户明确要求，不要自动提交代码。

## B站脚本组装

B站字幕工具是独立子项目，全部源码与构建脚本位于 [`userscripts/bilibili-tools/`](userscripts/bilibili-tools/README.md)。修改源码后在本子项目内构建，产物会自动同步到顶层 `userscripts/`：

```bash
cd userscripts/bilibili-tools && npm run build
# 或：node userscripts/bilibili-tools/scripts/build.js
```

| 层        | 目录                                                           | 职责                                                                                                                          |
| --------- | -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| 领域核心  | `userscripts/bilibili-tools/core/`                             | 视频识别、cid 获取、字幕轨道读取、`GM_xmlhttpRequest` 封装；不含 UI                                                           |
| UI 组合层 | `userscripts/bilibili-tools/shell/`                            | 浮球（拖拽 + 位置记忆）、面板（调宽 + 尺寸自适应）、导航与布局切换；不含业务                                                  |
| 功能模块  | `userscripts/bilibili-tools/features/<功能>.js` + `<功能>.css` | 各自实现业务并调用 `globalThis.__BILI_APP__.registerFeature({ id, title, icon, mount, onActivate })` 注册自己；模块之间零感知 |
| 提示词    | `userscripts/bilibili-tools/prompts/default-summary.md`        | AI 默认总结提示词的唯一来源，构建时注入 `__BILI_PROMPTS__`，不在 JS 里重复维护                                                |

`userscripts/bilibili-tools/scripts/build.js` 的 `PRODUCTS` 配置定义了每个产物的 `@match` / `@grant` / `@connect`、`@license`、`shell` 布局配置与 `features` 列表。融合版 `bilibili-tools.user.js` 与子项目目录同名，默认布局为 `sidebar`（左侧导航按 `order: ['ai', 'batch']` 排列，AI 总结在左），也可改为 `tabs`（顶部标签）或 `single`（单模块，两个独立产物即为此布局），切换布局不需要改任何功能模块。

AI 总结因支持用户填写任意 OpenAI 兼容 Base URL，无法预先枚举域名，故使用 `@connect *`（仅在你主动配置 API Key 后才会向该域发请求）；批量下载独立版仍只声明必要的 B站域名。

## 版本发布

### 通用约定

1. 仓库使用 `X.Y.Z` 版本 tag 记录一次发布；tag 版本不等于单个工具的版本号，每次发版按需在 tag 说明与 [`CHANGELOG.md`](CHANGELOG.md) 中列出本次有更新的工具及其版本。
2. 发版前先在 [`CHANGELOG.md`](CHANGELOG.md) 按「版本（日期）+ 简要功能要点」补充对应版本条目，并在根目录 [`README.md`](README.md) 的「已收录脚本与插件」表格补充或更新条目。
3. 仓库 tag 用 `git tag -a X.Y.Z -m "release X.Y.Z ..."` 创建，说明中列出本次更新的工具。
4. 发版凭证在仓库根目录：复制 `.release.example.json` 为 `.release.json` 并填入 `{"githubToken": "..."}`；也可设置 `GITHUB_TOKEN` / `GH_TOKEN` 环境变量覆盖。脚本会拒绝已被 Git 跟踪的 `.release.json`，防止 Token 泄露。

### 发版脚本职责划分

- 专用脚本放在各自子项目 `scripts/`
- 通用脚本放在根目录 `scripts/`

两类脚本配合使用时：先由子项目发版脚本完成版本升级与（可选）tag / Release 创建，再执行 `node scripts/release-assets.js --tag X.Y.Z` 补齐其余产物。

### 发版规则

| 子项目                  | 版本来源                                                                    | 发版命令                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ----------------------- | --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| API Capture Toolkit     | `extensions/browser/api-capture/package.json` / `manifest.json`             | 详见 [`extensions/browser/api-capture/README.md`](extensions/browser/api-capture/README.md#发版)；常用 `npm run release:prepare -- --dry-run`、`npm run release:publish -- patch`（加 `--tag X.Y.Z` 才创建仓库 tag 与 Release）                                                                                                                                                                                                                                |
| Markmap Inline          | `extensions/ide/markmap-inline/package.json`                                | 递增版本后在 `extensions/ide/markmap-inline/` 执行 `npm test && npm run package`；打 tag 后由 `node scripts/release-assets.js --tag X.Y.Z` 上传 VSIX 到 GitHub Release，本地可用 `buddycn --install-extension dist/markmap-inline-<版本>.vsix` 安装；推送 `X.Y.Z` tag 时 `.github/workflows/publish-openvsx.yml` 自动测试、打包，与 Open VSX 线上版本号不同才发布；手动发布用 `npx --yes ovsx@latest publish dist/markmap-inline-<版本>.vsix -p $env:OVSX_PAT` |
| B站合集/多P字幕批量下载 | `userscripts/bilibili-tools/package.json` / `scripts/build.js` 的 `VERSION` | 三个产物共用同一版本一并更新；递增版本后运行 `npm run build`（在 `userscripts/bilibili-tools/` 下）并同步更新 `CHANGELOG.md`                                                                                                                                                                                                                                                                                                                                   |
| B站视频字幕 AI 总结助手 | 同上                                                                        | 同上                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| B站字幕工具（融合版）   | 同上                                                                        | 同上                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 其他独立油猴脚本        | 脚本头部 `@version`                                                         | 递增 `@version` 并同步更新 `CHANGELOG.md`                                                                                                                                                                                                                                                                                                                                                                                                                      |

构建会同步可安装产物：`npm run build`（B站工具）同步到 `userscripts/bilibili-*.user.js`，`npm run release:prepare`（API Capture）同步到 `userscripts/api-capture.user.js`，无需手工复制。
