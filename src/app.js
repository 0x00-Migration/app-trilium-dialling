// Trilium Notes — Dopame OS Native 60 FPS Client
// Talks 100% to the real upstream TriliumNext v0.108.0 server backend (bun:sqlite)

const state = {
    boot: null,
    csrfToken: "",
    theme: localStorage.getItem("trilium-dopame-theme") || "light",
    sidebarCollapsed: false,
    rightPaneCollapsed: false,
    menuOpen: false,

    // Tree data from GET /api/tree
    notes: {},
    branches: {},
    attributes: {},
    childrenByParent: {},
    branchByNoteId: {},

    // Active workspace state
    activeNoteId: null,
    activeNoteContent: "",
    openTabs: [],
    searchQuery: "",
    searchResults: null,
    saveStatus: "saved", // "saved" | "saving" | "dirty" | "error"
    dirtyTitle: false,
    dirtyContent: false,
    saveTimer: null,
    searchTimer: null,
    activeInsights: null,

    // Drag & drop state
    dragBranchId: null,
    dragNoteId: null,

    // WebSocket
    ws: null
};

const appEl = document.getElementById("app");
const globalImageInput = document.getElementById("global-image-input");

document.documentElement.setAttribute("data-theme", state.theme);

// ============================================================
// Utilities
// ============================================================
function escapeHtml(s) {
    return String(s ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function formatToday() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function formatNow() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    return `${formatToday()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function normalizeNoteHtmlForDisplay(html) {
    if (!html) return "";
    return String(html)
        .replace(/src="api\//g, 'src="/api/')
        .replace(/src='api\//g, "src='/api/");
}

function plainToHtmlIfNeeded(content) {
    if (!content) return "";
    if (/<[a-z][\s\S]*>/i.test(content)) return content;
    return content
        .split(/\n{2,}/)
        .map((p) => `<p>${escapeHtml(p).replace(/\n/g, "<br>")}</p>`)
        .join("");
}

function noteTypeIcon(type) {
    switch (type) {
        case "book": return "📁";
        case "code": return "💻";
        case "image": return "🖼️";
        case "file": return "📎";
        case "mermaid": return "🔀";
        case "canvas": return "🎨";
        case "search": return "🔍";
        default: return "📄";
    }
}

function showToast(msg) {
    let toast = document.getElementById("app-toast");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "app-toast";
        toast.className = "toast";
        toast.setAttribute("role", "status");
        toast.setAttribute("aria-live", "polite");
        document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.style.display = "block";
    clearTimeout(toast._t);
    toast._t = setTimeout(() => {
        toast.style.display = "none";
    }, 2400);
}

// ============================================================
// Backend API Helpers (Real Upstream Trilium Server)
// ============================================================
async function fetchBootstrap(retries = 20) {
    for (let i = 0; i < retries; i++) {
        try {
            const resp = await fetch("/bootstrap", { cache: "no-store", credentials: "include" });
            if (resp.ok) {
                const data = await resp.json();
                state.boot = data;
                if (data.csrfToken) state.csrfToken = data.csrfToken;
                return data;
            }
        } catch {
            // backend still starting up
        }
        await new Promise((r) => setTimeout(r, 300));
    }
    throw new Error("无法连接到 Trilium 后端服务");
}

async function apiJson(method, path, body = undefined, retryCsrf = true) {
    const headers = {
        "x-csrf-token": state.csrfToken || ""
    };
    if (body !== undefined) {
        headers["Content-Type"] = "application/json";
    }
    const resp = await fetch(path, {
        method,
        headers,
        credentials: "include",
        body: body !== undefined ? JSON.stringify(body) : undefined
    });
    if (resp.status === 403 && retryCsrf) {
        await fetchBootstrap(3);
        return apiJson(method, path, body, false);
    }
    const text = await resp.text();
    let parsed = text;
    try {
        parsed = text ? JSON.parse(text) : {};
    } catch {
        // plain text
    }
    if (!resp.ok) {
        const msg = typeof parsed === "object" && parsed?.message ? parsed.message : `HTTP ${resp.status}: ${String(text).slice(0, 180)}`;
        throw new Error(msg);
    }
    return parsed;
}

async function postAuthForm(path, fields, retryCsrf = true) {
    const params = new URLSearchParams();
    for (const [k, v] of Object.entries(fields)) {
        if (v !== undefined && v !== null) params.append(k, String(v));
    }
    const headers = {
        "Content-Type": "application/x-www-form-urlencoded",
        "x-dopame-fetch": "1"
    };
    if (state.csrfToken) {
        headers["x-csrf-token"] = state.csrfToken;
    }
    const resp = await fetch(path, {
        method: "POST",
        headers,
        body: params.toString(),
        credentials: "include"
    });
    if (resp.status === 403 && retryCsrf) {
        await fetchBootstrap(3).catch(() => {});
        return postAuthForm(path, fields, false);
    }
    const text = await resp.text();
    let parsed = {};
    try {
        parsed = text ? JSON.parse(text) : {};
    } catch {
        // ignore
    }
    return { ok: resp.ok, status: resp.status, data: parsed };
}

// ============================================================
// Tree Indexing
// ============================================================
function rebuildTreeIndexes(treeData) {
    state.notes = {};
    state.branches = {};
    state.attributes = {};
    state.childrenByParent = {};
    state.branchByNoteId = {};

    const rawNotes = Array.isArray(treeData.notes) ? treeData.notes : Object.values(treeData.notes || {});
    for (const n of rawNotes) {
        if (n && n.noteId) state.notes[n.noteId] = n;
    }

    const rawAttrs = Array.isArray(treeData.attributes) ? treeData.attributes : Object.values(treeData.attributes || {});
    for (const a of rawAttrs) {
        if (a && a.attributeId) state.attributes[a.attributeId] = a;
    }

    const allBranches = Array.isArray(treeData.branches) ? treeData.branches : Object.values(treeData.branches || {});
    for (const b of allBranches) {
        if (!b || b.isDeleted) continue;
        if (b.branchId) state.branches[b.branchId] = b;
        if (!b.noteId || b.noteId.startsWith("_")) continue;
        if (!state.branchByNoteId[b.noteId]) {
            state.branchByNoteId[b.noteId] = b;
        }
        const parentId = b.parentNoteId || "none";
        if (!state.childrenByParent[parentId]) {
            state.childrenByParent[parentId] = [];
        }
        state.childrenByParent[parentId].push(b);
    }

    for (const list of Object.values(state.childrenByParent)) {
        list.sort((a, b) => (a.notePosition ?? 0) - (b.notePosition ?? 0));
    }
}

async function loadTree() {
    const data = await apiJson("GET", "/api/tree");
    rebuildTreeIndexes(data);
    renderTreeSection();
}

function getNotePath(noteId) {
    const path = [];
    const seen = new Set();
    let curr = noteId;
    while (curr && curr !== "none" && !seen.has(curr)) {
        seen.add(curr);
        const note = state.notes[curr];
        if (note) path.unshift(note);
        const br = state.branchByNoteId[curr];
        if (!br || curr === "root") break;
        curr = br.parentNoteId;
    }
    return path;
}

function isDescendant(possibleDescendantId, ancestorId) {
    if (possibleDescendantId === ancestorId) return true;
    const seen = new Set();
    let curr = possibleDescendantId;
    while (curr && curr !== "none" && !seen.has(curr)) {
        seen.add(curr);
        const br = state.branchByNoteId[curr];
        if (!br) break;
        if (br.parentNoteId === ancestorId) return true;
        curr = br.parentNoteId;
    }
    return false;
}

function getNoteLabels(noteId) {
    return Object.values(state.attributes).filter(
        (a) => a && !a.isDeleted && a.noteId === noteId && a.type === "label"
            && !["iconClass", "sorted", "expanded", "workspace", "readOnly", "archived", "excludeFromNoteMap", "disableInclusion", "hideChildrenOverview", "template", "book", "shareRoot", "shareHiddenFromTree", "builtinWidget", "cssClass", "viewType", "docName", "originalFileName", "fileSize"].includes(a.name)
    );
}

// ============================================================
// Note Loading, Saving & CRUD
// ============================================================
function updateSaveBadge(status) {
    state.saveStatus = status;
    const el = document.getElementById("save-badge");
    if (!el) return;
    el.className = "save-badge" + (status === "saved" ? " saved" : "");
    if (status === "saved") el.textContent = "已保存";
    else if (status === "saving") el.textContent = "保存中...";
    else if (status === "dirty") el.textContent = "未保存";
    else el.textContent = "保存失败";
}

async function flushPendingSave() {
    clearTimeout(state.saveTimer);
    state.saveTimer = null;
    const noteId = state.activeNoteId;
    if (!noteId || (!state.dirtyTitle && !state.dirtyContent)) return;

    const note = state.notes[noteId];
    if (!note) return;

    updateSaveBadge("saving");
    try {
        if (state.dirtyTitle) {
            const titleInput = document.getElementById("note-title-input");
            const nextTitle = titleInput ? titleInput.value : note.title;
            state.dirtyTitle = false;
            await apiJson("PUT", `/api/notes/${encodeURIComponent(noteId)}/title`, { title: nextTitle });
            note.title = nextTitle;
            renderTreeSection();
            renderTabsBar();
            renderBreadcrumbs();
            document.title = `${nextTitle || "无标题"} - Trilium Notes`;
        }
        if (state.dirtyContent) {
            let nextContent = state.activeNoteContent;
            const richEl = document.getElementById("note-rich-editor");
            const codeEl = document.getElementById("note-code-editor");
            if (richEl) nextContent = richEl.innerHTML;
            else if (codeEl) nextContent = codeEl.value;
            state.activeNoteContent = nextContent;
            state.dirtyContent = false;
            await apiJson("PUT", `/api/notes/${encodeURIComponent(noteId)}/data`, { content: nextContent });
            refreshRightPaneInsights(noteId);
        }
        updateSaveBadge("saved");
    } catch (err) {
        updateSaveBadge("error");
        showToast(`保存失败：${err.message}`);
    }
}

function scheduleSave() {
    updateSaveBadge("dirty");
    clearTimeout(state.saveTimer);
    state.saveTimer = setTimeout(() => {
        flushPendingSave();
    }, 350);
}

async function openNote(noteId, opts = {}) {
    if (!noteId || !state.notes[noteId]) return;
    if (state.activeNoteId && state.activeNoteId !== noteId) {
        await flushPendingSave();
    }

    state.activeNoteId = noteId;
    if (!state.openTabs.includes(noteId)) {
        state.openTabs.push(noteId);
        if (state.openTabs.length > 10) state.openTabs.shift();
    }
    localStorage.setItem("trilium-dopame-last-note", noteId);

    const note = state.notes[noteId];
    document.title = `${note.title || "无标题"} - Trilium Notes`;

    // Expand ancestors so active note is visible in tree
    const ancestors = getNotePath(noteId);
    for (let i = 0; i < ancestors.length - 1; i++) {
        const br = state.branchByNoteId[ancestors[i].noteId];
        if (br) br.isExpanded = true;
    }

    renderTreeSection();
    renderTabsBar();
    renderBreadcrumbs();

    let content = "";
    try {
        const blob = await apiJson("GET", `/api/notes/${encodeURIComponent(noteId)}/blob`);
        content = typeof blob?.content === "string" ? blob.content : "";
    } catch {
        content = "";
    }

    // Check if another note was selected while fetching
    if (state.activeNoteId !== noteId) return;

    state.activeNoteContent = content;
    state.dirtyTitle = false;
    state.dirtyContent = false;

    renderEditorContent(note, content);
    updateSaveBadge("saved");
    refreshRightPaneInsights(noteId);

    if (opts.focusTitle) {
        const titleInput = document.getElementById("note-title-input");
        if (titleInput) {
            titleInput.focus();
            titleInput.select();
        }
    }
}

async function createNoteRecord({ title = "新笔记", content = "", parentNoteId = "root", type = "text", templateId = "", tags = [] }) {
    let finalContent = content;
    let finalTags = Array.isArray(tags) ? [...tags] : [];

    if (templateId) {
        const tplResp = await fetch("/api/dopame/templates", { cache: "no-store" });
        const tplJson = await tplResp.json();
        const found = (tplJson.templates || []).find((t) => t.id === templateId);
        if (found) {
            finalContent = found.content
                .replace(/\{\{date\}\}/g, formatToday())
                .replace(/\{\{title\}\}/g, escapeHtml(title));
            if (found.tags) {
                finalTags = Array.from(new Set([...finalTags, ...found.tags]));
            }
        }
    }

    const htmlContent = type === "text" ? plainToHtmlIfNeeded(finalContent) : finalContent;
    const mime = type === "code" ? "text/plain" : "text/html";

    const created = await apiJson("POST", `/api/notes/${encodeURIComponent(parentNoteId)}/children?target=into`, {
        title,
        content: htmlContent,
        type,
        mime,
        isExpanded: false
    });

    const noteId = created?.note?.noteId;
    if (noteId && finalTags.length > 0) {
        for (const tag of finalTags) {
            const cleanTag = String(tag).replace(/^#/, "").trim();
            if (!cleanTag) continue;
            try {
                await apiJson("POST", `/api/notes/${encodeURIComponent(noteId)}/attributes`, {
                    type: "label",
                    name: cleanTag,
                    value: "",
                    isInheritable: false
                });
            } catch {
                // ignore
            }
        }
    }

    // Expand parent branch
    const parentBranch = state.branchByNoteId[parentNoteId];
    if (parentBranch && !parentBranch.isExpanded) {
        apiJson("PUT", `/api/branches/${encodeURIComponent(parentBranch.branchId)}/expanded/1`).catch(() => {});
    }

    await loadTree();
    return {
        noteId,
        branchId: created?.branch?.branchId,
        title: created?.note?.title || title,
        parentNoteId,
        type
    };
}

async function updateNoteRecord({ noteId, title, content, append = false }) {
    if (title !== undefined && title !== null) {
        await apiJson("PUT", `/api/notes/${encodeURIComponent(noteId)}/title`, { title: String(title) });
    }
    if (content !== undefined && content !== null) {
        let nextContent = plainToHtmlIfNeeded(String(content));
        if (append) {
            const blob = await apiJson("GET", `/api/notes/${encodeURIComponent(noteId)}/blob`);
            const existing = typeof blob?.content === "string" ? blob.content : "";
            nextContent = existing + nextContent;
        }
        await apiJson("PUT", `/api/notes/${encodeURIComponent(noteId)}/data`, { content: nextContent });
    }
    await loadTree();
    if (state.activeNoteId === noteId) {
        await openNote(noteId);
    }
    return { noteId, updated: true };
}

async function moveBranchToParent(branchId, targetParentNoteId) {
    const targetBranch = state.branchByNoteId[targetParentNoteId];
    if (!targetBranch) throw new Error("目标父节点不存在");
    await apiJson("PUT", `/api/branches/move-to/${encodeURIComponent(targetBranch.branchId)}`, {
        branchIds: [branchId]
    });
    apiJson("PUT", `/api/branches/${encodeURIComponent(targetBranch.branchId)}/expanded/1`).catch(() => {});
    await loadTree();
    renderBreadcrumbs();
}

async function deleteNoteById(noteId) {
    if (!noteId || noteId === "root") return;
    const taskId = "del" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
    await apiJson("DELETE", `/api/notes/${encodeURIComponent(noteId)}?taskId=${encodeURIComponent(taskId)}&last=true`);
    state.openTabs = state.openTabs.filter((id) => id !== noteId);
    await loadTree();
    if (state.activeNoteId === noteId) {
        const fallback = state.openTabs[state.openTabs.length - 1]
            || (state.childrenByParent["root"]?.[0]?.noteId)
            || "root";
        await openNote(fallback);
    }
    showToast("笔记已删除");
}

async function uploadAndInsertImage(file) {
    const noteId = state.activeNoteId;
    if (!noteId || !file) return;
    try {
        showToast(`正在上传图片 ${file.name || "image.png"}...`);
        const fd = new FormData();
        fd.append("upload", file, file.name || "image.png");
        const resp = await fetch(`/api/notes/${encodeURIComponent(noteId)}/attachments/upload`, {
            method: "POST",
            headers: { "x-csrf-token": state.csrfToken || "" },
            body: fd,
            credentials: "include"
        });
        const data = await resp.json();
        if (!resp.ok || !data?.uploaded || !data?.url) {
            throw new Error(data?.message || `上传失败 (HTTP ${resp.status})`);
        }
        const imgSrc = data.url.startsWith("/") ? data.url : `/${data.url}`;
        const html = `<figure class="image"><img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(file.name || "image")}"></figure><p><br></p>`;
        insertHtmlIntoEditor(html);
        await flushPendingSave();
        showToast("图片已上传并插入笔记");
    } catch (err) {
        showToast(`插入图片失败：${err.message}`);
    }
}

async function quickCaptureEntry({ text, tag = "" }) {
    const searchResp = await fetch(`/api/dopame/search?q=${encodeURIComponent("Quick Capture Inbox")}&limit=5`, { cache: "no-store" });
    const searchJson = await searchResp.json();
    const inbox = (searchJson.results || []).find((r) => r.title === "Quick Capture Inbox");

    const tagBadge = tag ? ` <code>#${escapeHtml(tag.replace(/^#/, ""))}</code>` : "";
    const entryHtml = `<p><strong>[${formatNow()}]</strong>${tagBadge} ${escapeHtml(text)}</p>`;

    if (!inbox) {
        const created = await createNoteRecord({
            title: "Quick Capture Inbox",
            content: `<h2>快速剪藏收件箱</h2>${entryHtml}`,
            parentNoteId: "root",
            type: "text",
            tags: ["inbox", "quick-capture"]
        });
        return { noteId: created.noteId, createdInbox: true, timestamp: formatNow() };
    }

    await updateNoteRecord({
        noteId: inbox.noteId,
        content: entryHtml,
        append: true
    });
    return { noteId: inbox.noteId, createdInbox: false, timestamp: formatNow() };
}

// ============================================================
// WebSocket Live Sync
// ============================================================
function connectWebSocket() {
    if (state.ws && state.ws.readyState <= 1) return;
    try {
        const ws = new WebSocket("ws://acde.local/");
        state.ws = ws;
        ws.onmessage = (ev) => {
            try {
                const msg = JSON.parse(ev.data);
                if (msg?.type === "sync-pull-in-progress" || msg?.type === "entity-changes") {
                    loadTree().catch(() => {});
                }
            } catch {
                // ignore
            }
        };
        ws.onclose = () => {
            state.ws = null;
        };
    } catch {
        // ignore
    }
}

// ============================================================
// Auth Screens (Setup Wizard / Set Password / Login)
// ============================================================
function renderSetupScreen() {
    localStorage.setItem("trilium_ui_mode", "dopame");
    document.title = "初始化向导 - Trilium Notes";
    appEl.innerHTML = `
        <div class="auth-screen">
            <div class="auth-card">
                <div class="auth-header">
                    <img src="/trilium-icon.svg" alt="Trilium Notes" class="auth-logo" />
                    <h1 class="auth-title">欢迎使用 Trilium Notes</h1>
                    <p class="auth-subtitle">首次启动，请选择如何初始化本地知识库</p>
                </div>
                <div id="setup-err" class="error-banner" style="display:none"></div>
                <button type="button" class="setup-option" id="btn-setup-demo" aria-label="新建文档（含示例内容）">
                    <strong>新建文档（含示例内容）</strong>
                    <span>初始化全新知识库并导入官方示例笔记，快速体验全部功能</span>
                </button>
                <button type="button" class="setup-option" id="btn-setup-empty" aria-label="新建空白文档">
                    <strong>新建空白文档</strong>
                    <span>初始化干净的空白知识库，从零开始记录你的笔记</span>
                </button>
            </div>
        </div>
    `;

    const runInit = async (skipDemo) => {
        const errBox = document.getElementById("setup-err");
        const b1 = document.getElementById("btn-setup-demo");
        const b2 = document.getElementById("btn-setup-empty");
        b1.disabled = true;
        b2.disabled = true;
        errBox.style.display = "none";
        try {
            const url = skipDemo ? "/api/setup/new-document?skipDemoDb=1" : "/api/setup/new-document";
            await apiJson("POST", url, { locale: "zh-CN" });
            await fetchBootstrap(10);
            renderByBootState();
        } catch (err) {
            errBox.textContent = `初始化失败：${err.message}`;
            errBox.style.display = "block";
            b1.disabled = false;
            b2.disabled = false;
        }
    };

    document.getElementById("btn-setup-demo").addEventListener("click", () => runInit(false));
    document.getElementById("btn-setup-empty").addEventListener("click", () => runInit(true));
}

function renderSetPasswordScreen() {
    document.title = "设置密码 - Trilium Notes";
    appEl.innerHTML = `
        <div class="auth-screen">
            <form class="auth-card" id="set-password-form">
                <div class="auth-header">
                    <img src="/trilium-icon.svg" alt="Trilium Notes" class="auth-logo" />
                    <h1 class="auth-title">设置知识库密码</h1>
                    <p class="auth-subtitle">请设置一个至少 4 位字符的密码，之后打开应用将使用此密码登录</p>
                </div>
                <div id="setpw-err" class="error-banner" style="display:none"></div>
                <label class="field-label" for="pw1">密码 (Password)</label>
                <input id="pw1" name="password1" type="password" class="text-input" autocomplete="new-password" placeholder="输入密码（至少 4 位）" aria-label="Password" required />
                <label class="field-label" for="pw2">确认密码 (Password confirmation)</label>
                <input id="pw2" name="password2" type="password" class="text-input" autocomplete="new-password" placeholder="再次输入密码" aria-label="Password confirmation" required />
                <div style="margin-top:18px;">
                    <button type="submit" class="btn btn-primary btn-full" id="btn-set-pw">设置密码 (Set password)</button>
                </div>
            </form>
        </div>
    `;

    const pw1 = document.getElementById("pw1");
    setTimeout(() => pw1.focus(), 20);

    document.getElementById("set-password-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        const errBox = document.getElementById("setpw-err");
        const v1 = document.getElementById("pw1").value.trim();
        const v2 = document.getElementById("pw2").value.trim();
        if (v1.length < 4) {
            errBox.textContent = "密码长度至少需要 4 个字符";
            errBox.style.display = "block";
            return;
        }
        if (v1 !== v2) {
            errBox.textContent = "两次输入的密码不一致";
            errBox.style.display = "block";
            return;
        }
        const btn = document.getElementById("btn-set-pw");
        btn.disabled = true;
        errBox.style.display = "none";
        try {
            const res = await postAuthForm("/set-password", { password1: v1, password2: v2 });
            if (!res.ok) {
                throw new Error(res.data?.message || `HTTP ${res.status}`);
            }
            await fetchBootstrap(10);
            renderByBootState();
        } catch (err) {
            errBox.textContent = `设置密码失败：${err.message}`;
            errBox.style.display = "block";
            btn.disabled = false;
        }
    });
}

function renderLoginScreen(errorMsg = "") {
    document.title = "登录 - Trilium Notes";
    appEl.innerHTML = `
        <div class="auth-screen">
            <form class="auth-card" id="login-form">
                <div class="auth-header">
                    <img src="/trilium-icon.svg" alt="Trilium Notes" class="auth-logo" />
                    <h1 class="auth-title">登录 Trilium Notes</h1>
                    <p class="auth-subtitle">输入密码解锁本地知识库</p>
                </div>
                <div id="login-err" class="error-banner" style="display:${errorMsg ? "block" : "none"}">${escapeHtml(errorMsg)}</div>
                <label class="field-label" for="login-pw">密码 (Password)</label>
                <input id="login-pw" name="password" type="password" class="text-input" autocomplete="current-password" placeholder="请输入知识库密码" aria-label="Password" required />
                <label class="checkbox-row">
                    <input id="login-remember" type="checkbox" name="rememberMe" value="1" />
                    <span>记住登录状态 (Remember me)</span>
                </label>
                <button type="submit" class="btn btn-primary btn-full" id="btn-login">登录 (Log in)</button>
            </form>
        </div>
    `;

    const pwInput = document.getElementById("login-pw");
    setTimeout(() => pwInput.focus(), 20);

    document.getElementById("login-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        const errBox = document.getElementById("login-err");
        const password = pwInput.value;
        const remember = document.getElementById("login-remember").checked;
        const btn = document.getElementById("btn-login");
        btn.disabled = true;
        errBox.style.display = "none";

        try {
            const payload = { password };
            if (remember) payload.rememberMe = "on";
            const res = await postAuthForm("/login", payload);
            if (!res.ok) {
                throw new Error(res.status === 401 ? "密码错误，请重试" : (res.data?.message || `登录失败 (HTTP ${res.status})`));
            }
            const boot = await fetchBootstrap(5);
            if (!boot.loggedIn) {
                throw new Error("密码错误，请重试");
            }
            renderByBootState();
        } catch (err) {
            errBox.textContent = err.message;
            errBox.style.display = "block";
            btn.disabled = false;
            pwInput.select();
        }
    });
}

// ============================================================
// Main Workspace Shell Rendering
// ============================================================
async function renderWorkspaceShell() {
    appEl.innerHTML = `
        <div class="workspace">
            <nav class="launcher-rail" aria-label="主功能导航栏">
                <button type="button" class="rail-btn" id="btn-menu" title="主菜单" aria-label="Menu" aria-haspopup="menu">
                    <img src="/trilium-icon.svg" alt="Menu" class="rail-logo" />
                </button>
                <button type="button" class="rail-btn" id="btn-new-note" title="新建笔记" aria-label="Create New Note">＋</button>
                <button type="button" class="rail-btn" id="btn-focus-search" title="全文搜索 (Ctrl+F)" aria-label="Focus Search">🔍</button>
                <button type="button" class="rail-btn" id="btn-revisions-rail" title="修订历史" aria-label="Note Revisions History">🕒</button>
                <button type="button" class="rail-btn" id="btn-analytics" title="知识库统计仪表盘" aria-label="打开知识库统计仪表盘">📊</button>
                <button type="button" class="rail-btn" id="btn-templates" title="智能笔记模板中心" aria-label="打开智能笔记模板中心">📝</button>
                <button type="button" class="rail-btn" id="btn-capture" title="快速剪藏收件箱 (Ctrl+Shift+K)" aria-label="打开快速剪藏收件箱">⚡</button>
                <button type="button" class="rail-btn" id="btn-export" title="笔记洞察与 Markdown 导出" aria-label="打开笔记洞察与 Markdown 导出">⬇️</button>
                <div class="rail-spacer"></div>
                <button type="button" class="rail-btn" id="btn-toggle-sidebar" title="折叠/展开笔记树" aria-label="Toggle Note Tree Sidebar">◧</button>
                <button type="button" class="rail-btn" id="btn-toggle-theme" title="切换浅色/深色主题" aria-label="Toggle Theme">${state.theme === "dark" ? "☀️" : "🌙"}</button>
                <button type="button" class="rail-btn" id="btn-logout" title="退出登录" aria-label="Log Out">🚪</button>
            </nav>

            <aside class="sidebar ${state.sidebarCollapsed ? "collapsed" : ""}" id="sidebar" aria-label="笔记树与搜索">
                <div class="search-box">
                    <input type="search" id="quick-search-input" class="search-input" placeholder="全文搜索标题与正文..." aria-label="Search Notes Input" />
                    <button type="button" id="search-clear-btn" class="search-clear-btn" style="display:none" aria-label="清除搜索">✕</button>
                </div>
                <div class="tree-header">
                    <span id="tree-header-label">笔记目录 (支持拖拽调整层级)</span>
                    <button type="button" class="tree-mini-btn" id="btn-new-root-note" title="在根目录新建笔记" aria-label="Create Root Note">＋</button>
                </div>
                <div class="tree-scroll" id="tree-scroll" role="tree" aria-label="Note Tree"></div>
            </aside>

            <main class="center-pane" aria-label="笔记编辑区">
                <div class="tab-bar" id="tab-bar" role="tablist" aria-label="已打开笔记标签"></div>
                <div class="sub-bar">
                    <div class="breadcrumbs" id="breadcrumbs" aria-label="笔记路径"></div>
                    <div class="status-group">
                        <span class="save-badge saved" id="save-badge" role="status">已保存</span>
                        <button type="button" class="btn btn-sm" id="btn-switch-classic" title="切换到 100% 原版 TriliumNext v0.108.0 上游前端界面" aria-label="切换到原版 Trilium 界面">🏛️ 原版界面</button>
                        <button type="button" class="btn btn-sm" id="btn-toggle-right" aria-label="切换右侧信息栏">信息栏</button>
                    </div>
                </div>
                <div class="editor-toolbar" id="editor-toolbar" role="toolbar" aria-label="富文本格式工具栏">
                    <button type="button" class="tb-btn" data-cmd="formatBlock" data-val="p" aria-label="正文段落">正文</button>
                    <button type="button" class="tb-btn" data-cmd="formatBlock" data-val="h1" aria-label="一级标题">H1</button>
                    <button type="button" class="tb-btn" data-cmd="formatBlock" data-val="h2" aria-label="二级标题">H2</button>
                    <button type="button" class="tb-btn" data-cmd="formatBlock" data-val="h3" aria-label="三级标题">H3</button>
                    <span class="tb-sep"></span>
                    <button type="button" class="tb-btn" data-cmd="bold" aria-label="加粗"><strong>B</strong></button>
                    <button type="button" class="tb-btn" data-cmd="italic" aria-label="斜体"><em>I</em></button>
                    <button type="button" class="tb-btn" data-cmd="underline" aria-label="下划线"><u>U</u></button>
                    <button type="button" class="tb-btn" data-cmd="strikeThrough" aria-label="删除线"><s>S</s></button>
                    <span class="tb-sep"></span>
                    <button type="button" class="tb-btn" data-cmd="insertUnorderedList" aria-label="无序列表">• 列表</button>
                    <button type="button" class="tb-btn" data-cmd="insertOrderedList" aria-label="有序列表">1. 列表</button>
                    <button type="button" class="tb-btn" data-cmd="formatBlock" data-val="blockquote" aria-label="引用块">❝ 引用</button>
                    <span class="tb-sep"></span>
                    <button type="button" class="tb-btn" id="tb-code-block" aria-label="插入代码块">&lt;/&gt; 代码块</button>
                    <button type="button" class="tb-btn" id="tb-insert-image" aria-label="插入图片">🖼️ 图片</button>
                    <button type="button" class="tb-btn" id="tb-insert-link" aria-label="插入链接">🔗 链接</button>
                    <span class="tb-sep"></span>
                    <button type="button" class="tb-btn" id="tb-move-note" aria-label="移动笔记到其他父节点">📁 移动</button>
                    <button type="button" class="tb-btn" id="tb-save-rev" aria-label="保存当前修订快照">💾 保存修订</button>
                    <button type="button" class="tb-btn" id="tb-revisions" aria-label="查看修订历史并恢复">🕒 修订历史</button>
                    <button type="button" class="tb-btn" id="tb-delete-note" aria-label="删除当前笔记">🗑️</button>
                </div>
                <div class="editor-scroll" id="editor-scroll">
                    <div class="editor-inner" id="editor-inner"></div>
                </div>
            </main>

            <aside class="right-pane ${state.rightPaneCollapsed ? "collapsed" : ""}" id="right-pane" aria-label="笔记大纲与属性">
                <div>
                    <h4 class="panel-section-title">文档大纲</h4>
                    <ul class="outline-list" id="outline-list"><li class="muted">暂无标题</li></ul>
                </div>
                <div>
                    <h4 class="panel-section-title">标签 (Labels)</h4>
                    <div class="tag-wrap" id="note-tags-wrap"></div>
                    <form class="tag-add-row" id="tag-add-form">
                        <input type="text" id="tag-add-input" class="text-input" style="padding:4px 8px;font-size:12px;" placeholder="添加标签..." aria-label="新标签名称" />
                        <button type="submit" class="btn btn-sm" aria-label="添加标签">＋</button>
                    </form>
                </div>
                <div>
                    <h4 class="panel-section-title">笔记信息</h4>
                    <div class="kv-list" id="note-info-kv"></div>
                </div>
                <div>
                    <h4 class="panel-section-title">反向链接 (Backlinks)</h4>
                    <div class="tag-wrap" id="note-backlinks-wrap"><span class="muted">暂无反链</span></div>
                </div>
            </aside>
        </div>
    `;

    bindWorkspaceEvents();
    await loadTree();
    connectWebSocket();

    const lastId = localStorage.getItem("trilium-dopame-last-note");
    const firstChild = state.childrenByParent["root"]?.[0]?.noteId;
    const startNoteId = (lastId && state.notes[lastId]) ? lastId : (firstChild || "root");
    await openNote(startNoteId);
}

function bindWorkspaceEvents() {
    document.getElementById("btn-menu").addEventListener("click", (e) => {
        e.stopPropagation();
        toggleMainMenu();
    });

    document.getElementById("btn-new-note").addEventListener("click", async () => {
        const parentId = state.activeNoteId || "root";
        const created = await createNoteRecord({ title: "未命名笔记", content: "<p></p>", parentNoteId: parentId });
        if (created.noteId) await openNote(created.noteId, { focusTitle: true });
    });

    document.getElementById("btn-new-root-note").addEventListener("click", async () => {
        const created = await createNoteRecord({ title: "未命名笔记", content: "<p></p>", parentNoteId: "root" });
        if (created.noteId) await openNote(created.noteId, { focusTitle: true });
    });

    document.getElementById("btn-focus-search").addEventListener("click", () => {
        if (state.sidebarCollapsed) {
            state.sidebarCollapsed = false;
            document.getElementById("sidebar").classList.remove("collapsed");
        }
        const inp = document.getElementById("quick-search-input");
        inp.focus();
        inp.select();
    });

    document.getElementById("btn-revisions-rail").addEventListener("click", () => openRevisionsModal());
    document.getElementById("btn-analytics").addEventListener("click", () => openAnalyticsModal());
    document.getElementById("btn-templates").addEventListener("click", () => openTemplatesModal());
    document.getElementById("btn-capture").addEventListener("click", () => openQuickCaptureModal());
    document.getElementById("btn-export").addEventListener("click", () => openExportInsightsModal());

    document.getElementById("btn-toggle-sidebar").addEventListener("click", () => {
        state.sidebarCollapsed = !state.sidebarCollapsed;
        document.getElementById("sidebar").classList.toggle("collapsed", state.sidebarCollapsed);
    });

    document.getElementById("btn-toggle-right").addEventListener("click", () => {
        state.rightPaneCollapsed = !state.rightPaneCollapsed;
        document.getElementById("right-pane").classList.toggle("collapsed", state.rightPaneCollapsed);
    });

    const goClassic = async () => {
        await flushPendingSave().catch(() => {});
        await fetch("/api/dopame/prepare-switch", { method: "POST" }).catch(() => {});
        localStorage.setItem("trilium_ui_mode", "classic");
        window.location.href = "/classic.html";
    };
    document.getElementById("btn-switch-classic").addEventListener("click", goClassic);

    document.getElementById("btn-toggle-theme").addEventListener("click", toggleTheme);
    document.getElementById("btn-logout").addEventListener("click", performLogout);

    // Search box
    const searchInput = document.getElementById("quick-search-input");
    const clearBtn = document.getElementById("search-clear-btn");
    searchInput.addEventListener("input", () => {
        const q = searchInput.value.trim();
        state.searchQuery = q;
        clearBtn.style.display = q ? "inline-block" : "none";
        clearTimeout(state.searchTimer);
        if (!q) {
            state.searchResults = null;
            renderTreeSection();
            return;
        }
        state.searchTimer = setTimeout(() => runFullTextSearch(q), 150);
    });
    clearBtn.addEventListener("click", () => {
        searchInput.value = "";
        state.searchQuery = "";
        state.searchResults = null;
        clearBtn.style.display = "none";
        renderTreeSection();
    });

    // Formatting toolbar — preserve editor focus/selection on mousedown!
    const toolbar = document.getElementById("editor-toolbar");
    toolbar.addEventListener("mousedown", (e) => {
        if (e.target.closest("button")) {
            e.preventDefault();
        }
    });
    for (const btn of toolbar.querySelectorAll("button[data-cmd]")) {
        btn.addEventListener("click", () => {
            const rich = document.getElementById("note-rich-editor");
            if (!rich) return;
            rich.focus();
            const cmd = btn.getAttribute("data-cmd");
            const val = btn.getAttribute("data-val") || null;
            if (cmd === "formatBlock" && val) {
                document.execCommand(cmd, false, `<${val}>`);
            } else {
                document.execCommand(cmd, false, val);
            }
            state.dirtyContent = true;
            scheduleSave();
            updateOutlineFromDom();
        });
    }

    document.getElementById("tb-code-block").addEventListener("click", openCodeBlockModal);
    document.getElementById("tb-insert-image").addEventListener("click", () => {
        globalImageInput.value = "";
        globalImageInput.click();
    });
    document.getElementById("tb-insert-link").addEventListener("click", openLinkModal);
    document.getElementById("tb-move-note").addEventListener("click", () => openMoveNoteModal(state.activeNoteId));
    document.getElementById("tb-save-rev").addEventListener("click", async () => {
        if (!state.activeNoteId) return;
        await flushPendingSave();
        try {
            await apiJson("POST", `/api/notes/${encodeURIComponent(state.activeNoteId)}/revision`);
            showToast("已保存当前笔记修订快照");
            refreshRightPaneInsights(state.activeNoteId);
        } catch (err) {
            showToast(`保存修订失败：${err.message}`);
        }
    });
    document.getElementById("tb-revisions").addEventListener("click", () => openRevisionsModal());
    document.getElementById("tb-delete-note").addEventListener("click", () => openDeleteConfirmModal(state.activeNoteId));

    // Tag add form
    document.getElementById("tag-add-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        const inp = document.getElementById("tag-add-input");
        const name = inp.value.replace(/^#/, "").trim();
        if (!name || !state.activeNoteId) return;
        inp.value = "";
        try {
            await apiJson("POST", `/api/notes/${encodeURIComponent(state.activeNoteId)}/attributes`, {
                type: "label",
                name,
                value: "",
                isInheritable: false
            });
            await loadTree();
            renderNoteTags(state.activeNoteId);
            showToast(`已添加标签 #${name}`);
        } catch (err) {
            showToast(`添加标签失败：${err.message}`);
        }
    });
}

function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    localStorage.setItem("trilium-dopame-theme", state.theme);
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("btn-toggle-theme");
    if (btn) btn.textContent = state.theme === "dark" ? "☀️" : "🌙";
}

async function performLogout() {
    closeDropdownMenu();
    await flushPendingSave();
    try {
        await postAuthForm("/logout", {});
    } catch {
        // ignore
    }
    if (state.ws) {
        try { state.ws.close(); } catch {}
        state.ws = null;
    }
    state.activeNoteId = null;
    state.openTabs = [];
    await fetchBootstrap(5);
    renderByBootState();
}

// ============================================================
// Main Menu Dropdown
// ============================================================
function closeDropdownMenu() {
    const existing = document.getElementById("main-dropdown-menu");
    if (existing) existing.remove();
    state.menuOpen = false;
}

function toggleMainMenu() {
    if (state.menuOpen) {
        closeDropdownMenu();
        return;
    }
    state.menuOpen = true;
    const menu = document.createElement("div");
    menu.id = "main-dropdown-menu";
    menu.className = "dropdown-menu";
    menu.setAttribute("role", "menu");
    menu.innerHTML = `
        <button type="button" class="dropdown-item" role="menuitem" data-act="new-text">📄 新建文本笔记</button>
        <button type="button" class="dropdown-item" role="menuitem" data-act="new-code">💻 新建代码笔记</button>
        <button type="button" class="dropdown-item" role="menuitem" data-act="refresh">🔄 刷新笔记树</button>
        <div class="dropdown-sep"></div>
        <button type="button" class="dropdown-item" role="menuitem" data-act="analytics">📊 知识库统计仪表盘</button>
        <button type="button" class="dropdown-item" role="menuitem" data-act="templates">📝 智能笔记模板中心</button>
        <button type="button" class="dropdown-item" role="menuitem" data-act="capture">⚡ 快速剪藏收件箱</button>
        <button type="button" class="dropdown-item" role="menuitem" data-act="export">⬇️ 笔记洞察与 Markdown 导出</button>
        <div class="dropdown-sep"></div>
        <button type="button" class="dropdown-item" role="menuitem" data-act="theme">${state.theme === "dark" ? "☀️ 切换浅色主题" : "🌙 切换深色主题"}</button>
        <button type="button" class="dropdown-item" role="menuitem" data-act="logout">🚪 退出登录</button>
    `;
    menu.addEventListener("click", async (e) => {
        const item = e.target.closest("[data-act]");
        if (!item) return;
        const act = item.getAttribute("data-act");
        closeDropdownMenu();
        if (act === "new-text") {
            const c = await createNoteRecord({ title: "未命名笔记", content: "<p></p>", parentNoteId: state.activeNoteId || "root", type: "text" });
            if (c.noteId) await openNote(c.noteId, { focusTitle: true });
        } else if (act === "new-code") {
            const c = await createNoteRecord({ title: "新代码片段", content: "// 在此编写代码\n", parentNoteId: state.activeNoteId || "root", type: "code" });
            if (c.noteId) await openNote(c.noteId, { focusTitle: true });
        } else if (act === "refresh") {
            await loadTree();
            showToast("笔记树已刷新");
        } else if (act === "analytics") openAnalyticsModal();
        else if (act === "templates") openTemplatesModal();
        else if (act === "capture") openQuickCaptureModal();
        else if (act === "export") openExportInsightsModal();
        else if (act === "theme") toggleTheme();
        else if (act === "logout") performLogout();
    });
    document.body.appendChild(menu);
}

// ============================================================
// Tree & Search Rendering
// ============================================================
async function runFullTextSearch(query) {
    try {
        await flushPendingSave();
        const [nativeIds, dopameRes] = await Promise.all([
            apiJson("GET", `/api/search?searchString=${encodeURIComponent(query)}`).catch(() => []),
            fetch(`/api/dopame/search?q=${encodeURIComponent(query)}&limit=30`, { cache: "no-store" })
                .then((r) => r.json())
                .catch(() => ({ results: [] }))
        ]);

        const byId = new Map();
        for (const r of dopameRes.results || []) {
            byId.set(r.noteId, r);
        }
        if (Array.isArray(nativeIds)) {
            for (const nid of nativeIds) {
                if (!byId.has(nid) && state.notes[nid]) {
                    byId.set(nid, {
                        noteId: nid,
                        title: state.notes[nid].title || "(无标题)",
                        type: state.notes[nid].type,
                        snippet: ""
                    });
                }
            }
        }
        state.searchResults = Array.from(byId.values());
        renderTreeSection();
    } catch (err) {
        showToast(`搜索失败：${err.message}`);
    }
}

function renderTreeSection() {
    const container = document.getElementById("tree-scroll");
    const headerLbl = document.getElementById("tree-header-label");
    if (!container) return;

    if (state.searchResults !== null) {
        if (headerLbl) headerLbl.textContent = `搜索结果 (${state.searchResults.length})`;
        if (state.searchResults.length === 0) {
            container.innerHTML = `<div class="muted" style="padding:14px;">未找到包含 "${escapeHtml(state.searchQuery)}" 的笔记</div>`;
            return;
        }
        const wrap = document.createElement("div");
        wrap.className = "search-results";
        for (const r of state.searchResults) {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "search-result-item";
            btn.setAttribute("aria-label", `搜索命中：${r.title}`);
            btn.innerHTML = `
                <div class="search-result-title">${noteTypeIcon(r.type)} ${escapeHtml(r.title)}</div>
                ${r.snippet ? `<div class="search-result-snippet">${escapeHtml(r.snippet)}</div>` : ""}
            `;
            btn.addEventListener("click", () => openNote(r.noteId));
            wrap.appendChild(btn);
        }
        container.innerHTML = "";
        container.appendChild(wrap);
        return;
    }

    if (headerLbl) headerLbl.textContent = "笔记目录 (支持拖拽调整层级)";
    const frag = document.createDocumentFragment();

    const renderBranch = (branch, depth) => {
        const note = state.notes[branch.noteId];
        if (!note || note.noteId.startsWith("_")) return;
        const children = state.childrenByParent[note.noteId] || [];
        const hasChildren = children.length > 0;

        const row = document.createElement("div");
        row.className = "tree-row" + (state.activeNoteId === note.noteId ? " active" : "");
        row.style.paddingLeft = `${6 + depth * 14}px`;
        row.setAttribute("role", "treeitem");
        row.setAttribute("aria-label", note.title || "(无标题)");
        row.setAttribute("aria-expanded", hasChildren ? String(Boolean(branch.isExpanded)) : "false");
        row.dataset.noteId = note.noteId;
        row.dataset.branchId = branch.branchId;

        if (note.noteId !== "root") {
            row.draggable = true;
            row.addEventListener("dragstart", (e) => {
                state.dragBranchId = branch.branchId;
                state.dragNoteId = note.noteId;
                e.dataTransfer.effectAllowed = "move";
                e.dataTransfer.setData("text/plain", branch.branchId);
            });
            row.addEventListener("dragend", () => {
                state.dragBranchId = null;
                state.dragNoteId = null;
                for (const el of container.querySelectorAll(".drag-over")) {
                    el.classList.remove("drag-over");
                }
            });
        }

        row.addEventListener("dragover", (e) => {
            if (!state.dragBranchId || state.dragNoteId === note.noteId) return;
            if (isDescendant(note.noteId, state.dragNoteId)) return;
            e.preventDefault();
            e.dataTransfer.dropEffect = "move";
            row.classList.add("drag-over");
        });
        row.addEventListener("dragleave", () => {
            row.classList.remove("drag-over");
        });
        row.addEventListener("drop", async (e) => {
            e.preventDefault();
            row.classList.remove("drag-over");
            const dragBr = state.dragBranchId;
            const dragNid = state.dragNoteId;
            state.dragBranchId = null;
            state.dragNoteId = null;
            if (!dragBr || !dragNid || dragNid === note.noteId) return;
            if (isDescendant(note.noteId, dragNid)) {
                showToast("不能将笔记移动到自身的子笔记下");
                return;
            }
            try {
                await moveBranchToParent(dragBr, note.noteId);
                showToast(`已移动到「${note.title || "root"}」下`);
            } catch (err) {
                showToast(`移动失败：${err.message}`);
            }
        });

        const toggleBtn = document.createElement("button");
        toggleBtn.type = "button";
        toggleBtn.className = "tree-toggle" + (hasChildren ? "" : " empty");
        toggleBtn.textContent = branch.isExpanded ? "▼" : "▶";
        toggleBtn.setAttribute("aria-label", branch.isExpanded ? "折叠子节点" : "展开子节点");
        toggleBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            if (!hasChildren) return;
            branch.isExpanded = !branch.isExpanded;
            renderTreeSection();
            apiJson("PUT", `/api/branches/${encodeURIComponent(branch.branchId)}/expanded/${branch.isExpanded ? 1 : 0}`).catch(() => {});
        });

        const iconSpan = document.createElement("span");
        iconSpan.className = "tree-icon";
        iconSpan.textContent = noteTypeIcon(note.type);

        const titleSpan = document.createElement("span");
        titleSpan.className = "tree-title";
        titleSpan.textContent = note.title || "(无标题)";

        const actionsBox = document.createElement("span");
        actionsBox.className = "tree-row-actions";

        const addChildBtn = document.createElement("button");
        addChildBtn.type = "button";
        addChildBtn.className = "tree-mini-btn";
        addChildBtn.title = "新建子笔记";
        addChildBtn.setAttribute("aria-label", `在 ${note.title} 下新建子笔记`);
        addChildBtn.textContent = "＋";
        addChildBtn.addEventListener("click", async (e) => {
            e.stopPropagation();
            const created = await createNoteRecord({ title: "新子笔记", content: "<p></p>", parentNoteId: note.noteId });
            if (created.noteId) await openNote(created.noteId, { focusTitle: true });
        });
        actionsBox.appendChild(addChildBtn);

        if (note.noteId !== "root") {
            const delBtn = document.createElement("button");
            delBtn.type = "button";
            delBtn.className = "tree-mini-btn";
            delBtn.title = "删除笔记";
            delBtn.setAttribute("aria-label", `删除 ${note.title}`);
            delBtn.textContent = "×";
            delBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                openDeleteConfirmModal(note.noteId);
            });
            actionsBox.appendChild(delBtn);
        }

        row.addEventListener("click", () => openNote(note.noteId));
        row.append(toggleBtn, iconSpan, titleSpan, actionsBox);
        frag.appendChild(row);

        if (hasChildren && branch.isExpanded) {
            for (const childBr of children) {
                renderBranch(childBr, depth + 1);
            }
        }
    };

    const rootBranch = state.branchByNoteId["root"];
    if (rootBranch) {
        rootBranch.isExpanded = true;
        renderBranch(rootBranch, 0);
    }

    container.innerHTML = "";
    container.appendChild(frag);
}

function renderTabsBar() {
    const bar = document.getElementById("tab-bar");
    if (!bar) return;
    bar.innerHTML = "";
    for (const nid of state.openTabs) {
        const note = state.notes[nid];
        if (!note) continue;
        const tab = document.createElement("div");
        tab.className = "note-tab" + (nid === state.activeNoteId ? " active" : "");
        tab.setAttribute("role", "tab");
        tab.setAttribute("aria-selected", String(nid === state.activeNoteId));
        const lbl = document.createElement("span");
        lbl.className = "note-tab-label";
        lbl.textContent = `${noteTypeIcon(note.type)} ${note.title || "(无标题)"}`;
        tab.appendChild(lbl);
        tab.addEventListener("click", () => openNote(nid));

        if (state.openTabs.length > 1) {
            const cls = document.createElement("button");
            cls.type = "button";
            cls.className = "note-tab-close";
            cls.textContent = "×";
            cls.setAttribute("aria-label", `关闭标签 ${note.title}`);
            cls.addEventListener("click", (e) => {
                e.stopPropagation();
                state.openTabs = state.openTabs.filter((id) => id !== nid);
                if (state.activeNoteId === nid && state.openTabs.length > 0) {
                    openNote(state.openTabs[state.openTabs.length - 1]);
                } else {
                    renderTabsBar();
                }
            });
            tab.appendChild(cls);
        }
        bar.appendChild(tab);
    }
    const newTabBtn = document.createElement("button");
    newTabBtn.type = "button";
    newTabBtn.className = "tree-mini-btn";
    newTabBtn.title = "新建笔记";
    newTabBtn.setAttribute("aria-label", "在当前节点下新建笔记");
    newTabBtn.textContent = "＋";
    newTabBtn.addEventListener("click", async () => {
        const c = await createNoteRecord({ title: "未命名笔记", content: "<p></p>", parentNoteId: state.activeNoteId || "root" });
        if (c.noteId) await openNote(c.noteId, { focusTitle: true });
    });
    bar.appendChild(newTabBtn);
}

function renderBreadcrumbs() {
    const el = document.getElementById("breadcrumbs");
    if (!el || !state.activeNoteId) return;
    const path = getNotePath(state.activeNoteId);
    el.innerHTML = "";
    path.forEach((n, idx) => {
        if (idx > 0) {
            const sep = document.createElement("span");
            sep.textContent = "›";
            el.appendChild(sep);
        }
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "crumb-btn";
        btn.textContent = n.title || "(无标题)";
        btn.addEventListener("click", () => openNote(n.noteId));
        el.appendChild(btn);
    });
}

// ============================================================
// Editor Rendering & Formatting
// ============================================================
function renderEditorContent(note, content) {
    const inner = document.getElementById("editor-inner");
    const toolbar = document.getElementById("editor-toolbar");
    if (!inner) return;

    inner.innerHTML = "";

    const titleInput = document.createElement("input");
    titleInput.type = "text";
    titleInput.id = "note-title-input";
    titleInput.className = "note-title-input";
    titleInput.value = note.title || "";
    titleInput.placeholder = "输入笔记标题...";
    titleInput.setAttribute("aria-label", "Note Title");
    titleInput.addEventListener("input", () => {
        state.dirtyTitle = true;
        scheduleSave();
    });
    inner.appendChild(titleInput);

    if (note.type === "image") {
        if (toolbar) toolbar.style.display = "none";
        const box = document.createElement("div");
        box.className = "image-preview-box";
        const img = document.createElement("img");
        img.src = `/api/images/${encodeURIComponent(note.noteId)}/${encodeURIComponent(note.title || "image")}`;
        img.alt = note.title || "image";
        box.appendChild(img);
        inner.appendChild(box);
    } else if (note.type === "code") {
        if (toolbar) toolbar.style.display = "none";
        const ta = document.createElement("textarea");
        ta.id = "note-code-editor";
        ta.className = "code-editor";
        ta.value = content || "";
        ta.setAttribute("aria-label", "Code Note Editor");
        ta.addEventListener("input", () => {
            state.activeNoteContent = ta.value;
            state.dirtyContent = true;
            scheduleSave();
        });
        ta.addEventListener("keydown", (e) => {
            if (e.key === "Tab") {
                e.preventDefault();
                const s = ta.selectionStart;
                const end = ta.selectionEnd;
                ta.value = ta.value.slice(0, s) + "  " + ta.value.slice(end);
                ta.selectionStart = ta.selectionEnd = s + 2;
                state.activeNoteContent = ta.value;
                state.dirtyContent = true;
                scheduleSave();
            }
        });
        inner.appendChild(ta);
    } else {
        if (toolbar) toolbar.style.display = "flex";
        const editor = document.createElement("div");
        editor.id = "note-rich-editor";
        editor.className = "note-editor";
        editor.contentEditable = "true";
        editor.setAttribute("role", "textbox");
        editor.setAttribute("aria-multiline", "true");
        editor.setAttribute("aria-label", "Rich Text Note Editor");
        editor.innerHTML = normalizeNoteHtmlForDisplay(content || "<p><br></p>");

        editor.addEventListener("input", () => {
            state.activeNoteContent = editor.innerHTML;
            state.dirtyContent = true;
            scheduleSave();
            updateOutlineFromDom();
        });

        editor.addEventListener("paste", (e) => {
            const items = e.clipboardData?.items;
            if (!items) return;
            for (const item of items) {
                if (item.type && item.type.startsWith("image/")) {
                    const file = item.getAsFile();
                    if (file) {
                        e.preventDefault();
                        uploadAndInsertImage(file);
                        return;
                    }
                }
            }
        });

        editor.addEventListener("drop", (e) => {
            const files = e.dataTransfer?.files;
            if (files && files.length > 0 && files[0].type.startsWith("image/")) {
                e.preventDefault();
                uploadAndInsertImage(files[0]);
            }
        });

        inner.appendChild(editor);
    }

    updateOutlineFromDom();
    renderNoteTags(note.noteId);
}

function insertHtmlIntoEditor(html) {
    const editor = document.getElementById("note-rich-editor");
    if (!editor) return;
    editor.focus();
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0 && editor.contains(sel.anchorNode)) {
        const range = sel.getRangeAt(0);
        range.deleteContents();
        const tpl = document.createElement("template");
        tpl.innerHTML = html;
        const frag = tpl.content;
        const lastNode = frag.lastChild;
        range.insertNode(frag);
        if (lastNode) {
            range.setStartAfter(lastNode);
            range.collapse(true);
            sel.removeAllRanges();
            sel.addRange(range);
        }
    } else {
        editor.insertAdjacentHTML("beforeend", html);
    }
    state.activeNoteContent = editor.innerHTML;
    state.dirtyContent = true;
    scheduleSave();
    updateOutlineFromDom();
}

function updateOutlineFromDom() {
    const list = document.getElementById("outline-list");
    const editor = document.getElementById("note-rich-editor");
    if (!list) return;
    if (!editor) {
        list.innerHTML = `<li class="muted">暂无标题</li>`;
        return;
    }
    const headings = [...editor.querySelectorAll("h1, h2, h3, h4")];
    if (headings.length === 0) {
        list.innerHTML = `<li class="muted">暂无标题</li>`;
        return;
    }
    list.innerHTML = "";
    for (const h of headings) {
        const text = (h.textContent || "").trim();
        if (!text) continue;
        const level = Number(h.tagName.slice(1)) || 1;
        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "outline-btn";
        btn.style.paddingLeft = `${(level - 1) * 10 + 6}px`;
        btn.textContent = text;
        btn.addEventListener("click", () => h.scrollIntoView({ block: "center" }));
        li.appendChild(btn);
        list.appendChild(li);
    }
}

function renderNoteTags(noteId) {
    const wrap = document.getElementById("note-tags-wrap");
    if (!wrap) return;
    const labels = getNoteLabels(noteId);
    wrap.innerHTML = "";
    if (labels.length === 0) {
        wrap.innerHTML = `<span class="muted">暂无标签</span>`;
        return;
    }
    for (const lbl of labels) {
        const chip = document.createElement("span");
        chip.className = "tag-chip";
        const txt = document.createElement("span");
        txt.textContent = `#${lbl.name}${lbl.value ? "=" + lbl.value : ""}`;
        const del = document.createElement("button");
        del.type = "button";
        del.className = "tag-del";
        del.textContent = "×";
        del.setAttribute("aria-label", `移除标签 ${lbl.name}`);
        del.addEventListener("click", async () => {
            try {
                await apiJson("DELETE", `/api/notes/${encodeURIComponent(noteId)}/attributes/${encodeURIComponent(lbl.attributeId)}`);
                await loadTree();
                renderNoteTags(noteId);
            } catch (err) {
                showToast(`移除标签失败：${err.message}`);
            }
        });
        chip.append(txt, del);
        wrap.appendChild(chip);
    }
}

async function refreshRightPaneInsights(noteId) {
    const kv = document.getElementById("note-info-kv");
    const blWrap = document.getElementById("note-backlinks-wrap");
    if (!kv || !noteId) return;
    try {
        const resp = await fetch(`/api/dopame/note-insights?noteId=${encodeURIComponent(noteId)}`, { cache: "no-store" });
        const ins = await resp.json();
        if (!ins.ok || state.activeNoteId !== noteId) return;
        state.activeInsights = ins;
        kv.innerHTML = `
            <div class="kv-row"><span>类型</span><strong>${escapeHtml(ins.type)}</strong></div>
            <div class="kv-row"><span>字数</span><strong>${ins.wordCount}</strong></div>
            <div class="kv-row"><span>预计阅读</span><strong>${ins.readingMinutes} 分钟</strong></div>
            <div class="kv-row"><span>修订版本</span><strong>${ins.revisionCount}</strong></div>
            <div class="kv-row"><span>子笔记数</span><strong>${(ins.children || []).length}</strong></div>
            <div class="kv-row"><span>更新于</span><span>${escapeHtml((ins.dateModified || "").slice(0, 16))}</span></div>
        `;
        if (blWrap) {
            blWrap.innerHTML = "";
            if (!(ins.backlinks || []).length) {
                blWrap.innerHTML = `<span class="muted">暂无反链</span>`;
            } else {
                for (const b of ins.backlinks) {
                    const btn = document.createElement("button");
                    btn.type = "button";
                    btn.className = "tag-chip";
                    btn.style.cursor = "pointer";
                    btn.textContent = `↗ ${b.title}`;
                    btn.addEventListener("click", () => openNote(b.noteId));
                    blWrap.appendChild(btn);
                }
            }
        }
    } catch {
        // ignore
    }
}

// ============================================================
// Reusable In-Page Modal Engine (Zero window.prompt / confirm)
// ============================================================
function closeModal() {
    const existing = document.getElementById("app-modal");
    if (existing) existing.remove();
}

function openModal(title, renderBodyFn, footerButtons = []) {
    closeModal();
    const backdrop = document.createElement("div");
    backdrop.id = "app-modal";
    backdrop.className = "modal-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");

    const card = document.createElement("div");
    card.className = "modal-card";

    const header = document.createElement("div");
    header.className = "modal-header";
    const h3 = document.createElement("h3");
    h3.className = "modal-title";
    h3.textContent = title;
    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "btn btn-sm";
    closeBtn.textContent = "关闭 ✕";
    closeBtn.setAttribute("aria-label", "关闭弹窗");
    closeBtn.addEventListener("click", closeModal);
    header.append(h3, closeBtn);

    const body = document.createElement("div");
    body.className = "modal-body";
    renderBodyFn(body);

    card.append(header, body);

    if (footerButtons.length > 0) {
        const footer = document.createElement("div");
        footer.className = "modal-footer";
        for (const fb of footerButtons) {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = fb.cls || "btn";
            btn.textContent = fb.label;
            btn.addEventListener("click", () => fb.onClick(body));
            footer.appendChild(btn);
        }
        card.appendChild(footer);
    }

    backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal();
    });

    backdrop.appendChild(card);
    document.body.appendChild(backdrop);
}

// ============================================================
// Core Editor Modals (Code Block, Link, Move Note, Delete, Revisions)
// ============================================================
function openCodeBlockModal() {
    openModal(
        "插入代码块",
        (body) => {
            body.innerHTML = `
                <label class="field-label" for="cb-lang">编程语言</label>
                <select id="cb-lang" class="select-input" aria-label="代码块语言">
                    <option value="javascript">JavaScript</option>
                    <option value="typescript">TypeScript</option>
                    <option value="python">Python</option>
                    <option value="bash">Bash / Shell</option>
                    <option value="sql">SQL</option>
                    <option value="json">JSON</option>
                    <option value="html">HTML / CSS</option>
                    <option value="plaintext">Plain Text</option>
                </select>
                <label class="field-label" for="cb-code">代码内容</label>
                <textarea id="cb-code" class="text-area" style="font-family:var(--font-mono);min-height:160px;" placeholder="在此粘贴或输入代码..." aria-label="代码内容"></textarea>
            `;
            setTimeout(() => body.querySelector("#cb-code").focus(), 20);
        },
        [
            { label: "取消", cls: "btn", onClick: closeModal },
            {
                label: "插入代码块",
                cls: "btn btn-primary",
                onClick: (body) => {
                    const lang = body.querySelector("#cb-lang").value;
                    const code = body.querySelector("#cb-code").value;
                    if (!code.trim()) {
                        showToast("请输入代码内容");
                        return;
                    }
                    const html = `<pre><code class="language-${escapeHtml(lang)}">${escapeHtml(code)}</code></pre><p><br></p>`;
                    closeModal();
                    insertHtmlIntoEditor(html);
                }
            }
        ]
    );
}

function openLinkModal() {
    openModal(
        "插入链接",
        (body) => {
            body.innerHTML = `
                <label class="field-label" for="lnk-text">显示文本</label>
                <input id="lnk-text" type="text" class="text-input" placeholder="链接标题" aria-label="链接显示文本" />
                <label class="field-label" for="lnk-url">链接地址 (URL)</label>
                <input id="lnk-url" type="url" class="text-input" placeholder="https://example.com" aria-label="链接地址" />
            `;
            setTimeout(() => body.querySelector("#lnk-url").focus(), 20);
        },
        [
            { label: "取消", cls: "btn", onClick: closeModal },
            {
                label: "插入",
                cls: "btn btn-primary",
                onClick: (body) => {
                    const url = body.querySelector("#lnk-url").value.trim();
                    const text = body.querySelector("#lnk-text").value.trim() || url;
                    if (!url) return;
                    closeModal();
                    insertHtmlIntoEditor(`<a href="${escapeHtml(url)}" target="_blank" rel="noopener">${escapeHtml(text)}</a>`);
                }
            }
        ]
    );
}

function openMoveNoteModal(noteId) {
    if (!noteId || noteId === "root") {
        showToast("根节点无法移动");
        return;
    }
    const branch = state.branchByNoteId[noteId];
    if (!branch) return;
    const note = state.notes[noteId];

    const candidates = Object.values(state.notes)
        .filter((n) => n && !n.noteId.startsWith("_") && n.noteId !== noteId && !isDescendant(n.noteId, noteId))
        .sort((a, b) => (a.noteId === "root" ? -1 : b.noteId === "root" ? 1 : (a.title || "").localeCompare(b.title || "")));

    openModal(
        `移动笔记「${note?.title || noteId}」`,
        (body) => {
            body.innerHTML = `
                <p class="muted" style="margin-top:0;">选择新的父节点（也可以直接在左侧笔记树中拖动调整层级）：</p>
                <select id="move-target-select" class="select-input" aria-label="目标父节点">
                    ${candidates.map((c) => `<option value="${escapeHtml(c.noteId)}">${escapeHtml(c.title || "(无标题)")} (${escapeHtml(c.noteId)})</option>`).join("")}
                </select>
            `;
        },
        [
            { label: "取消", cls: "btn", onClick: closeModal },
            {
                label: "确认移动",
                cls: "btn btn-primary",
                onClick: async (body) => {
                    const targetId = body.querySelector("#move-target-select").value;
                    try {
                        await moveBranchToParent(branch.branchId, targetId);
                        closeModal();
                        showToast(`已移动到「${state.notes[targetId]?.title || targetId}」下`);
                    } catch (err) {
                        showToast(`移动失败：${err.message}`);
                    }
                }
            }
        ]
    );
}

function openDeleteConfirmModal(noteId) {
    if (!noteId || noteId === "root") {
        showToast("不能删除根节点");
        return;
    }
    const note = state.notes[noteId];
    openModal(
        "确认删除笔记",
        (body) => {
            body.innerHTML = `<p>确定要删除笔记 <strong>${escapeHtml(note?.title || noteId)}</strong> 吗？</p>`;
        },
        [
            { label: "取消", cls: "btn", onClick: closeModal },
            {
                label: "确认删除",
                cls: "btn btn-danger",
                onClick: async () => {
                    closeModal();
                    try {
                        await deleteNoteById(noteId);
                    } catch (err) {
                        showToast(`删除失败：${err.message}`);
                    }
                }
            }
        ]
    );
}

async function openRevisionsModal() {
    const noteId = state.activeNoteId;
    if (!noteId) return;
    await flushPendingSave();

    openModal("笔记修订历史 (Revisions)", (body) => {
        body.innerHTML = `<p class="muted">正在加载修订历史...</p>`;
    });

    try {
        const revs = await apiJson("GET", `/api/notes/${encodeURIComponent(noteId)}/revisions`);
        let selectedRevId = revs[0]?.revisionId || null;

        openModal(`笔记修订历史 · ${state.notes[noteId]?.title || noteId}`, (body) => {
            if (!Array.isArray(revs) || revs.length === 0) {
                body.innerHTML = `
                    <p class="muted">当前笔记还没有修订快照。点击工具栏「💾 保存修订」即可立即创建历史快照，之后修改内容时可随时查看和恢复旧版本。</p>
                    <button type="button" id="rev-create-now" class="btn btn-primary">立即创建首个修订快照</button>
                `;
                body.querySelector("#rev-create-now").addEventListener("click", async () => {
                    await apiJson("POST", `/api/notes/${encodeURIComponent(noteId)}/revision`);
                    showToast("已创建修订快照");
                    openRevisionsModal();
                });
                return;
            }

            body.innerHTML = `
                <div class="rev-layout">
                    <div class="rev-list" id="rev-list"></div>
                    <div>
                        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                            <span class="muted" id="rev-meta">选择左侧版本预览</span>
                            <button type="button" id="rev-restore-btn" class="btn btn-primary btn-sm">恢复此版本 (Restore)</button>
                        </div>
                        <div class="rev-preview note-editor" id="rev-preview" style="min-height:280px;"></div>
                    </div>
                </div>
            `;

            const listEl = body.querySelector("#rev-list");
            const previewEl = body.querySelector("#rev-preview");
            const metaEl = body.querySelector("#rev-meta");

            const loadPreview = async (rev) => {
                selectedRevId = rev.revisionId;
                for (const item of listEl.querySelectorAll(".rev-item")) {
                    item.classList.toggle("active", item.dataset.revId === selectedRevId);
                }
                metaEl.textContent = `版本 ${rev.revisionId} · ${(rev.dateLastEdited || rev.dateCreated || "").slice(0, 19)}`;
                previewEl.innerHTML = `<p class="muted">加载预览...</p>`;
                try {
                    const blob = await apiJson("GET", `/api/revisions/${encodeURIComponent(rev.revisionId)}/blob`);
                    previewEl.innerHTML = normalizeNoteHtmlForDisplay(blob?.content || "<em>(空内容)</em>");
                } catch (err) {
                    previewEl.innerHTML = `<p class="muted">预览失败：${escapeHtml(err.message)}</p>`;
                }
            };

            for (const rev of revs) {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = "rev-item";
                btn.dataset.revId = rev.revisionId;
                btn.innerHTML = `
                    <div style="font-weight:600;">${escapeHtml(rev.title || "(无标题)")}</div>
                    <div class="muted">${escapeHtml((rev.dateLastEdited || rev.dateCreated || "").slice(0, 19))}</div>
                `;
                btn.addEventListener("click", () => loadPreview(rev));
                listEl.appendChild(btn);
            }

            body.querySelector("#rev-restore-btn").addEventListener("click", async () => {
                if (!selectedRevId) return;
                try {
                    await apiJson("POST", `/api/revisions/${encodeURIComponent(selectedRevId)}/restore`);
                    closeModal();
                    await loadTree();
                    await openNote(noteId);
                    showToast("已恢复到选定历史版本");
                } catch (err) {
                    showToast(`恢复失败：${err.message}`);
                }
            });

            if (revs[0]) loadPreview(revs[0]);
        });
    } catch (err) {
        openModal("笔记修订历史", (body) => {
            body.innerHTML = `<div class="error-banner">加载失败：${escapeHtml(err.message)}</div>`;
        });
    }
}

// ============================================================
// 4 New Features Modals
// ============================================================
async function openAnalyticsModal() {
    openModal("知识库统计与健康仪表盘", (b) => { b.innerHTML = `<p class="muted">正在统计知识库数据...</p>`; });
    try {
        const resp = await fetch("/api/dopame/analytics", { cache: "no-store" });
        const data = await resp.json();
        openModal("知识库统计与健康仪表盘", (body) => {
            const tagsHtml = (data.topTags || []).length
                ? data.topTags.map((t) => `<span class="tag-chip">#${escapeHtml(t.name)} (${t.cnt})</span>`).join("")
                : `<span class="muted">暂无标签</span>`;
            body.innerHTML = `
                <div class="stats-grid">
                    <div class="stat-card"><div class="stat-val">${data.totalNotes}</div><div class="stat-lbl">笔记总数</div></div>
                    <div class="stat-card"><div class="stat-val">${data.totalWords}</div><div class="stat-lbl">估算总字数</div></div>
                    <div class="stat-card"><div class="stat-val">${data.revisionCount}</div><div class="stat-lbl">历史修订版本</div></div>
                    <div class="stat-card"><div class="stat-val">${data.attachmentCount}</div><div class="stat-lbl">图片与附件</div></div>
                </div>
                <h4 class="panel-section-title">热门标签分布</h4>
                <div class="tag-wrap" style="margin-bottom:14px;">${tagsHtml}</div>
                <h4 class="panel-section-title">最近更新笔记</h4>
                <div id="an-recent"></div>
                <h4 class="panel-section-title" style="margin-top:14px;">空白待完善笔记 (${(data.emptyNotes || []).length})</h4>
                <div id="an-empty"></div>
            `;
            const recentEl = body.querySelector("#an-recent");
            for (const n of data.recentNotes || []) {
                const row = document.createElement("div");
                row.className = "card-row";
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = "outline-btn";
                btn.style.fontWeight = "600";
                btn.textContent = `${noteTypeIcon(n.type)} ${n.title}`;
                btn.addEventListener("click", () => {
                    closeModal();
                    openNote(n.noteId);
                });
                const dt = document.createElement("span");
                dt.className = "muted";
                dt.textContent = (n.dateModified || "").slice(0, 16);
                row.append(btn, dt);
                recentEl.appendChild(row);
            }
            const emptyEl = body.querySelector("#an-empty");
            if (!(data.emptyNotes || []).length) {
                emptyEl.innerHTML = `<p class="muted">当前没有空白文本笔记。</p>`;
            } else {
                for (const n of data.emptyNotes) {
                    const row = document.createElement("div");
                    row.className = "card-row";
                    const btn = document.createElement("button");
                    btn.type = "button";
                    btn.className = "outline-btn";
                    btn.textContent = n.title;
                    btn.addEventListener("click", () => {
                        closeModal();
                        openNote(n.noteId);
                    });
                    row.appendChild(btn);
                    emptyEl.appendChild(row);
                }
            }
        });
    } catch (err) {
        openModal("知识库统计与健康仪表盘", (b) => { b.innerHTML = `<div class="error-banner">${escapeHtml(err.message)}</div>`; });
    }
}

async function openTemplatesModal() {
    openModal("智能笔记模板中心", (b) => { b.innerHTML = `<p class="muted">正在加载模板...</p>`; });
    try {
        const resp = await fetch("/api/dopame/templates", { cache: "no-store" });
        const data = await resp.json();
        const templates = data.templates || [];
        const activeParent = state.activeNoteId || "root";

        openModal("智能笔记模板中心", (body) => {
            body.innerHTML = `
                <label class="field-label" for="tpl-title">新笔记标题（留空将使用模板默认名称 + 今日日期）</label>
                <input id="tpl-title" type="text" class="text-input" placeholder="例如：2026-12-05 项目周会" aria-label="新笔记标题" />
                <p class="muted">将创建在当前节点「${escapeHtml(state.notes[activeParent]?.title || activeParent)}」下</p>
                <div id="tpl-list"></div>
                <hr style="border:none;border-top:1px solid var(--border);margin:14px 0;" />
                <h4 class="panel-section-title">保存自定义模板（持久化到应用数据目录）</h4>
                <input id="custom-tpl-name" type="text" class="text-input" style="margin-bottom:8px;" placeholder="自定义模板名称" aria-label="自定义模板名称" />
                <textarea id="custom-tpl-content" class="text-area" style="margin-bottom:8px;" placeholder="支持 HTML 或纯文本，支持 {{date}} 和 {{title}} 占位符" aria-label="自定义模板正文"></textarea>
                <button type="button" id="save-custom-tpl" class="btn btn-primary">保存为自定义模板</button>
            `;

            const listEl = body.querySelector("#tpl-list");
            for (const tpl of templates) {
                const row = document.createElement("div");
                row.className = "card-row";
                const left = document.createElement("div");
                left.innerHTML = `
                    <div><strong>${escapeHtml(tpl.name)}</strong> <span class="tag-chip">${escapeHtml(tpl.category)}</span></div>
                    <div class="muted">${escapeHtml(tpl.description)}</div>
                `;
                const right = document.createElement("div");
                right.style.display = "flex";
                right.style.gap = "6px";

                const useBtn = document.createElement("button");
                useBtn.type = "button";
                useBtn.className = "btn btn-primary btn-sm";
                useBtn.textContent = "一键创建";
                useBtn.addEventListener("click", async () => {
                    const customTitle = body.querySelector("#tpl-title").value.trim();
                    const finalTitle = customTitle || `${tpl.name.split(" ")[0]} - ${formatToday()}`;
                    useBtn.disabled = true;
                    try {
                        const created = await createNoteRecord({
                            title: finalTitle,
                            parentNoteId: activeParent,
                            templateId: tpl.id
                        });
                        closeModal();
                        if (created.noteId) await openNote(created.noteId);
                        showToast(`已使用模板创建：${created.title}`);
                    } catch (err) {
                        showToast(`创建失败：${err.message}`);
                        useBtn.disabled = false;
                    }
                });
                right.appendChild(useBtn);

                if (!tpl.builtin) {
                    const delBtn = document.createElement("button");
                    delBtn.type = "button";
                    delBtn.className = "btn btn-sm";
                    delBtn.textContent = "删除";
                    delBtn.addEventListener("click", async () => {
                        await fetch(`/api/dopame/templates?id=${encodeURIComponent(tpl.id)}`, { method: "DELETE" });
                        showToast("已删除自定义模板");
                        openTemplatesModal();
                    });
                    right.appendChild(delBtn);
                }

                row.append(left, right);
                listEl.appendChild(row);
            }

            body.querySelector("#save-custom-tpl").addEventListener("click", async () => {
                const name = body.querySelector("#custom-tpl-name").value.trim();
                const content = body.querySelector("#custom-tpl-content").value.trim();
                if (!name || !content) {
                    showToast("请填写自定义模板名称和内容");
                    return;
                }
                const r = await fetch("/api/dopame/templates", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ name, content })
                });
                if (r.ok) {
                    showToast(`已保存自定义模板：${name}`);
                    openTemplatesModal();
                }
            });
        });
    } catch (err) {
        openModal("智能笔记模板中心", (b) => { b.innerHTML = `<div class="error-banner">${escapeHtml(err.message)}</div>`; });
    }
}

function openQuickCaptureModal() {
    openModal(
        "快速剪藏收件箱 (Quick Capture · Ctrl+Shift+K)",
        (body) => {
            body.innerHTML = `
                <p class="muted" style="margin-top:0;">无需离开当前笔记，快速将想法与摘录带时间戳追加到 <code>Quick Capture Inbox</code>。</p>
                <textarea id="qc-text" class="text-area" style="margin-bottom:8px;" placeholder="输入想法、摘录或待办事项..." aria-label="快速剪藏内容"></textarea>
                <input id="qc-tag" type="text" class="text-input" placeholder="可选标签（例如 idea、todo）" aria-label="快速剪藏标签" />
            `;
            setTimeout(() => body.querySelector("#qc-text").focus(), 20);
        },
        [
            { label: "取消", cls: "btn", onClick: closeModal },
            {
                label: "写入收件箱",
                cls: "btn btn-primary",
                onClick: async (body) => {
                    const text = body.querySelector("#qc-text").value.trim();
                    const tag = body.querySelector("#qc-tag").value.trim();
                    if (!text) {
                        showToast("请输入要剪藏的内容");
                        return;
                    }
                    try {
                        const res = await quickCaptureEntry({ text, tag });
                        closeModal();
                        showToast(`已写入 Quick Capture Inbox (${res.timestamp})`);
                    } catch (err) {
                        showToast(`写入失败：${err.message}`);
                    }
                }
            }
        ]
    );
}

async function openExportInsightsModal() {
    const noteId = state.activeNoteId || "root";
    await flushPendingSave();
    openModal("笔记洞察与 Markdown 导出", (b) => { b.innerHTML = `<p class="muted">正在生成 Markdown...</p>`; });
    try {
        const [insResp, expResp] = await Promise.all([
            fetch(`/api/dopame/note-insights?noteId=${encodeURIComponent(noteId)}`, { cache: "no-store" }),
            fetch(`/api/dopame/export-md?noteId=${encodeURIComponent(noteId)}&includeChildren=true`, { cache: "no-store" })
        ]);
        const ins = await insResp.json();
        const exp = await expResp.json();

        openModal(`笔记洞察与导出 · ${ins.title || noteId}`, (body) => {
            body.innerHTML = `
                <div class="stats-grid">
                    <div class="stat-card"><div class="stat-val">${ins.wordCount || 0}</div><div class="stat-lbl">本篇字数</div></div>
                    <div class="stat-card"><div class="stat-val">${ins.readingMinutes || 1} min</div><div class="stat-lbl">预计阅读</div></div>
                    <div class="stat-card"><div class="stat-val">${ins.revisionCount || 0}</div><div class="stat-lbl">修订历史数</div></div>
                    <div class="stat-card"><div class="stat-val">${exp.noteCount || 1}</div><div class="stat-lbl">导出包含笔记数</div></div>
                </div>
                <div style="display:flex;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
                    <button type="button" id="exp-copy-btn" class="btn btn-primary btn-sm">复制 Markdown</button>
                    <a class="btn btn-sm" style="text-decoration:none;" href="/api/dopame/export-md?noteId=${encodeURIComponent(noteId)}&includeChildren=true&download=1" download>下载当前分支 .md</a>
                    <a class="btn btn-sm" style="text-decoration:none;" href="/api/dopame/export-md?noteId=root&includeChildren=true&download=1" download>下载整库 .md</a>
                </div>
                <pre class="md-pre" id="exp-md-pre"></pre>
            `;
            body.querySelector("#exp-md-pre").textContent = exp.markdown || "";
            body.querySelector("#exp-copy-btn").addEventListener("click", async () => {
                try {
                    await navigator.clipboard.writeText(exp.markdown || "");
                    showToast("已复制 Markdown 到剪贴板");
                } catch {
                    showToast("复制失败，请点击下载按钮");
                }
            });
        });
    } catch (err) {
        openModal("笔记洞察与 Markdown 导出", (b) => { b.innerHTML = `<div class="error-banner">${escapeHtml(err.message)}</div>`; });
    }
}

// ============================================================
// Supervisor AI Actions (acde:actions)
// ============================================================
async function registerAcdeActions() {
    let actionsApi = null;
    try {
        const mod = await import("acde:actions");
        actionsApi = mod.actions || mod.default;
    } catch {
        return;
    }
    if (!actionsApi || typeof actionsApi.handle !== "function") return;

    actionsApi.handle("get_status", async () => {
        try {
            const resp = await fetch("/api/dopame/status", { cache: "no-store" });
            const data = await resp.json();
            return {
                ok: true,
                output: {
                    ...data,
                    loggedIn: Boolean(state.boot?.loggedIn),
                    activeNoteId: state.activeNoteId
                }
            };
        } catch (err) {
            return { error: { code: "status_failed", message: String(err?.message || err) } };
        }
    });

    actionsApi.handle("search_notes", async (args) => {
        try {
            const query = String(args?.query || "");
            const limit = Number(args?.limit || 20);
            const resp = await fetch(`/api/dopame/search?q=${encodeURIComponent(query)}&limit=${limit}`, { cache: "no-store" });
            const data = await resp.json();
            return { ok: true, output: data };
        } catch (err) {
            return { error: { code: "search_failed", message: String(err?.message || err) } };
        }
    });

    actionsApi.handle("get_note", async (args) => {
        try {
            const noteId = String(args?.noteId || state.activeNoteId || "root");
            const resp = await fetch(`/api/dopame/note-insights?noteId=${encodeURIComponent(noteId)}`, { cache: "no-store" });
            const data = await resp.json();
            if (!resp.ok || data.ok === false) {
                return { error: { code: "not_found", message: data.error || "Note not found" } };
            }
            return { ok: true, output: data };
        } catch (err) {
            return { error: { code: "get_note_failed", message: String(err?.message || err) } };
        }
    });

    actionsApi.handle("create_note", async (args) => {
        try {
            const title = String(args?.title || "").trim();
            if (!title) return { error: { code: "invalid_args", message: "title is required" } };
            const res = await createNoteRecord({
                title,
                content: args?.content ? String(args.content) : "",
                parentNoteId: args?.parentNoteId ? String(args.parentNoteId) : "root",
                type: args?.type ? String(args.type) : "text",
                templateId: args?.templateId ? String(args.templateId) : "",
                tags: Array.isArray(args?.tags) ? args.tags : []
            });
            return { ok: true, output: res };
        } catch (err) {
            return { error: { code: "create_note_failed", message: String(err?.message || err) } };
        }
    });

    actionsApi.handle("update_note", async (args) => {
        try {
            const noteId = String(args?.noteId || "").trim();
            if (!noteId) return { error: { code: "invalid_args", message: "noteId is required" } };
            const res = await updateNoteRecord({
                noteId,
                title: args?.title,
                content: args?.content,
                append: Boolean(args?.append)
            });
            return { ok: true, output: res };
        } catch (err) {
            return { error: { code: "update_note_failed", message: String(err?.message || err) } };
        }
    });

    actionsApi.handle("get_vault_analytics", async () => {
        try {
            const resp = await fetch("/api/dopame/analytics", { cache: "no-store" });
            const data = await resp.json();
            return { ok: true, output: data };
        } catch (err) {
            return { error: { code: "analytics_failed", message: String(err?.message || err) } };
        }
    });

    actionsApi.handle("export_markdown", async (args) => {
        try {
            const noteId = String(args?.noteId || state.activeNoteId || "root");
            const includeChildren = args?.includeChildren !== false;
            const resp = await fetch(`/api/dopame/export-md?noteId=${encodeURIComponent(noteId)}&includeChildren=${includeChildren}`, { cache: "no-store" });
            const data = await resp.json();
            if (!resp.ok || data.ok === false) {
                return { error: { code: "export_failed", message: data.error || "Export failed" } };
            }
            return { ok: true, output: data };
        } catch (err) {
            return { error: { code: "export_failed", message: String(err?.message || err) } };
        }
    });

    actionsApi.handle("quick_capture", async (args) => {
        try {
            const text = String(args?.text || "").trim();
            if (!text) return { error: { code: "invalid_args", message: "text is required" } };
            const res = await quickCaptureEntry({ text, tag: args?.tag ? String(args.tag) : "" });
            return { ok: true, output: res };
        } catch (err) {
            return { error: { code: "quick_capture_failed", message: String(err?.message || err) } };
        }
    });

    actionsApi.handle("switch_ui_mode", async (args) => {
        const mode = String(args?.mode || "dopame").toLowerCase();
        if (mode !== "dopame" && mode !== "classic") {
            return { error: { code: "invalid_args", message: "mode must be 'dopame' or 'classic'" } };
        }
        await fetch("/api/dopame/prepare-switch", { method: "POST" }).catch(() => {});
        localStorage.setItem("trilium_ui_mode", mode);
        if (mode === "classic") {
            setTimeout(() => { window.location.href = "/classic.html"; }, 30);
        }
        return { ok: true, output: { mode, url: mode === "classic" ? "/classic.html" : "/?mode=dopame" } };
    });
}

// ============================================================
// Global Listeners & App Bootstrap
// ============================================================
globalImageInput.addEventListener("change", () => {
    const file = globalImageInput.files?.[0];
    if (file) uploadAndInsertImage(file);
});

document.addEventListener("click", (e) => {
    if (state.menuOpen && !e.target.closest("#main-dropdown-menu") && !e.target.closest("#btn-menu")) {
        closeDropdownMenu();
    }
});

window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closeModal();
        closeDropdownMenu();
    }
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "k") {
        if (state.boot?.loggedIn) {
            e.preventDefault();
            openQuickCaptureModal();
        }
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        if (state.boot?.loggedIn) {
            e.preventDefault();
            flushPendingSave().then(() => showToast("已保存"));
        }
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "f") {
        const inp = document.getElementById("quick-search-input");
        if (inp) {
            e.preventDefault();
            inp.focus();
            inp.select();
        }
    }
});

window.addEventListener("beforeunload", () => {
    flushPendingSave();
});

function renderByBootState() {
    const boot = state.boot;
    if (!boot) return;
    if (!boot.dbInitialized) {
        renderSetupScreen();
    } else if (boot.passwordSet === false) {
        renderSetPasswordScreen();
    } else if (!boot.loggedIn) {
        renderLoginScreen();
    } else {
        renderWorkspaceShell();
    }
}

async function bootApp() {
    const params = new URLSearchParams(window.location.search);
    const forcedMode = params.get("mode");
    if (forcedMode === "dopame") {
        localStorage.setItem("trilium_ui_mode", "dopame");
        try { history.replaceState(null, "", "/"); } catch {}
    } else if (forcedMode === "classic") {
        localStorage.setItem("trilium_ui_mode", "classic");
    }

    registerAcdeActions();
    try {
        await fetchBootstrap(25);
        if (state.boot?.dbInitialized && state.boot?.loggedIn && localStorage.getItem("trilium_ui_mode") === "classic") {
            await fetch("/api/dopame/prepare-switch", { method: "POST" }).catch(() => {});
            window.location.replace("/classic.html");
            return;
        }
        renderByBootState();
    } catch (err) {
        appEl.innerHTML = `
            <div class="auth-screen">
                <div class="auth-card">
                    <h2 class="auth-title">启动失败</h2>
                    <div class="error-banner">${escapeHtml(err.message)}</div>
                    <button type="button" class="btn btn-primary btn-full" id="btn-retry-boot">重试连接</button>
                </div>
            </div>
        `;
        document.getElementById("btn-retry-boot").addEventListener("click", bootApp);
    }
}

bootApp();
