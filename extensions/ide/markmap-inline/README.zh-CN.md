# Markmap Inline

[![License: GPL-3.0](https://img.shields.io/badge/License-GPL--3.0-blue.svg)](https://github.com/itsDopamine/web-utils/blob/main/LICENSE)
[![Markmap Inline](https://img.shields.io/open-vsx/v/itsDopamine/markmap-inline?label=Markmap%20Inline)](https://open-vsx.org/extension/itsDopamine/markmap-inline)
[![Downloads](https://img.shields.io/open-vsx/dt/itsDopamine/markmap-inline?label=Downloads)](https://open-vsx.org/extension/itsDopamine/markmap-inline)
[![VS Code](https://img.shields.io/badge/VS%20Code-%5E1.89.0-007ACC)](https://code.visualstudio.com/)
[![README English](https://img.shields.io/badge/README-English-blue)](https://github.com/itsDopamine/web-utils/blob/main/extensions/ide/markmap-inline/README.md)
[![README 简体中文](https://img.shields.io/badge/README-简体中文-purple)](https://github.com/itsDopamine/web-utils/blob/main/extensions/ide/markmap-inline/README.zh-CN.md)

![Markmap Inline 预览效果](https://raw.githubusercontent.com/itsDopamine/web-utils/main/extensions/ide/markmap-inline/images/demo.png)

在 VS Code 内置的 **Markdown 预览**中内联渲染 `markmap` 代码块，离线打包 [`@markmap/element`](https://github.com/markmap/markmap)，沿用 `@markmap/*` 的主题与布局引擎，支持 frontmatter 自定义样式、编辑器明暗主题自适应与图片/原文复制。

## 功能特性

- **实时内联预览**：打开 Markdown 预览即可渲染 `markmap` 代码块，无需切换到单独的导图编辑器。
- **支持代码块语法**：识别带 `markmap` 标识符的围栏代码块，其他代码块保持原有渲染。
- **可自定义预览**：通过代码块 frontmatter 调整主题、配色与布局，兼容 `@markmap/*` 的 `IMarkmapJSONOptions`（见 [`jsonOptions` 选项列表](https://markmap.js.org/docs/guide/options)）。
- **主题与明暗配色**：内置 `minimal` / `minimal-colored` / `classic` / `cards` 四种主题；`colorScheme: auto` 跟随编辑器明暗主题，也可固定为 `light` / `dark`。
- **工具栏与复制**：缩放、适应视图、展开/折叠层级，以及复制 PNG、SVG、Markdown 原文。
- **离线可用**：渲染内核随扩展打包，安装后无需联网；修改 `markmapInline.*` 设置后自动刷新预览。

## 使用方法

在 Markdown 文件中插入 `markmap` 代码块，打开预览后会自动渲染：

````markdown
```markmap
---
markmap:
  theme: minimal-colored
  color: ["#0056ff", "#26cd6d", "#ff9501"]
  colorDepth: 2
---
# Markdown 语法

## 分支 A
- 子节点

## 分支 B
- 子节点
```
````

### 行内配置

#### Frontmatter 选项

每个思维导图都可以在 `markmap` 代码块的 frontmatter 中单独配置，`markmap:` 下的选项对应 [`IMarkmapJSONOptions`](https://markmap.js.org/docs/guide/options)，所有选项均为可选：

- **`theme`**：主题，可选 `minimal`、`minimal-colored`、`classic`、`cards`。
- **`color`**：分支调色板数组，按**顺序**给分支分配颜色（`minimal-colored`、`classic`、`cards` 生效）。
- **`colorDepth`**：分支颜色冻结深度；`minimal-colored` 默认 `2`（按一级分支上色），`0` 表示不冻结。
- **`layout`**：布局方式，可选 `tree`、`two-sided`、`org-chart`。
- **`levelGap` / `siblingGap` / `wrapWidth`**：层级间距、同级间距与文本换行宽度。
- **`foldLevel`**：初始折叠层级。
- 其他 `@markmap/view` 选项（`fitPadding`、`fitMaxScale`、`minScale`、`maxScale`、`duration`、`zoom`、`pan`、`direction`）同样支持，详见 [`ViewOptions`](https://markmap.js.org/docs/packages/view#options)。

#### 选项优先级

> **代码块 frontmatter > 扩展设置 `markmapInline.*` > `@markmap/*` 默认值**

例如 frontmatter 中写了 `theme: minimal`，会覆盖全局的 `markmapInline.defaultTheme`；明暗配色则由 `markmapInline.colorScheme` 统一控制。

### 插件配置

**`markmapInline.defaultTheme`**

- **类型**：`string`，可选 `minimal` / `minimal-colored` / `classic` / `cards`
- **默认值**：`minimal`
- **说明**：frontmatter 未指定 `theme` 时的默认主题；`minimal-colored` 在 `minimal` 细线的基础上增加分支调色板。

**`markmapInline.colorScheme`**

- **类型**：`string`，可选 `auto` / `light` / `dark`
- **默认值**：`auto`
- **说明**：明暗配色，`auto` 跟随编辑器主题（`vscode-dark` / `vscode-light` / 高对比度主题），也可固定为 `light` 或 `dark`。

**`markmapInline.defaultOptions`**

- **类型**：`object`：所有思维导图的全局默认选项，对应 [Frontmatter 选项](#frontmatter-选项) 中的 `markmap`，以及 `theme`、`color`、`colorDepth`、`layout`、`levelGap`、`siblingGap`、`wrapWidth`、`foldLevel`、`fitPadding`、`fitMaxScale`、`minScale`、`maxScale`、`duration`、`zoom`、`pan`、`direction`。
- **默认值**：`{}`
- **说明**：frontmatter 中的同名选项会覆盖这里的值；其中的 `theme` 优先于 `markmapInline.defaultTheme`。

全局分支配色示例（`settings.json`）：

```json
{
  "markmapInline.defaultTheme": "minimal-colored",
  "markmapInline.defaultOptions": {
    "color": ["#0056ff", "#26cd6d", "#ff9501", "#a855f7", "#00b4d8", "#e11d48"],
    "colorDepth": 2,
    "levelGap": 70,
    "siblingGap": 8
  }
}
```

**`markmapInline.customCss`**

- **类型**：`string`
- **默认值**：`""`
- **说明**：自定义 CSS 覆盖 `--mm-*` 主题 token；可直接写声明（如 `--mm-edge: #0056ff;`）或完整 CSS 规则。

**`markmapInline.height`**

- **类型**：`number`
- **默认值**：`420`
- **说明**：每个导图容器的高度（px）。

**`markmapInline.toolbar`**

- **类型**：`boolean`
- **默认值**：`true`
- **说明**：是否显示工具栏（缩放、适应视图、展开/折叠与复制）。

**`markmapInline.toolbarItems`**

- **类型**：`string[]`
- **默认值**：全部按钮
- **说明**：自定义工具栏按钮顺序，可选 `zoom-in`、`zoom-out`、`fit`、`expand-all`、`fold-level`、`copy-png`、`copy-svg`、`copy-markdown`。

## 自定义 `minimal` 连线颜色

`minimal` 不使用分支调色板，连线、折叠点描边与文字分别由 `--mm-edge`、`--mm-text`、`--mm-bg` 控制。上色有两种方式：

- **按分支不同颜色**：使用 `minimal-colored` 主题，通过 `color` 数组配置，无需写 CSS。
- **整张图统一连线色**：用 `customCss` 覆盖 `--mm-edge`：

```json
{
  "markmapInline.customCss": "--mm-edge: #0056ff;"
}
```

纯声明会自动包进 `.markmap-inline markmap-view { ... }`；需要按明暗主题分别设置时写完整 CSS 规则：

```json
{
  "markmapInline.customCss": ".vscode-dark .markmap-inline markmap-view { --mm-edge: #4fc3f7; --mm-text: #ddd; } .vscode-light .markmap-inline markmap-view { --mm-edge: #0056ff; --mm-text: #333; }"
}
```

## 安装与构建

本子项目位于 `extensions/ide/markmap-inline/`，需要 Node.js 18+ 与 npm：

```bash
cd extensions/ide/markmap-inline
npm install
npm test
npm run package
```

生成的 VSIX 位于 `dist/markmap-inline-<版本>.vsix`，用 `code --install-extension` 安装，重载窗口后生效；也可直接从 [GitHub Releases](https://github.com/itsDopamine/web-utils/releases) 下载同名 VSIX 安装。Cursor、VSCodium、Windsurf、Trae 等编辑器可在 [Open VSX](https://open-vsx.org/extension/itsDopamine/markmap-inline) 搜索 **Markmap Inline** 安装。开发调试可执行 `npm run build` 生成 `dist/extension/`。

## 升级 `@markmap/element`

修改 `package.json` 的 `devDependencies` 中 `@markmap/element` 版本，`npm install && npm run build && npm test` 即可；若该包调整了 `<markmap-view>` 属性或 `ViewOptions`，只需同步 `src/preview-src.js` 与 `src/export.js` 的胶水代码。

## 与 markmap-universe 的区别

配置结构与 [VS Code Markmap Universe](https://github.com/markmap-universe/vscode-extension) 保持一致，但本扩展聚焦 **内置 Markdown 预览的代码块内联渲染**：仅支持 ` ```markmap ` 代码块，不包含 `hexo-markmap` 标签、标签高度参数或语法高亮；额外提供 `minimal-colored` 主题、`customCss` token 覆盖、工具栏按钮自定义与 PNG/SVG/原文复制。

## 感谢

- [markmap/markmap](https://github.com/markmap/markmap)
- [markmap/markmap-vscode](https://github.com/markmap/markmap-vscode)
- [markmap-universe/vscode-extension](https://github.com/markmap-universe/vscode-extension)
- [phoihos/vscode-markdown-markmap](https://github.com/phoihos/vscode-markdown-markmap)

## 初心

markmap 项目的 `gera2ld.markmap-vscode` 只提供「整篇 Markdown → 导图」的自定义编辑器，不在内置 Markdown 预览里渲染 `markmap` 代码块（见 [markmap/markmap-vscode#4](https://github.com/markmap/markmap-vscode/issues/4)）。本扩展只补上这一层内联胶水，渲染内核仍是 `@markmap/*` npm 包。
