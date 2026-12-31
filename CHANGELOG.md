# 更新日志

按版本记录本仓库脚本与插件的变更；B站字幕工具三个产物共用版本，API Capture Toolkit 与 Markmap Inline 独立维护版本。

## 1.2.5（2026-12-31）

- 更新 Markmap Inline 0.2.1：默认 README 改为英文并保留中文版 `README.zh-CN.md`，补充预览截图与 Open VSX 安装说明；扩展描述改为英文并新增 `galleryBanner`

## 1.2.4（2026-12-30）

- 新增 Markmap Inline 0.2.0：在 Markdown 预览中内联渲染 ` ```markmap ` 代码块，自适应编辑器明暗主题，支持 `minimal` / `minimal-colored` / `classic` / `cards` 主题、frontmatter 与全局选项、`customCss` token 覆盖、工具栏按钮自定义及 PNG/SVG/原文复制；补齐扩展图标、README 与元数据，通过 GitHub Release 发布 VSIX
- 调整扩展目录重组为 `extensions/browser/` 与 `extensions/ide/` 二级目录，同步更新构建与发版脚本路径
- 统一发版规则到 `AGNETS.md`，`scripts/release-assets.js` 支持上传 Markmap Inline VSIX 产物

## 1.2.3（2026-12-26）

- 优化脚本 `@description` 与仓库 README 介绍，突出字幕下载、AI 总结与思维导图等核心能力

## 1.2.2（2026-12-25）

- 修复思维导图时间跳转点击失效，禁止导图文字选中

## 1.2.1（2026-12-25）

- 修复 AI 总结生成中切换面板问题，统一 AI 生成中加载提示文案
- 新增生成失败提示和错误状态
- 思维导图支持拖动平移、Ctrl+滚轮缩放与双击放大，默认自适应并居中显示
- 优化部分UI和文案提示

## 1.2.0（2026-12-24）

- 新增 AI 思维导图：与总结一次返回，支持 SVG 逻辑图展示、时间跳转与 SVG/PNG 保存
- 提示词统一收敛至 `prompts/`，`ai-summary` 拆分为多文件模块便于维护
- 新增会话内总结缓存，避免刷新页面重复首次自动总结
- 提高总结输出长度上限，修复长视频总结被截断的问题
- 修复 AI 总结失败或切换 Tab 时面板闪动、导图解析失败与连线遮挡文字等问题
- 调整底部按钮顺序，「批量下载」Tab 更名为「字幕下载」，生成中同步导图加载状态

## 1.1.0（2026-12-24）

- 新增融合版 `bilibili-tools.user.js`，组合 AI 字幕总结与字幕批量下载
- 重构为核心 / 外壳 / 功能模块三层结构，统一公共样式与工具头像
- 默认总结提示词外置，批量下载新增停止下载与全选行按钮
- 公共 toast 与未登录提示，按权限区分字幕读取失败原因
- 修复切换 Tab 面板高度变化、`getCid` 串号及百炼兼容接口报错

## 1.0.1（2026-12-24）

- 初始化仓库，新增 B站字幕批量下载、AI 字幕总结与 API Capture Toolkit
