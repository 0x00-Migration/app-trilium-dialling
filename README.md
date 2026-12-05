# Trilium Notes (Dopame OS 移植)

基于 [TriliumNext/Trilium](https://github.com/TriliumNext/Trilium) `v0.108.0` 迁移到 Dopame OS（Bun + `bun:sqlite`）。前端直接使用上游编译产物（CKEditor 5、Fancytree 笔记树、修订历史、附件、搜索等），后端保持原版 Trilium 服务逻辑，另外在原版左侧图标栏集成了 4 个扩展功能并注册了 8 个总管 action。

## 原项目

- 仓库：https://github.com/TriliumNext/Trilium
- 版本：`v0.108.0`（commit `a485e88385`）
- 许可证：AGPL-3.0-or-later（见 [LICENSE](./LICENSE)）

## 改了什么

- **`better-sqlite3` 替换为 `bun:sqlite` 兼容层**（`trilium-dist/node_modules/better-sqlite3/index.cjs`）
  去掉 `.node` 原生插件，用 `bun:sqlite` 实现了 `Database`、`Statement`、`pragma`、`raw()`、`pluck()`、`transaction`、`VACUUM INTO` 备份和 BLOB `Buffer` 返回，避免跨平台原生编译问题。
- **后端启动入口**（`src/server.ts`）
  - 把 `TRILIUM_DATA_DIR` 指向 `$ACDE_APP_DATA/trilium-data`，`TRILIUM_RESOURCE_DIR` 指向包内 `trilium-dist/`。
  - AF_UNIX socket 连接下 `req.socket.remoteAddress` 为空，给它补了 `127.0.0.1` 防止 `express-rate-limit` 抛错。
  - 处理登录态与 Cookie：给 `trilium.sid` 补上 `Max-Age=86400` 防止跨页导航掉线，把 `/set-password`、`/login`、`/logout` 的 `302` 表单响应改成带 `Set-Cookie` 的 `200 JSON`，未勾选 Remember me 的会话在下次冷启动时清掉，关掉重开后需要重新输入密码。
  - 新增 `/api/dopame/*` 接口用于统计、Markdown 导出、自定义模板存取、笔记信息和全文检索。
- **前端加载与样式优化**（`index.html`、`public/trilium-bundle.css`、`public/assets/v0.108.0/*`、`public/dopame-bridge.js`、`public/dopame-bridge.css`）
  - `index.html` 直接加载上游构建产物，补了 `history.pushState/replaceState` 的 `DataCloneError` 兜底和 `/bootstrap` 冷启动重试。
  - 将桌面端核心 CSS 静态合并为 `public/trilium-bundle.css`（展平 `@media`/`@supports`、移除 `:has()` / `container-type` / `backdrop-filter` / 动画、构建期展开 831 个静态 `:root` 自定义属性并按类名出现频次重排复合选择器），`index.html` 短路 128 个已合并的空 CSS stub 请求；`src/server.ts` 按当前库内使用到的图标裁剪 `/api/icon-packs.css`（打开图标选择器时按需加载全量 `?all=1`）；`dopame-bridge.js` 在工作区就绪后把当前激活样式表合并为单表并在运行期内联静态主题变量、按需无上限增量激活未见组件样式（切换深浅主题时自动重建），同时对隐藏态 `force-graph` 的 `requestAnimationFrame` 做降频门控，避免空闲 CPU 空转。
  - 同一脚本内顺便做了 `/logout` CSRF 头补发、核心控件的 `aria-label` 补全和 `acde:actions` 注册。

## 服务

- 随包带的：单进程 Bun 后端（`src/server.ts` 拉起 `trilium-dist/main.mjs`），进程内通过 `bun:sqlite` 读写 SQLite，监听 8080 端口（由运行环境映射到 `$ACDE_APP_SOCKETS/8080.sock`）。
- 现场安装的：无。

## 安装与运行

```sh
bun install
acdev check --platform linux
acdev build
acdev dev
```

## 核心功能怎么验

1. **初始化与密码登录**
   首次启动在向导里选 `I'm a new user, and I want to create a new Trilium document for my notes`，点 Next，设置密码后登录进入主界面。未勾选 Remember me 时关闭应用重开，会回到登录页，输入原密码可以继续进入且数据还在。
2. **新建笔记与拖动调层级**
   在左侧笔记树里新建笔记和子笔记，输入标题；直接把子笔记拖到另一个父节点上松手，层级立即变化，重启后保持。
3. **富文本、图片与代码块**
   在编辑区输入正文和格式，通过工具栏插入本地图片或粘贴图片，再插入一段代码块，确认展示正常且重启后不丢失。
4. **全文搜索**
   在笔记正文里写一个标题中不存在的词，用左上角搜索框搜这个词，结果列表能命中对应笔记并跳转。
5. **修订历史与恢复**
   编辑并保存修订后改写正文，从笔记菜单打开 `Note Revisions`，选中旧版本点 Restore，内容恢复为旧版。

## 新功能

以下 4 个功能直接集成在原版最左侧垂直图标栏（`#launcher-container`，日历图标下方分隔线处），弹窗样式自动跟随当前 Trilium 主题：

1. **笔记库统计**（柱状图图标，`#dopame-btn-analytics`）
   展示总笔记数、估算字数、修订数、附件数、常用标签、最近修改列表和空白笔记，点列表项可直接跳过去。
2. **笔记模板**（布局图标，`#dopame-btn-templates`）
   带 5 个常用模板（会议纪要、康奈尔笔记、项目周报、ADR、每日复盘），替换 `{{date}}` / `{{title}}` 后在当前节点下新建笔记；下方可增删自定义模板，保存在 `$ACDE_APP_DATA/dopame-templates.json`，重启后保留。
3. **快速收件箱**（收件箱图标 `#dopame-btn-capture` 或按 `Ctrl+Shift+K`）
   弹出小输入框，直接把内容带时间戳追加到 `Quick Capture Inbox`（不存在时自动建），不需要切走当前笔记。
4. **笔记信息与 Markdown 导出**（下载图标，`#dopame-btn-export`）
   查看当前笔记的字数、阅读时间、标签、修订数和反向链接，预览带 YAML Frontmatter 的 Markdown，支持复制或下载当前分支 / 整库 `.md`。

## 总管

- **界面操作**：`dopame-bridge.js` 给标题、搜索框、笔记树、编辑区、新建/修订按钮和工具条补了 `aria-label`，配合 `acdev inspect` / `acdev query` 可直接定位。
- **动作接口**：在 `acde.config.jsonc` 声明并注册了 8 个 action：
  - `get_status`（只读）：返回初始化状态、登录态、笔记总数和当前笔记 ID
  - `search_notes`（只读）：标题和正文全文搜索，`{ query, limit? }`
  - `get_note`（只读）：读取单篇笔记正文、标签、子笔记、反链和修订数，`{ noteId }`
  - `create_note`：创建笔记，支持模板和标签，`{ title, content?, parentNoteId?, type?, templateId?, tags? }`
  - `update_note`：更新标题或正文（支持 `append: true`），`{ noteId, title?, content?, append? }`
  - `get_vault_analytics`（只读）：返回全库统计数据
  - `export_markdown`（只读）：导出分支或整库 Markdown，`{ noteId?, includeChildren? }`
  - `quick_capture`：向 `Quick Capture Inbox` 追加条目，`{ text, tag? }`

调用示例：

```sh
acdev action trilium get_status '{}'
acdev action trilium create_note '{"title":"周会记录","templateId":"meeting","tags":["work"]}'
acdev action trilium search_notes '{"query":"周会"}'
acdev action trilium get_vault_analytics '{}'
```

## 说明

- 前端翻译文件只保留了英文和简体/繁体中文，其余语言包未打进仓库以减小体积。
- 界面本身未做重写，保持上游 `v0.108.0` 桌面版交互。

## AI 工具

开发过程中用 Gemini 查过部分 Trilium 内部接口和 `libacde` 兼容问题。
