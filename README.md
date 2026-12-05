# Trilium Notes for Dopame OS

将开源层级知识库与个人笔记系统 [TriliumNext Notes](https://github.com/TriliumNext/Trilium) 完整迁移并独立打包至 **Dopame OS**（基于 `acdev 1.2.3` + Bun 运行时 + `bun:sqlite`），无需外部数据库或额外依赖，开箱即用。

## 原项目

- **仓库地址**：https://github.com/TriliumNext/Trilium
- **版本**：`v0.108.0`（官方发布标签 `v0.108.0`，commit `a485e88385`）
- **许可证**：AGPL-3.0-or-later（见根目录 [LICENSE](./LICENSE)）

## 改了什么

1. **`better-sqlite3` → `bun:sqlite` 纯 JS 兼容层**（`trilium-dist/node_modules/better-sqlite3/index.cjs`）
   - 移除上游 Linux 原生 V8 插件 `better-sqlite3`（`.node` 二进制），使用 Bun 内置 `bun:sqlite` 实现完整兼容的 `Database` / `Statement` / `pragma` / `raw()` / `pluck()` / `transaction` / `VACUUM INTO` 备份及 BLOB `Buffer` 返回语义，零原生插件依赖，跨平台稳定运行。
2. **Dopame OS 后端适配入口**（`src/server.ts`）
   - 将 `TRILIUM_DATA_DIR` 重定向至 `$ACDE_APP_DATA/trilium-data`，所有笔记数据库、附件、日志与自定义模板均持久化在应用数据目录中。
   - 将 `TRILIUM_RESOURCE_DIR` 显式指向随包打包的 `trilium-dist/`，确保数据库初始化模板（`schema.sql`、`demo.zip`）、样式、翻译与帮助资源正确加载。
   - 适配 Dopame OS 的 AF_UNIX 套接字连接：为 `req.socket.remoteAddress` 兜底 `127.0.0.1`，解决 `express-rate-limit` 在无 TCP 来源地址时的 `ERR_ERL_UNDEFINED_IP_ADDRESS` 异常。
   - 适配 `libacde` 渲染器的表单提交与会话 Cookie 行为：为 `/login` 与 `/set-password` 提供无缝桥接，确保首次设置密码、登录及重启后再次登录均稳定生效。
   - 提供 `/api/dopame/*` 增强 API（知识库统计、Markdown 导出、模板持久化、笔记洞察与全文检索）。
3. **前端静态模块分离打包**（`public/` 与 `trilium-dist/`）
   - 将 Trilium 客户端构建生成的 Vite ES 模块置于应用 `public/` 目录，满足 `libacde` “ES 模块仅从应用本地文件加载”的安全策略；同时保留后端运行所需的 `assets/`、`chunks/`、`pdfjs-viewer/`、`share-theme/` 与样式/字体资源，使 `backend/` 体积控制在 100 MB 以内（无构建警告）。
4. **前端增强桥接层**（`public/dopame-bridge.js`、`public/dopame-bridge.css`）
   - 通过 `acde:actions` 注册 8 个可供 Dopame OS 总管 AI 直接调用的动作。
   - 为核心界面元素与增强工具栏补充 ARIA 语义标签（`role` / `aria-label`）。
   - 提供 4 项上游没有的实用增强功能，集成于右下角可折叠悬浮工具栏。

## 服务

- **随包带的**：无外部数据库或独立服务进程；后端为单进程 Bun 服务（`src/server.ts` 加载 `trilium-dist/main.mjs`），SQLite 通过 `bun:sqlite` 进程内直接访问。HTTP/WebSocket 监听端口 `8080` 由 Dopame OS `acde-listen.js` 自动映射为 `$ACDE_APP_SOCKETS/8080.sock`。
- **现场安装的**：无。

## 安装与运行

```sh
bun install
acdev check --platform linux
acdev build
acdev dev
```

所有依赖均随仓库完整打包，严格按上述命令即可一次性构建运行，无需任何额外配置或手动安装。

## 核心功能怎么验

1. **首次新建文档并设置密码；关掉应用再打开，用密码登录**
   - 首次启动 → 选择语言点击 `Continue` → 选择 `New knowledge base` → 选择 `With demo content`（或 `Empty`）→ 在 `Set password` 页面输入两次密码提交 → 跳转登录页输入密码登录进入主界面。
   - 退出登录或完全关闭应用后重新打开 → 使用刚才设置的密码登录，所有笔记与设置完整保留。
2. **新建文本笔记和子笔记，拖动调整层级**
   - 在左侧笔记树点击新建笔记 / 右键新建子笔记，输入标题；在树中拖动子笔记到另一个父节点下 → 节点层级实时更新，重启后层级结构保持不变。
3. **富文本编辑，插入图片和代码块**
   - 打开文本笔记 → 在 CKEditor 编辑器中输入加粗/标题等富文本格式、插入代码块（Code block）并插入/上传图片 → 内容与图片正常渲染显示，重开应用后完好无损。
4. **全文搜索能搜到笔记正文里的词（不只是标题）**
   - 在某篇笔记正文写入一个唯一关键词（标题不含该词）→ 在左上角 `Quick search` 输入该关键词 → 搜索结果准确命中该笔记。
5. **查看笔记修订历史并恢复旧版本**
   - 编辑一篇笔记并保存修订版本（或点击工具栏修订历史图标 `Note revisions`）→ 修改正文为新内容 → 打开修订历史列表选择旧版本并点击恢复（Restore）→ 笔记正文恢复为旧版本内容。

## 新功能

所有新功能均位于主界面右下角可折叠悬浮工具栏（`📊 仪表盘`、`📝 模板`、`⚡ 剪藏`、`⬇️ 导出与洞察`），不遮挡原版界面与底部状态栏：

1. **知识库统计与健康仪表盘（📊 仪表盘）**
   - **用途**：实时统计全库笔记总数、估算总字数、历史修订版本数、图片/附件数、热门标签分布、最近更新笔记列表以及空白待完善笔记清单，并支持一键点击跳转。
   - **验证步骤**：登录后点击右下角 `📊 仪表盘` → 弹窗展示实时统计卡片、标签与笔记列表 → 点击任意笔记条目可直接跳转打开该笔记。
2. **智能笔记模板中心（📝 模板）**
   - **用途**：内置 5 套常用结构化模板（会议纪要、康奈尔笔记、项目周报、技术架构决策 ADR、每日复盘），支持 `{{date}}` / `{{title}}` 变量自动填充与一键创建；同时支持保存/删除自定义模板（持久化至 `$ACDE_APP_DATA/dopame-templates.json`）。
   - **验证步骤**：点击 `📝 模板` → 选择任意内置模板点击「一键创建」→ 在当前节点下生成带结构与标签的新笔记；在下方填写自定义模板并点击「保存为自定义模板」→ 完全关闭并重开应用后打开模板中心，自定义模板依然存在。
3. **快速剪藏收件箱（⚡ 剪藏 / 快捷键 `Ctrl+Shift+K`）**
   - **用途**：无需离开当前正在编辑的笔记，随时弹出轻量输入框，将灵感/摘录带时间戳和可选标签快速追加到 `Quick Capture Inbox` 笔记（首次使用自动创建）。
   - **验证步骤**：点击 `⚡ 剪藏`（或按 `Ctrl+Shift+K`）→ 输入内容与可选标签点击「写入收件箱」→ 在左侧笔记树查看 `Quick Capture Inbox`，确认带时间戳的新条目已写入且重启后保留。
4. **笔记洞察与一键 Markdown 导出（⬇️ 导出与洞察）**
   - **用途**：实时展示当前笔记字数、预计阅读时长、修订数、子笔记数、标签与反向链接（Backlinks），并支持将当前分支或整个知识库一键转换为带 YAML Frontmatter 的标准 Markdown，支持预览、复制与 `.md` 文件下载。
   - **验证步骤**：选中任意笔记后点击 `⬇️ 导出与洞察` → 查看统计卡片与 Markdown 预览（含 `---` YAML Frontmatter）→ 点击「复制 Markdown」或「下载当前分支 .md / 下载整库 .md」。

## 总管

- **总管能操作**：为笔记标题（`Note Title`）、搜索框（`Search Notes Input`）、笔记树（`Note Tree`）、富文本编辑器（`Rich Text Note Editor`）、新建笔记按钮、修订历史按钮，以及 Dopame 增强工具栏与全部弹窗表单控件添加了清晰的 `role` 与 `aria-label` 语义属性，可直接通过 `acdev inspect` 与语义选择器定位操作。
- **总管能调用**：在 `acde.config.jsonc` 的 `actions` 字段中声明并在 `public/dopame-bridge.js` 中通过 `acde:actions` 实现了 **8 个**动作（覆盖核心笔记操作与全部新功能）：
  1. `get_status`（只读）：获取数据库初始化状态、登录态、笔记总数与当前激活笔记 ID。
  2. `search_notes`（只读）：跨标题与正文全文检索笔记，参数 `{ query, limit? }`。
  3. `get_note`（只读）：读取指定笔记的标题、HTML/纯文本正文、字数、标签、子笔记、反链与修订数，参数 `{ noteId }`。
  4. `create_note`：在指定父节点下创建笔记（支持指定内置模板 `templateId` 与 `tags`），参数 `{ title, content?, parentNoteId?, type?, templateId?, tags? }`。
  5. `update_note`：更新指定笔记的标题或正文（支持覆盖或 `append: true` 追加），参数 `{ noteId, title?, content?, append? }`。
  6. `get_vault_analytics`（只读）：返回完整知识库统计与健康分析 JSON。
  7. `export_markdown`（只读）：导出指定笔记/分支或整库为带 YAML Frontmatter 的 Markdown，参数 `{ noteId?, includeChildren? }`。
  8. `quick_capture`：向 `Quick Capture Inbox` 追加带时间戳的剪藏条目，参数 `{ text, tag? }`。

  本地测试命令示例：
  ```sh
  acdev action trilium get_status '{}'
  acdev action trilium create_note '{"title":"AI 会议纪要","templateId":"meeting","tags":["ai"]}'
  acdev action trilium search_notes '{"query":"会议"}'
  acdev action trilium get_vault_analytics '{}'
  ```

## 已知差异与说明

- 本迁移打包了完整的 TriliumNext Server `v0.108.0` 运行时与前端构建产物，后端以纯 JS/TS + `bun:sqlite` 在 Bun 下运行，无外部网络强依赖，离线可用。
- 上游可选的桌面端 Electron 专属能力（如系统托盘）与外部云 AI 提供商调用不在本机核心验收清单范围内。

## AI 工具

- 使用了 **Antigravity（Gemini）** 辅助完成上游源码分析、`bun:sqlite` 兼容层编写、Dopame OS 适配、总管 `actions` 与新功能开发以及自动化验收测试。
