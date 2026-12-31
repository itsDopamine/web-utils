# Markmap Inline

[![License: GPL-3.0](https://img.shields.io/badge/License-GPL--3.0-blue.svg)](https://github.com/itsDopamine/web-utils/blob/main/LICENSE)
[![Markmap Inline](https://img.shields.io/open-vsx/v/itsDopamine/markmap-inline?label=Markmap%20Inline)](https://open-vsx.org/extension/itsDopamine/markmap-inline)
[![Downloads](https://img.shields.io/open-vsx/dt/itsDopamine/markmap-inline?label=Downloads)](https://open-vsx.org/extension/itsDopamine/markmap-inline)
[![VS Code](https://img.shields.io/badge/VS%20Code-%5E1.89.0-007ACC)](https://code.visualstudio.com/)
[![README English](https://img.shields.io/badge/README-English-blue)](https://github.com/itsDopamine/web-utils/blob/main/extensions/ide/markmap-inline/README.md)
[![README 简体中文](https://img.shields.io/badge/README-简体中文-purple)](https://github.com/itsDopamine/web-utils/blob/main/extensions/ide/markmap-inline/README.zh-CN.md)

![Markmap Inline preview](https://raw.githubusercontent.com/itsDopamine/web-utils/main/extensions/ide/markmap-inline/images/demo.png)

Render `markmap` code blocks inline in the built-in **Markdown preview** of VS Code. [`@markmap/element`](https://github.com/markmap/markmap) is bundled offline, so the extension reuses the `@markmap/*` themes and layout engine and adds frontmatter styling, editor light/dark adaptation, and image / raw Markdown copy controls.

## Features

- **Live inline preview**: open the Markdown preview and `markmap` code blocks render immediately — no separate map editor required.
- **Fenced code block syntax**: recognizes fenced code blocks tagged `markmap` and leaves every other block untouched.
- **Per-map customization**: adjust theme, palette and layout via code block frontmatter, compatible with `@markmap/*` `IMarkmapJSONOptions` (see the [`jsonOptions` reference](https://markmap.js.org/docs/guide/options)).
- **Themes & light/dark colors**: four built-in themes — `minimal` / `minimal-colored` / `classic` / `cards`; `colorScheme: auto` follows the editor theme and can also be pinned to `light` / `dark`.
- **Toolbar & copy**: zoom, fit view, expand/fold levels, and copy as PNG, SVG or raw Markdown.
- **Works offline**: the rendering engine ships with the extension, no network needed; changing `markmapInline.*` settings refreshes the preview automatically.

## Usage

Insert a `markmap` code block in a Markdown file; open the preview and it renders automatically:

````markdown
```markmap
---
markmap:
  theme: minimal-colored
  color: ["#0056ff", "#26cd6d", "#ff9501"]
  colorDepth: 2
---
# Markdown syntax

## Branch A
- child

## Branch B
- child
```
````

### Inline configuration

#### Frontmatter options

Each map can be configured individually in the frontmatter of its `markmap` code block. Options under `markmap:` correspond to [`IMarkmapJSONOptions`](https://markmap.js.org/docs/guide/options); all of them are optional:

- **`theme`**: theme, one of `minimal`, `minimal-colored`, `classic`, `cards`.
- **`color`**: branch palette array that assigns colors to branches **in order** (applies to `minimal-colored`, `classic`, `cards`).
- **`colorDepth`**: depth at which branch colors freeze; `minimal-colored` defaults to `2` (colors by top-level branch), `0` disables freezing.
- **`layout`**: layout mode, one of `tree`, `two-sided`, `org-chart`.
- **`levelGap` / `siblingGap` / `wrapWidth`**: level spacing, sibling spacing and text wrap width.
- **`foldLevel`**: initial fold depth.
- Other `@markmap/view` options (`fitPadding`, `fitMaxScale`, `minScale`, `maxScale`, `duration`, `zoom`, `pan`, `direction`) are supported as well — see [`ViewOptions`](https://markmap.js.org/docs/packages/view#options).

#### Option precedence

> **Code block frontmatter > extension setting `markmapInline.*` > `@markmap/*` defaults**

For example, `theme: minimal` in frontmatter overrides the global `markmapInline.defaultTheme`; light/dark colors are controlled globally by `markmapInline.colorScheme`.

### Extension settings

**`markmapInline.defaultTheme`**

- **Type**: `string`, one of `minimal` / `minimal-colored` / `classic` / `cards`
- **Default**: `minimal`
- **Description**: Default theme when frontmatter does not set `theme`; `minimal-colored` adds a branch palette on top of `minimal`'s thin lines.

**`markmapInline.colorScheme`**

- **Type**: `string`, one of `auto` / `light` / `dark`
- **Default**: `auto`
- **Description**: Light/dark colors; `auto` follows the editor theme (`vscode-dark` / `vscode-light` / high-contrast themes), or pin it to `light` or `dark`.

**`markmapInline.defaultOptions`**

- **Type**: `object` — global defaults for every map, matching the `markmap` section in [Frontmatter options](#frontmatter-options) plus `theme`, `color`, `colorDepth`, `layout`, `levelGap`, `siblingGap`, `wrapWidth`, `foldLevel`, `fitPadding`, `fitMaxScale`, `minScale`, `maxScale`, `duration`, `zoom`, `pan`, `direction`.
- **Default**: `{}`
- **Description**: Options of the same name in frontmatter override these values; `theme` here takes precedence over `markmapInline.defaultTheme`.

Example of a global branch color palette (`settings.json`):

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

- **Type**: `string`
- **Default**: `""`
- **Description**: Custom CSS overriding `--mm-*` theme tokens; may be plain declarations (e.g. `--mm-edge: #0056ff;`) or full CSS rules.

**`markmapInline.height`**

- **Type**: `number`
- **Default**: `420`
- **Description**: Height of each map container in px.

**`markmapInline.toolbar`**

- **Type**: `boolean`
- **Default**: `true`
- **Description**: Whether to show the toolbar (zoom, fit, expand/fold and copy).

**`markmapInline.toolbarItems`**

- **Type**: `string[]`
- **Default**: all buttons
- **Description**: Customize toolbar button order; available items are `zoom-in`, `zoom-out`, `fit`, `expand-all`, `fold-level`, `copy-png`, `copy-svg`, `copy-markdown`.

## Custom `minimal` edge color

`minimal` does not use the branch palette; edges, fold-marker strokes and text are controlled by `--mm-edge`, `--mm-text` and `--mm-bg`. There are two ways to color them:

- **Different color per branch**: use the `minimal-colored` theme and configure the `color` array — no CSS needed.
- **One uniform edge color for the whole map**: override `--mm-edge` via `customCss`:

```json
{
  "markmapInline.customCss": "--mm-edge: #0056ff;"
}
```

Plain declarations are automatically wrapped in `.markmap-inline markmap-view { ... }`; for per-theme values write full CSS rules:

```json
{
  "markmapInline.customCss": ".vscode-dark .markmap-inline markmap-view { --mm-edge: #4fc3f7; --mm-text: #ddd; } .vscode-light .markmap-inline markmap-view { --mm-edge: #0056ff; --mm-text: #333; }"
}
```

## Install & build

This subproject lives in `extensions/ide/markmap-inline/` and requires Node.js 18+ and npm:

```bash
cd extensions/ide/markmap-inline
npm install
npm test
npm run package
```

The generated VSIX is written to `dist/markmap-inline-<version>.vsix`. Install it with `code --install-extension` and reload the window. You can also download the same VSIX from [GitHub Releases](https://github.com/itsDopamine/web-utils/releases), or install the extension from [Open VSX](https://open-vsx.org/extension/itsDopamine/markmap-inline) (used by Cursor, VSCodium, Windsurf, Trae and other VS Code forks) by searching for **Markmap Inline**. For development, run `npm run build` to generate `dist/extension/`.

## Upgrading `@markmap/element`

Change the `@markmap/element` version in `devDependencies` in `package.json`, then run `npm install && npm run build && npm test`. If the package changes `<markmap-view>` attributes or `ViewOptions`, only the glue code in `src/preview-src.js` and `src/export.js` needs to be updated.

## Differences from markmap-universe

The configuration structure matches [VS Code Markmap Universe](https://github.com/markmap-universe/vscode-extension), but this extension focuses on **inline rendering of ` ```markmap ` code blocks in the built-in Markdown preview**: only fenced ` ```markmap ` blocks are supported — no `hexo-markmap` tags, tag height parameters or syntax highlighting. It additionally provides the `minimal-colored` theme, `customCss` token overrides, toolbar button customization and PNG/SVG/raw Markdown copy.

## Credits

- [markmap/markmap](https://github.com/markmap/markmap)
- [markmap/markmap-vscode](https://github.com/markmap/markmap-vscode)
- [markmap-universe/vscode-extension](https://github.com/markmap-universe/vscode-extension)
- [phoihos/vscode-markdown-markmap](https://github.com/phoihos/vscode-markdown-markmap)

## Motivation

The markmap project's `gera2ld.markmap-vscode` only provides a custom editor for "whole Markdown file → map" and does not render `markmap` code blocks in the built-in Markdown preview (see [markmap/markmap-vscode#4](https://github.com/markmap/markmap-vscode/issues/4)). This extension adds just that inline glue; the rendering engine is still the `@markmap/*` npm packages.
