# 更新日志

按版本记录本仓库脚本与插件的变更；B站字幕工具三个产物共用版本，API Capture Toolkit 与 Markmap Inline 独立维护版本。

## 未发布

- 调整 Markmap Inline 0.5.9：扩展 ID 改为 `local.markmap-inline`，容器类名与 `customCss` 选择器统一改为 `.markmap-inline`（升级安装前需先卸载旧 ID `local.markmap-inline-v1`）
- 调整 Markmap Inline 0.5.8：扩展显示名去掉 `(v1 themes)`，文档统一改为 `@markmap/*` 表述，不再称「官方」
- 新增 Markmap Inline 0.5.7：新增 `minimal-colored` 主题，保留 `minimal` 细线无下划线与亮底彩边圆点，按一级分支顺序分配 `color` 数组颜色，还原按分支配色的思维导图效果
- 新增 Markmap Inline 0.5.6：新增 `markmapInline.customCss` 配置项，可覆盖 `--mm-*` 主题 token（如 `--mm-edge`）以保留 `minimal` 极简细线并自定义连线颜色
- 新增 Markmap Inline 0.5.5：在 Markdown 预览中内联渲染 ` ```markmap ` 代码块，离线打包 `@markmap/element@1.2.2`，自适应编辑器明暗主题，支持 `minimal` / `classic` / `cards` 主题、frontmatter 与全局选项（覆盖 `@markmap/*` 全部选项，修改设置自动刷新预览）；工具栏置顶显示，提供缩放/折叠与「Copy PNG / Copy SVG / Copy markdown」三个英文按钮及英文状态提示（`Copied PNG` / `Copied SVG` / `Copied markdown`），Copy PNG 使用通用复制图标，附构建、打包与单元测试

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
