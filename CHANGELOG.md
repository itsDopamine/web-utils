# 更新日志

按版本记录本仓库脚本与插件的变更。各子项目共享版本号，但使用独立 tag 发布：

- API Capture Toolkit：`api-capture/vX.Y.Z`
- B站合集/多P字幕批量下载：`bilibili-subtitle/vX.Y.Z`

## 1.0.1

### 新增

- 初始化公开仓库，收录 B站合集/多P字幕批量下载脚本（`@version 1.0.1`）。
- 合入 API Capture Toolkit（Chrome/Edge DevTools 扩展 + 油猴脚本双形态），统一版本至 `1.0.1`，保留原项目完整提交历史。
- 新增 `userscripts/api-capture.user.js` 作为可直接安装的油猴产物，构建时自动同步。
- 新增 `CHANGELOG.md`，发版说明优先从对应版本段落生成。

### 变更

- API Capture Toolkit 发版流程适配单仓库多子项目：使用 `api-capture/vX.Y.Z` 独立 tag 前缀，脏检查与变更记录限定在子目录内，不受仓库其他目录改动影响。
- 两个油猴脚本的 `@namespace` 统一为 `https://github.com/itsDopamine/web-utils`。

### 修复

- API Capture Toolkit 测试适配 Node.js 22（`node --test "test/*.test.js"`、只读 `global.navigator`），保证发版前置的 `npm test` 可通过。
