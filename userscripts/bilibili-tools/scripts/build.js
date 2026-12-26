"use strict";

const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const VERSION = "1.2.3";
const NAMESPACE = "https://github.com/itsDopamine";
const HOMEPAGE = "https://github.com/itsDopamine/web-utils";
const SUPPORT_URL = "https://github.com/itsDopamine/web-utils/issues";
const EOL = "\r\n";

// 三层结构：领域核心（core）→ UI 组合层（shell）→ 独立功能模块（features）
const CORE = "core/bilibili-subtitle-core.js";
const SHELL = "shell/bilibili-shell.js";
const PROMPTS = {
  summary: "prompts/default-summary.md",
  mindmap: "prompts/mindmap-format.md",
};
const COMMON_CSS = "styles/common.css";
const ICON = "assets/icon.png"; // @icon 元数据：PNG 兼容性最好
const AVATAR = "assets/icon.svg"; // 页面内浮球头像：矢量、体积小、任意 DPI 清晰
// js 为数组时表示多文件模块：按顺序合并后由构建器统一包一层 IIFE，共享同一词法作用域
const FEATURES = {
  batch: { js: ["features/subtitle-batch.js"], css: "features/subtitle-batch.css" },
  ai: {
    js: [
      "features/ai-summary/state.js",
      "features/ai-summary/config.js",
      "features/ai-summary/markdown.js",
      "features/ai-summary/ui.js",
      "features/ai-summary/config-view.js",
      "features/ai-summary/cache.js",
      "features/ai-summary/mindmap.js",
      "features/ai-summary/ai.js",
      "features/ai-summary/index.js",
    ],
    css: "features/ai-summary/index.css",
  },
};

// 每个产物都是可独立安装的单文件油猴脚本；features 与 shell 配置可自由组合
const PRODUCTS = [
  {
    file: "bilibili-subtitle-batch.user.js",
    name: "B站合集/多P字幕批量下载",
    description: "批量下载 B站合集/多P视频各分P字幕（AI 字幕优先），支持 SRT / TXT / JSON 导出、合并输出与限流控制。",
    author: "itsDopamine",
    license: "GPL-3.0",
    runAt: "document-idle",
    match: ["https://www.bilibili.com/video/*"],
    grant: ["GM_xmlhttpRequest", "GM_getValue", "GM_setValue"],
    connect: ["api.bilibili.com", "aisubtitle.hdslb.com", "*.hdslb.com"],
    shell: {
      layout: "single",
      order: ["batch"],
      launcherText: "📥",
      launcherTitle: "字幕批量下载",
      defaultWidth: 440,
      minWidth: 380,
      maxWidth: 760,
      storage: {
        fabPos: "bili_app_batch_fab_pos",
        panelWidth: "bili_app_batch_panel_width",
      },
    },
    features: ["batch"],
  },
  {
    file: "bilibili-ai-summary.user.js",
    name: "B站视频字幕 AI 总结助手",
    description: "读取 B站当前视频字幕并调用 OpenAI 兼容接口生成中文 Markdown 总结，支持多 API 配置、自定义 Prompt、字幕分段、时间跳转与总结缓存。",
    author: "itsDopamine",
    license: "GPL-3.0",
    runAt: "document-idle",
    match: ["https://www.bilibili.com/video/*", "https://www.bilibili.com/list/*", "https://www.bilibili.com/bangumi/play/*"],
    grant: ["GM_xmlhttpRequest", "GM_setValue", "GM_getValue", "GM_deleteValue", "GM_registerMenuCommand"],
    // 支持用户自定义任意 OpenAI 兼容 Base URL，无法预先枚举域名
    connect: ["*"],
    shell: {
      layout: "single",
      order: ["ai"],
      launcherText: "AI",
      launcherTitle: "AI 字幕总结",
      defaultWidth: 420,
      minWidth: 320,
      maxWidth: 720,
      // 沿用原 AI 总结脚本的存储键，升级不丢浮球位置与面板宽度
      storage: {
        fabPos: "bili_ai_summary_float_pos",
        panelWidth: "bili_ai_summary_panel_width",
      },
    },
    features: ["ai"],
  },
  {
    file: "bilibili-tools.user.js",
    name: "B站字幕工具（bilibili-tools）",
    description: "B站/Bilibili 字幕工具｜一键把视频变成字幕与 AI 笔记：批量下载 SRT/TXT/JSON、AI 总结、思维导图、时间戳跳转，网课学习必备",
    author: "itsDopamine",
    license: "GPL-3.0",
    runAt: "document-idle",
    match: ["https://www.bilibili.com/video/*", "https://www.bilibili.com/list/*", "https://www.bilibili.com/bangumi/play/*"],
    grant: ["GM_xmlhttpRequest", "GM_setValue", "GM_getValue", "GM_deleteValue", "GM_registerMenuCommand"],
    // 支持用户自定义任意 OpenAI 兼容 Base URL，无法预先枚举域名
    connect: ["*"],
    shell: {
      layout: "tabs",
      order: ["ai", "batch"],
      launcherText: "字幕工具",
      launcherTitle: "B站字幕工具",
      defaultWidth: 480,
      minWidth: 420,
      maxWidth: 960,
      storage: {
        fabPos: "bili_app_suite_fab_pos",
        panelWidth: "bili_app_suite_panel_width",
      },
    },
    features: ["ai", "batch"],
  },
];

function buildHeader(product, iconDataUri) {
  const lines = [
    "// ==UserScript==",
    `// @name         ${product.name}`,
    `// @namespace    ${NAMESPACE}`,
    `// @homepage     ${HOMEPAGE}`,
    `// @supportURL   ${SUPPORT_URL}`,
    `// @version      ${VERSION}`,
    `// @description  ${product.description}`,
    `// @author       ${product.author}`,
    ...(iconDataUri ? [`// @icon         ${iconDataUri}`] : []),
    ...product.match.map((m) => `// @match        ${m}`),
    ...product.grant.map((g) => `// @grant        ${g}`),
    ...product.connect.map((c) => `// @connect      ${c}`),
    `// @license      ${product.license}`,
    `// @run-at       ${product.runAt}`,
    "// ==/UserScript==",
  ];
  return lines.join(EOL);
}

function buildConfig(product) {
  const styles = {};
  for (const id of product.features) {
    styles[id] = fs.readFileSync(path.join(root, FEATURES[id].css), "utf8");
  }
  const commonCss = fs.readFileSync(path.join(root, COMMON_CSS), "utf8").replace(/\r?\n/g, "\n").trim();
  const config = [
    `globalThis.__BILI_SHELL_CONFIG__ = ${JSON.stringify(product.shell)};`,
    `globalThis.__BILI_STYLES__ = ${JSON.stringify(styles)};`,
    `globalThis.__BILI_COMMON_CSS__ = ${JSON.stringify(commonCss)};`,
  ];
  if (product.features.includes("ai")) {
    const prompts = {};
    for (const [key, rel] of Object.entries(PROMPTS)) {
      prompts[key] = fs.readFileSync(path.join(root, rel), "utf8").replace(/\r?\n/g, "\n").trim();
    }
    config.push(`globalThis.__BILI_PROMPTS__ = ${JSON.stringify(prompts)};`);
  }
  return config.join(EOL);
}

function normalize(text) {
  return text.replace(/\r?\n/g, "\n").trimEnd().replace(/\n/g, EOL);
}

function buildFeatureModule(id) {
  const files = FEATURES[id].js;
  const code = files.map((rel) => normalize(fs.readFileSync(path.join(root, rel), "utf8"))).join(EOL + EOL);
  return files.length > 1 ? `(function () {${EOL}"use strict";${EOL}${EOL}${code}${EOL}})();` : code;
}

// SVG 为纯文本，URL 编码比 base64 更短；仅转义 data URI 必需的字符
function svgDataUri(text) {
  const compact = text
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\s+/g, " ")
    .replace(/"/g, "'")
    .replace(/%/g, "%25")
    .replace(/#/g, "%23")
    .replace(/</g, "%3C")
    .replace(/>/g, "%3E")
    .trim();
  return `data:image/svg+xml,${compact}`;
}

const metaIconDataUri = `data:image/png;base64,${fs.readFileSync(path.join(root, ICON)).toString("base64")}`;
const avatarDataUri = svgDataUri(fs.readFileSync(path.join(root, AVATAR), "utf8"));

for (const product of PRODUCTS) {
  const moduleCodes = [
    normalize(fs.readFileSync(path.join(root, CORE), "utf8")),
    normalize(fs.readFileSync(path.join(root, SHELL), "utf8")),
    ...product.features.map(buildFeatureModule),
  ];
  const parts = [
    buildHeader(product, metaIconDataUri),
    buildConfig(product) + EOL + `globalThis.__BILI_AVATAR__ = ${JSON.stringify(avatarDataUri)};`,
    ...moduleCodes,
  ];
  const bundle = parts.join(EOL + EOL) + EOL;

  // 子项目内生成 dist 产物
  const distDir = path.join(root, "dist");
  fs.mkdirSync(distDir, { recursive: true });
  fs.writeFileSync(path.join(distDir, product.file), bundle, "utf8");

  // 同步一份可安装产物到仓库顶层 userscripts/，与 api-capture 子项目保持一致
  const shared = path.resolve(root, "..", product.file);
  fs.writeFileSync(shared, bundle, "utf8");
  console.log(
    `已生成 userscripts/bilibili-tools/dist/${product.file} 并同步到 userscripts/${product.file}（布局：${product.shell.layout}；模块：${product.features.join(" + ")}）`,
  );
}
