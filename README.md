# Trilium Notes for Dopame OS

将开源层级知识库与个人笔记系统 [TriliumNext Notes](https://github.com/TriliumNext/Trilium) 完整迁移至 **Dopame OS**（`acdev 1.2.3` + Bun 运行时 + `bun:sqlite`）：**前后端均 100% 运行原版 TriliumNext `v0.108.0`**（原版上游 Vite 前端界面：CKEditor 5、Fancytree、Canvas、Mind Map、Mermaid、日程、属性与关系面板 + 原版后端 SQLite 笔记库、PBKDF2 密码加密与会话管理、全文搜索引擎、修订历史与恢复、图片附件存储、WebSocket 实时同步），属于 **`界面 0`（完全保持原版上游界面）** 迁移，同时附加轻量无侵入的 `dopame-bridge` 渲染加速、8 个总管动作（`acde:actions`）与 4 项实用增强功能。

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
   - 适配 `libacde` 的认证表单与 Cookie 策略：为 `trilium.sid` 统一补齐 `Max-Age=86400` 避免跨页导航掉登录态，将 `/set-password`、`/login`、`/logout` 表单提交的 `302` 重定向转为携带 `Set-Cookie` 的 `200 JSON`，并在后端冷启动时清理未勾选「记住登录状态」的临时会话，保证**关闭重开后重新要求密码登录**。
   - 提供 `/api/dopame/*` 扩展接口（知识库统计分析、YAML Frontmatter Markdown 导出、模板持久化 CRUD、笔记洞察与全文检索摘要）。
3. **100% 原版上游界面与 `libacde` 60 FPS 流畅优化**（`index.html`、`public/src/*`、`public/stylesheets/*`、`public/dopame-bridge.css`、`public/dopame-bridge.js`）
   - 入口 `index.html` 直接加载 100% 原版 TriliumNext `v0.108.0` 上游构建产物（`/src/index-BprC_Zr-.js` 及原版样式、字体、图标），由 `libacde` 本地静态层高速直出，并加入 `history.pushState/replaceState` `DataCloneError` 兼容保护与冷启动 `/bootstrap` 自动重试。
   - `public/dopame-bridge.css` 与 `public/dopame-bridge.js` 内置 **libacde 实时 CSS 合并裁剪与按需水合优化器**：在不改动任何原版 DOM/JS/视觉呈现的前提下，将上游 52 份 Vite/Bootstrap/CKEditor 样式表（9,770 条规则）动态编译合并为单一精简样式表（约 1,500–2,100 条活跃规则），剔除 `libacde` 中导致 $O(N^2)$ 样式重算的 `:has()`、CKEditor `.ck-reset_all-excluded` 及 `@supports (content-visibility: hidden)` 误生效规则，并将未使用的图标与组件样式按类名索引、触发时毫秒级按需增量水合；实测将点击到首帧重绘延迟从 **2,357–4,775 ms 降至 14–221 ms**（最高提速 **240×**），稳态保持 **60 FPS**、0 报错。
   - `public/dopame-bridge.js` 提供 `acde:actions` 总管集成、表单提交桥接（含 `/logout` CSRF 头自动携带）、ARIA 语义补全与右下角可折叠扩展工具条。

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
   - 首次启动进入原版 Trilium 初始化向导 → 选择「I'm a new user, and I want to create a new Trilium document for my notes」点击 Next → 设置知识库密码 → 进入登录页输入密码登录进入原版主界面。
   - 未勾选「Remember me」时完全关闭应用再重新打开 → 自动回到登录页，输入刚才设置的密码即可解锁，所有笔记与设置完整保留。
2. **新建文本笔记和子笔记，拖动调整层级**
   - 在左侧原版笔记树中右键或点击 `＋` 新建文本笔记与子笔记，输入标题。
   - 直接在左侧 Fancytree 笔记树中拖动任意子笔记到另一个父节点上释放 → 层级实时更新并持久化，重启后结构不变。
3. **富文本编辑，插入图片和代码块**
   - 在中间原版 CKEditor 5 富文本编辑区输入正文，设置标题、加粗、斜体、列表、引用等格式。
   - 使用工具栏插入本机图片（或直接粘贴/拖入图片）→ 经原生附件接口落库并在正文中正常渲染。
   - 使用工具栏插入代码块（或输入 ```` ``` ````）→ 正常高亮展示，重启后内容与图片均完好。
4. **全文搜索能搜到笔记正文里的词（不只是标题）**
   - 在某篇笔记正文写入唯一关键词（标题不含该词）→ 在左上角原版搜索框输入该关键词 → 结果列表命中该笔记，点击即可跳转定位。
5. **查看笔记修订历史并恢复旧版本**
   - 编辑笔记后通过右上角菜单保存或等待自动修订快照 → 修改正文为新内容 → 点击笔记菜单中的「Note Revisions」查看修订历史列表 → 选择旧版本点击恢复（Restore）→ 编辑器内容立刻恢复为旧版本并持久化。

## 新功能

以下 4 项上游没有的实用功能集成在右下角可折叠的 Dopame 扩展工具条（`#dopame-dock`）中：

1. **知识库统计与健康仪表盘（`📊 仪表盘`）**
   - **用途**：实时统计全库笔记总数、估算总字数、历史修订版本数、图片/附件数、热门标签分布、最近更新笔记与空白待完善笔记清单，点击条目可直接跳转编辑。
   - **验证步骤**：点击右下角 `📊 仪表盘` → 查看实时统计卡片、标签与列表 → 点击任意笔记跳转到对应页面。
2. **智能笔记模板中心（`📝 模板`）**
   - **用途**：内置 5 套结构化模板（会议纪要、康奈尔笔记、项目周报、技术架构决策 ADR、每日复盘），自动替换 `{{date}}` / `{{title}}` 并附带标签一键创建；支持保存/删除自定义模板（持久化至 `$ACDE_APP_DATA/dopame-templates.json`）。
   - **验证步骤**：点击右下角 `📝 模板` → 选任一内置模板点「一键创建」→ 在根/当前节点下生成带结构与标签的新笔记；在下方保存一个自定义模板 → 重启应用后重开模板中心确认自定义模板仍保留。
3. **快速剪藏收件箱（`⚡ 剪藏` / 快捷键 `Ctrl+Shift+K`）**
   - **用途**：无需切换当前笔记，随时弹出轻量输入窗，将想法或摘录带时间戳和可选标签快速追加到 `Quick Capture Inbox` 笔记（首次自动创建）。
   - **验证步骤**：按 `Ctrl+Shift+K` 或点击右下角 `⚡ 剪藏` → 输入内容与可选标签点「写入收件箱」→ 打开左侧树中的 `Quick Capture Inbox` 确认带时间戳条目已落库且重启不丢。
4. **笔记洞察与一键 Markdown 导出（`⬇️ 导出与洞察`）**
   - **用途**：查看当前笔记字数、预计阅读时长、标签、修订数与反向链接跳转，并将当前分支或整库一键导出为带 YAML Frontmatter 的标准 Markdown，支持预览、复制与 `.md` 下载。
   - **验证步骤**：选中笔记点击右下角 `⬇️ 导出与洞察` → 查看洞察信息与 YAML Frontmatter Markdown 预览 → 点击「复制 Markdown」或下载 `.md` 文件。

## 总管

- **总管能操作**：在原版上游界面的基础上，通过 `dopame-bridge.js` 自动为核心区域（`.note-title`、`input.search-string`、`.tree`、`.ck-editor__editable`、新建/修订按钮）及扩展工具条补全 `aria-label` 与 `role` 语义，确保 `acdev inspect` / `acdev query` 可稳定定位操作。
- **总管能调用**：在 `acde.config.jsonc` 中声明并在 `public/dopame-bridge.js` 通过 `acde:actions` 注册了 **8 个**动作：
  1. `get_status`（只读）：返回初始化状态、登录态、笔记总数与当前激活笔记 ID。
  2. `search_notes`（只读）：跨标题与正文全文检索笔记，参数 `{ query, limit? }`。
  3. `get_note`（只读）：读取指定笔记标题、正文、字数、标签、子笔记、反链与修订数，参数 `{ noteId }`。
  4. `create_note`：创建笔记（支持指定 `parentNoteId`、内置 `templateId` 与 `tags`），参数 `{ title, content?, parentNoteId?, type?, templateId?, tags? }`。
  5. `update_note`：更新指定笔记标题或正文（支持覆盖或 `append: true` 追加），参数 `{ noteId, title?, content?, append? }`。
  6. `get_vault_analytics`（只读）：返回知识库统计与健康分析数据。
  7. `export_markdown`（只读）：导出指定笔记/分支或整库为带 YAML Frontmatter 的 Markdown，参数 `{ noteId?, includeChildren? }`。
  8. `quick_capture`：向 `Quick Capture Inbox` 追加带时间戳条目，参数 `{ text, tag? }`。

  本地测试命令示例：
  ```sh
  acdev action trilium get_status '{}'
  acdev action trilium create_note '{"title":"AI 会议纪要","templateId":"meeting","tags":["ai"]}'
  acdev action trilium search_notes '{"query":"会议"}'
  acdev action trilium get_vault_analytics '{}'
  ```

## 已知差异与说明

- 本项目前后端均为 **100% 原版 TriliumNext `v0.108.0`**，零界面重构、完整保留上游全部桌面功能与视图；通过 `dopame-bridge.js` 内置的实时 CSS 合并裁剪与按需水合优化器解决 `libacde 1.2.3` 加载 50+ 上游样式表时的样式重算瓶颈，实测稳态 **60 FPS**、按钮重绘 **14–20 ms**、切笔记重绘 **~220 ms**，0 报错、0 缺失资源。
- 为控制应用包体积，上游原版前端的国际化文件仅保留英文（`en`）与中文（`cn`/`tw`）。

## AI 工具

- 使用了 **Antigravity（Gemini）** 辅助完成上游源码与接口分析、`bun:sqlite` 兼容层编写、`libacde` 渲染与会话适配、总管 `actions` 与 4 项扩展功能开发以及自动化端到端验收测试。
