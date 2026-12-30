# B站字幕工具（bilibili-tools）

作者：`itsDopamine` · 协议：[GPL-3.0](../../LICENSE)

## B站视频 → 字幕 + AI 笔记，一键搞定

开源 **B站 / 哔哩哔哩（Bilibili）字幕工具**：支持合集、多P视频、**字幕批量下载**（SRT / TXT / JSON、合并输出、限流防封）、**AI 字幕总结**（中文 Markdown、自定义 Prompt、DeepSeek / OpenAI 兼容接口）、**思维导图**（SVG / PNG 导出）与**时间戳跳转**，适合网课学习、播客访谈、长视频笔记与资料整理。

仓库内独立维护的 B站油猴脚本子项目，包含「字幕批量下载」与「AI 字幕总结」两个独立功能模块，以及由两者组合而成的融合版 `bilibili-tools.user.js`（与子项目目录同名）。与 `extensions/browser/api-capture/` 一样，源码、构建脚本与说明全部收敛在本目录内。

## 目录结构

```text
userscripts/bilibili-tools/
├── core/                        # 领域核心：视频识别、cid、字幕轨道读取（不含 UI）
│   └── bilibili-subtitle-core.js
├── shell/                       # UI 组合层：浮球、面板、布局与导航（不含业务）
│   └── bilibili-shell.js
├── features/                    # 独立功能模块，彼此零感知；简单模块一对文件，复杂模块独立目录
│   ├── subtitle-batch.js        # registerFeature({ id, title, icon, mount })
│   ├── subtitle-batch.css
│   └── ai-summary/              # 多文件模块：按职责拆分，构建时按序合并到同一 IIFE
│       ├── state.js             # 共享状态、常量与基础工具
│       ├── config.js            # API 配置 / 偏好读写
│       ├── markdown.js          # Markdown 渲染与字幕分段
│       ├── ui.js                # 面板创建、内容渲染与时间跳转
│       ├── config-view.js       # 配置面板交互
│       ├── cache.js             # 视频标识与 sessionStorage 会话缓存
│       ├── mindmap.js           # 思维导图解析、SVG 布局与导出
│       ├── ai.js                # 字幕读取、OpenAI 请求与总结生成
│       ├── index.js             # 流程编排、路由监听、菜单与注册入口
│       └── index.css
├── prompts/                     # 外部提示词（AI 提示词唯一来源）
│   ├── default-summary.md       # 默认总结提示词（用户可在面板中编辑）
│   └── mindmap-format.md        # 总结 + 思维导图输出协议（固定附加，不随用户 Prompt 改动）
├── styles/                      # 公共样式（配色变量、标题栏、面板高度、按钮、表单、滚动条、深色模式唯一来源）
│   └── common.css
├── assets/                      # 工具图标：SVG 用于页面内浮球头像，PNG 用于 @icon 元数据
│   ├── icon.svg                 # 矢量头像，构建时 URL 编码注入 __BILI_AVATAR__
│   └── icon.png                 # 圆形透明 PNG，构建时 base64 注入 @icon
├── scripts/build.js             # 按 PRODUCTS 清单组装产物
├── dist/                        # 构建产物（git 忽略）
├── package.json
└── README.md
```

## 分层职责

| 层          | 职责                                                                                                                          |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `core/`     | 视频识别、cid 获取、字幕轨道读取、`GM_xmlhttpRequest` 封装                                                                    |
| `shell/`    | 浮球（拖拽 + 位置记忆）、面板（调宽 + 注入可用高度）、布局与导航、公共 toast 与未登录提示；支持 `sidebar` / `tabs` / `single` |
| `features/` | 每个模块只实现自己的业务并注册到 `globalThis.__BILI_APP__`，外壳分配容器与样式；多文件模块由 `build.js` 按序合并并统一包一层 IIFE |
| `prompts/`  | AI 提示词外置（`summary` 默认总结 / `mindmap` 导图输出协议），构建时注入 `__BILI_PROMPTS__`，避免散落在 JS 中                  |
| `styles/`   | 公共样式唯一来源：配色变量、标题栏与副标题、面板 min/max 高度、按钮、表单、滚动条、深色模式，构建时注入 `__BILI_COMMON_CSS__` |
| `assets/`   | `icon.svg` 压缩为 URL 编码 data URI 注入 `__BILI_AVATAR__`（矢量清晰、体积小）；`icon.png` 转 base64 注入 `@icon` 保证脚本管理器兼容，产物保持单文件可离线安装 |

模块之间不互相引用，也不关心 UI 以何种形式组合它们。布局、顺序与产物清单统一由 `scripts/build.js` 的 `PRODUCTS` 配置决定；融合版默认 `layout: 'tabs'`、`order: ['ai', 'batch']`（AI 总结在左）。

## 构建

在本目录下执行：

```bash
npm run build
# 或：node scripts/build.js
```

构建会生成 `dist/*.user.js`，并同步一份可安装产物到仓库顶层 `userscripts/`，便于脚本管理器统一检查更新（与 `extensions/browser/api-capture` 一致）。

| 产物                              | `@name`                       | 布局     | 功能说明                                                                                                                       |
| --------------------------------- | ----------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `bilibili-subtitle-batch.user.js` | B站合集/多P字幕批量下载       | `single` | 批量下载 B站合集/多P视频各分P字幕（AI 字幕优先），支持 SRT / TXT / JSON 导出、合并输出与限流控制                               |
| `bilibili-ai-summary.user.js`     | B站视频字幕 AI 总结助手       | `single` | 读取 B站当前视频字幕并调用 OpenAI 兼容接口生成中文 Markdown 总结，支持多 API 配置、自定义 Prompt、字幕分段、时间跳转与总结缓存 |
| `bilibili-tools.user.js`          | B站字幕工具（bilibili-tools） | `tabs`   | 单浮球 + 顶部标签融合「AI 字幕总结」与「字幕批量下载」，共用字幕读取核心；两个功能模块独立维护、可自由组合                     |

## 维护约定

- 功能改动只动 `features/`，公共字幕能力与逻辑判断动 `core/`，UI 布局、交互与公共 toast/未登录提示动 `shell/`，标题栏/高度约束/按钮/表单/滚动条/深色模式等公共样式动 `styles/common.css`，默认总结提示词动 `prompts/default-summary.md`、导图输出协议动 `prompts/mindmap-format.md`，不直接编辑 `dist/` 或顶层 `userscripts/*.user.js`。
- 新增功能模块：在 `features/` 下新增一对 `<功能>.js`（调用 `registerFeature`）与 `<功能>.css`，再在 `scripts/build.js` 的 `FEATURES`、`PRODUCTS` 的 `features` 与 `shell.order` 中加入即可；外壳自动给它分配容器、导航项、样式与浮球/面板能力。
- 模块组织：简单模块用一对 `<功能>.js` + `<功能>.css` 扁平放置；复杂度上升后升级为同名目录 `features/<功能>/`，按职责拆成多个 `.js`（样式为 `index.css`），在 `scripts/build.js` 的 `FEATURES[id].js` 数组中按依赖顺序列出即可。构建器会把数组内文件合并到同一个 IIFE，共享词法作用域，产物仍是单文件油猴脚本。
- 版本由 `package.json` 与 `scripts/build.js` 的 `VERSION` 保持一致，变更记入仓库根 `CHANGELOG.md`；发版约定统一见 [`AGNETS.md`](../../AGNETS.md#版本发布)。

## 许可
