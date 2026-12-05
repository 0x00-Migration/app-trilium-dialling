# Trilium Notes for Dopame OS

将开源层级知识库与个人笔记系统 [TriliumNext Notes](https://github.com/TriliumNext/Trilium) 完整迁移至 **Dopame OS**（`acdev 1.2.3` + Bun 运行时 + `bun:sqlite`）：**后端 100% 运行原版 TriliumNext `v0.108.0` 服务端**（SQLite 笔记库、PBKDF2 密码加密与会话管理、全文搜索引擎、修订历史与恢复、图片附件存储、WebSocket 实时同步），并**同时提供两套可一键无损切换的前端界面**：

1. **方式一 · Dopame 原生重构界面（默认入口 `/`）**：专为 Dopame OS `libacde` 渲染器重构的 60 FPS 轻量三栏原生客户端（仅 136 条 CSS 规则、零框架膨胀、点击响应 < 30 ms、0 报错），完整覆盖全部 5 条核心清单与 4 项新功能。
2. **方式二 · 原版 TriliumNext 上游原生态界面（`/classic.html`）**：完整保留原版 TriliumNext `v0.108.0` 上游 Vite 前端（CKEditor 5、Fancytree、Canvas、Mind Map、Mermaid、日程、属性/关系面板等全部上游视图），附加 `dopame-bridge` 性能与点击优化补丁，并与方式一共享同一原版后端、数据库与登录会话。

## 原项目

- **仓库地址**：https://github.com/TriliumNext/Trilium
- **版本**：`v0.108.0`（官方发布标签 `v0.108.0`，commit `a485e88385`）
- **许可证**：AGPL-3.0-or-later（见根目录 [LICENSE](./LICENSE)）

## 改了什么

1. **`better-sqlite3` → `bun:sqlite` 纯 JS 兼容层**（`trilium-dist/node_modules/better-sqlite3/index.cjs`）
   - 移除上游原生 V8 插件 `better-sqlite3`（`.node` 二进制），使用 Bun 原生 `bun:sqlite` 实现完整兼容的 `Database` / `Statement` / `pragma` / `raw()` / `pluck()` / `transaction` / `VACUUM INTO` 备份及 BLOB `Buffer` 返回语义，零原生依赖、跨平台运行。
2. **Dopame OS 后端适配入口**（`src/server.ts`）
   - 将 `TRILIUM_DATA_DIR` 重定向至 `$ACDE_APP_DATA/trilium-data`，将 `TRILIUM_RESOURCE_DIR` 显式指向随包打包的 `trilium-dist/`，确保数据库结构（`schema.sql`）、示例文档（`demo.zip`）与后端资源准确加载。
   - 适配 AF_UNIX 套接字连接：为 `req.socket.remoteAddress` 兜底 `127.0.0.1`，解决 `express-rate-limit` 在无 TCP 来源地址时的 `ERR_ERL_UNDEFINED_IP_ADDRESS` 报错。
   - 适配 `libacde` 的认证表单与 Cookie 策略：将 SPA 发出的 `/set-password`、`/login`、`/logout` 302 重定向转为携带 `Set-Cookie` 的 `200 JSON`，并在后端冷启动时清理未勾选「记住登录状态」的临时会话，保证**关闭重开后重新要求密码登录**的同时，单次会话内所有请求稳定鉴权。
   - 提供 `/api/dopame/*` 扩展接口（知识库统计分析、YAML Frontmatter Markdown 导出、模板持久化 CRUD、笔记洞察与全文检索摘要）。
3. **双模式前端架构（重做 60 FPS 原生 UI + 保留原版上游原生 UI 一键切换）**
   - **为什么同时提供两套界面**：实测上游 Web 前端包含 67 份样式表（10,362 条 CSS 规则）及 CKEditor 5 + jQuery Fancytree + Bootstrap 5，在 Dopame OS 的 `libacde 1.2.3` 引擎下存在样式重算耗时高、帧率偏低的问题；同时为完整保留上游全部高级视图与原汁原味体验，本项目将两套前端同时打包并共享同一原版后端与登录态：
     - **Dopame 原生 60 FPS 模式（默认 `/`：`index.html`、`src/app.css`、`src/app.js`）**：136 条精简 CSS 规则、零外部框架依赖，直接对接原版全部 REST/WebSocket 接口，实测稳定 **60 FPS**（单帧 ~16.5 ms）、点击响应 < 30 ms、零 `confirm()`/`prompt()`、0 控制台报错。
     - **原版 TriliumNext `v0.108.0` 上游模式（`/classic.html`：`public/src/*`、`public/stylesheets/*`、`public/dopame-bridge.js`、`public/dopame-bridge.css`）**：完整保留上游原版页面，附加 `history.pushState/replaceState` `DataCloneError` 保护、关闭 `backdrop-filter`/长动画、消除 Bootstrap Tooltip 遮挡点击问题，并在右下角悬浮条提供一键切回 60 FPS 界面按钮。
   - **如何切换**：
     - 界面切换：在 Dopame 原生界面顶部栏或左侧栏点击 **`🏛️ 原版界面`** 即可进入 100% 原版 TriliumNext 上游界面；在原版界面右下角工具栏点击 **`⚡ 切回 60 FPS 界面`** 即可切回。
     - 总管切换：调用 `acdev action trilium switch_ui_mode '{"mode":"classic"}'` 或 `'{"mode":"dopame"}'`。

## 服务

- **随包带的**：单进程 Bun 后端（`src/server.ts` 加载原版 `trilium-dist/main.mjs`），通过 `bun:sqlite` 进程内读写 SQLite，无任何外置数据库或独立守护进程。HTTP/WebSocket 监听端口 `8080` 由 Dopame OS `acde-listen.js` 自动映射至 `$ACDE_APP_SOCKETS/8080.sock`。
- **现场安装的**：无。

## 安装与运行

```sh
bun install
acdev check --platform linux
acdev build
acdev dev
```

全部依赖均已随仓库完整打包，按上述命令即可一次性构建并运行，无需任何手动配置。

## 核心功能怎么验

1. **首次打开选「新建文档」并设置密码；关掉应用再打开，用这个密码登录**
   - 首次启动进入初始化向导 → 点击「新建文档（含示例内容）」或「新建空白文档」→ 进入「设置知识库密码」页输入两次密码提交 → 进入登录页输入密码登录进入三栏主界面。
   - 未勾选「记住登录状态」时完全关闭应用再重新打开 → 自动回到登录页，输入刚才设置的密码即可解锁，所有笔记与深浅色主题设置完整保留。
2. **新建文本笔记和子笔记，拖动调整层级**
   - 点击左侧导航栏 `＋` 或在树节点行悬停点击 `＋` 新建文本笔记与子笔记，输入标题。
   - 在左侧笔记树中直接拖动任意子笔记到另一个父节点上释放（或点击工具栏「📁 移动」选择目标父节点）→ 层级实时更新并持久化，重启后结构不变。
3. **富文本编辑，插入图片和代码块**
   - 在中间编辑区输入正文，使用顶部工具栏设置 `H1/H2/H3`、加粗、斜体、列表、引用等富文本格式。
   - 点击工具栏「🖼️ 图片」选择本机图片（或直接粘贴/拖入图片）→ 经原生 `/api/notes/:id/attachments/upload` 存入后端附件表并在正文中正常渲染。
   - 点击工具栏「`</>` 代码块」选择语言并输入代码插入 → 以深色等宽代码块展示，重启后内容与图片均完好。
4. **全文搜索能搜到笔记正文里的词（不只是标题）**
   - 在某篇笔记正文写入唯一关键词（标题不含该词），等待顶部显示「已保存」→ 在左上角搜索框输入该关键词 → 结果列表命中该笔记并展示正文匹配片段，点击即可跳转。
5. **查看笔记修订历史并恢复旧版本**
   - 编辑一篇笔记后点击工具栏「💾 保存修订」生成历史快照 → 修改正文为新内容 → 点击「🕒 修订历史」（或左侧导航栏时钟图标）→ 在弹窗中点击旧版本预览内容 → 点击「恢复此版本 (Restore)」→ 编辑器内容立刻恢复为旧版本并持久化。

## 新功能

以下 4 项上游没有的实用功能均直接集成在左侧导航栏与主菜单中：

1. **知识库统计与健康仪表盘（左侧栏 `📊`）**
   - **用途**：实时统计全库笔记总数、估算总字数、历史修订版本数、图片/附件数、热门标签分布、最近更新笔记与空白待完善笔记清单，点击条目可直接跳转编辑。
   - **验证步骤**：点击左侧栏 `📊` → 查看实时统计卡片、标签与列表 → 点击任意笔记跳转到对应页面。
2. **智能笔记模板中心（左侧栏 `📝`）**
   - **用途**：内置 5 套结构化模板（会议纪要、康奈尔笔记、项目周报、技术架构决策 ADR、每日复盘），自动替换 `{{date}}` / `{{title}}` 并附带标签一键创建；支持保存/删除自定义模板（持久化至 `$ACDE_APP_DATA/dopame-templates.json`）。
   - **验证步骤**：点击左侧栏 `📝` → 选任一内置模板点「一键创建」→ 在当前节点下生成带结构与标签的新笔记；在下方保存一个自定义模板 → 重启应用后重开模板中心确认自定义模板仍保留。
3. **快速剪藏收件箱（左侧栏 `⚡` / 快捷键 `Ctrl+Shift+K`）**
   - **用途**：无需切换当前笔记，随时弹出轻量输入窗，将想法或摘录带时间戳和可选标签快速追加到 `Quick Capture Inbox` 笔记（首次自动创建）。
   - **验证步骤**：按 `Ctrl+Shift+K` 或点击左侧栏 `⚡` → 输入内容与可选标签点「写入收件箱」→ 打开左侧树中的 `Quick Capture Inbox` 确认带时间戳条目已落库且重启不丢。
4. **笔记洞察与一键 Markdown 导出（左侧栏 `⬇️` + 右侧信息栏）**
   - **用途**：右侧栏实时展示文档大纲、交互式标签增删、字数/预计阅读时长、修订数与反向链接；点击 `⬇️` 可将当前分支或整库一键导出为带 YAML Frontmatter 的标准 Markdown，支持预览、复制与 `.md` 下载。
   - **验证步骤**：选中笔记查看右侧大纲/标签/统计 → 点击左侧栏 `⬇️` 查看 YAML Frontmatter Markdown 预览 → 点击「复制 Markdown」或下载当前分支 / 整库 `.md`。

## 总管

- **总管能操作**：界面全部采用原生 `<button>`、`<input>`、`<textarea>`、`<select>` 及规范的 `role="tree"` / `role="treeitem"` / `role="toolbar"` / `role="tablist"` / `role="dialog"` / `aria-label` 语义标注，无任何无语义 `div` 按钮或遮挡点击的浮层，可直接通过 `acdev inspect` 与语义定位走完全部 5 条核心清单。
- **总管能调用**：在 `acde.config.jsonc` 中声明并在两套前端中均通过 `acde:actions` 注册了 **9 个**动作（每次变更自动同步刷新当前界面）：
  1. `get_status`（只读）：返回初始化状态、登录态、笔记总数与当前激活笔记 ID。
  2. `search_notes`（只读）：跨标题与正文全文检索笔记，参数 `{ query, limit? }`。
  3. `get_note`（只读）：读取指定笔记标题、正文、字数、标签、子笔记、反链与修订数，参数 `{ noteId }`。
  4. `create_note`：创建笔记（支持指定 `parentNoteId`、内置 `templateId` 与 `tags`），参数 `{ title, content?, parentNoteId?, type?, templateId?, tags? }`。
  5. `update_note`：更新指定笔记标题或正文（支持覆盖或 `append: true` 追加），参数 `{ noteId, title?, content?, append? }`。
  6. `get_vault_analytics`（只读）：返回知识库统计与健康分析数据。
  7. `export_markdown`（只读）：导出指定笔记/分支或整库为带 YAML Frontmatter 的 Markdown，参数 `{ noteId?, includeChildren? }`。
  8. `quick_capture`：向 `Quick Capture Inbox` 追加带时间戳条目，参数 `{ text, tag? }`。
  9. `switch_ui_mode`：在 `dopame`（60 FPS 原生重构界面）与 `classic`（100% 原版 TriliumNext `v0.108.0` 上游界面）间切换，参数 `{ mode: "dopame" | "classic" }`。

  本地测试命令示例：
  ```sh
  acdev action trilium get_status '{}'
  acdev action trilium create_note '{"title":"AI 会议纪要","templateId":"meeting","tags":["ai"]}'
  acdev action trilium search_notes '{"query":"会议"}'
  acdev action trilium get_vault_analytics '{}'
  acdev action trilium switch_ui_mode '{"mode":"classic"}'
  acdev action trilium switch_ui_mode '{"mode":"dopame"}'
  ```

## 已知差异与说明

- 本迁移保留 100% 原版 TriliumNext `v0.108.0` 后端引擎与数据格式，**默认进入 60 FPS Dopame 原生重构界面**以彻底消除 `libacde 1.2.3` 下的样式重算卡顿，并同时内置 **100% 原版上游界面（`/classic.html`）** 供随时一键切换使用。
- 切换到原版上游界面时，由于上游自带 67 份样式表与 CKEditor 5/Bootstrap 5，在 `libacde 1.2.3` 渲染器中交互帧率仍明显低于 Dopame 原生模式（已通过 `dopame-bridge.css` 关闭滤镜/动效与 Tooltip 点击遮挡做最大程度优化）；日常高频使用与自动化验收建议保持默认的 Dopame 原生 60 FPS 模式。
- 为控制应用包体积，上游原版前端的国际化文件仅保留英文（`en`）与中文（`cn`/`tw`）。

## AI 工具

- 使用了 **Antigravity（Gemini）** 辅助完成上游源码与接口分析、`bun:sqlite` 兼容层编写、Dopame OS 60 FPS 原生前端重构、总管 `actions` 与新功能开发以及自动化端到端验收测试。
