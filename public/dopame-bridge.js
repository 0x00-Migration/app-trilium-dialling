let csrfTokenCache = null;
let uiLangCache = (() => {
    try {
        const saved = localStorage.getItem("dopame_trilium_lang");
        if (saved === "zh" || saved === "en") return saved;
    } catch {}
    const hl = (document.documentElement?.lang || "").toLowerCase();
    return hl.startsWith("zh") || hl === "cn" || hl === "tw" ? "zh" : "en";
})();

const TRILIUM_I18N = {
    en: {
        close: "Close",
        closeModalAria: "Close dialog",
        loading: "Loading...",
        loadFailed: "Load failed: {msg}",
        pleaseInit: "Please complete initial setup and log in first.",
        analyticsTitle: "Vault Analytics",
        analyticsBtnTitle: "Vault Analytics",
        totalNotes: "Total Notes",
        wordCount: "Words",
        revisions: "Revisions",
        attachments: "Attachments",
        topTags: "Top Tags",
        noTags: "No tags yet",
        recentUpdates: "Recent Updates",
        emptyNotes: "Empty Notes ({n})",
        noEmptyNotes: "No empty text notes",
        templatesTitle: "Note Templates",
        templatesBtnTitle: "Note Templates",
        newNoteTitleLabel: "New Note Title",
        newNoteTitlePlaceholder: "Leave blank to use Template Name + Date",
        parentNoteLabel: "Parent note:",
        createNoteBtn: "Create Note",
        creating: "Creating...",
        createdToast: "Created: {title}",
        createFailedToast: "Create failed: {msg}",
        deleteBtn: "Delete",
        deletedTplToast: "Template deleted",
        deleteFailedToast: "Delete failed: {msg}",
        newCustomTpl: "Create Custom Template",
        customTplNamePh: "Template name, e.g. Weekly Sync",
        customTplContentPh: "Supports HTML or plain text with {{date}} and {{title}}",
        saveTplBtn: "Save Template",
        saving: "Saving...",
        fillTplFieldsToast: "Please enter template name and content",
        savedTplToast: "Saved template: {name}",
        saveFailedToast: "Save failed",
        saveFailedMsgToast: "Save failed: {msg}",
        quickCaptureTitle: "Quick Capture Inbox",
        quickCaptureBtnTitle: "Quick Capture Inbox (Ctrl+Shift+K)",
        quickCaptureHint: "Appends timestamped entries to <code>Quick Capture Inbox</code> (shortcut <code>Ctrl+Shift+K</code>).",
        quickCaptureTextPh: "Write a quick note, quote, or to-do...",
        quickCaptureTagPh: "Optional tag (e.g. idea, todo)",
        quickCaptureSubmit: "Add to Inbox",
        quickCaptureWriting: "Saving...",
        quickCaptureEmptyToast: "Please enter some text",
        quickCaptureDoneToast: "Saved to Quick Capture Inbox ({ts})",
        quickCaptureFailToast: "Save failed: {msg}",
        exportTitle: "Note Insights & Export",
        exportBtnTitle: "Note Insights & Markdown Export",
        exportTitleWithNote: "Export · {title}",
        exportReadErr: "Unable to read current note: {msg}",
        unknownErr: "Unknown error",
        thisNoteWords: "Words",
        readingTime: "Reading Time",
        revHistory: "Revisions",
        childNotes: "Child Notes",
        tags: "Tags",
        noTagsShort: "No tags",
        backlinks: "Backlinks",
        noBacklinks: "No backlinks",
        mdPreviewTitle: "Markdown Preview (with YAML Frontmatter, {n} note(s))",
        copyMd: "Copy Markdown",
        downloadBranchMd: "Download Branch .md",
        downloadVaultMd: "Download Full Vault .md",
        copiedToast: "Copied to clipboard",
        copyFailedToast: "Copy failed, please use the download button",
        langSwitchLabel: "中",
        langSwitchTitle: "Switch to Simplified Chinese (切换为简体中文)",
        langSwitchingToast: "Switching language...",
        langSwitchFailToast: "Language switch failed: {msg}",
        enterVaultPw: "Please enter your vault password",
        setPw: "Please set a password",
        pwMismatch: "Passwords do not match",
        submitFailed: "Submit failed: {msg}"
    },
    zh: {
        close: "关闭",
        closeModalAria: "关闭弹窗",
        loading: "加载中...",
        loadFailed: "加载失败：{msg}",
        pleaseInit: "请先完成初始化并登录。",
        analyticsTitle: "笔记库统计",
        analyticsBtnTitle: "笔记库统计",
        totalNotes: "笔记总数",
        wordCount: "字数统计",
        revisions: "修订版本",
        attachments: "附件数",
        topTags: "常用标签",
        noTags: "暂无标签",
        recentUpdates: "最近更新",
        emptyNotes: "空白笔记 ({n})",
        noEmptyNotes: "暂无空白文本笔记",
        templatesTitle: "笔记模板",
        templatesBtnTitle: "笔记模板",
        newNoteTitleLabel: "新笔记标题",
        newNoteTitlePlaceholder: "留空则使用模板名 + 日期",
        parentNoteLabel: "父节点：",
        createNoteBtn: "新建笔记",
        creating: "创建中...",
        createdToast: "已创建：{title}",
        createFailedToast: "创建失败：{msg}",
        deleteBtn: "删除",
        deletedTplToast: "已删除模板",
        deleteFailedToast: "删除失败：{msg}",
        newCustomTpl: "新建自定义模板",
        customTplNamePh: "模板名称，例如：周会记录",
        customTplContentPh: "支持 HTML 或纯文本，可使用 {{date}} 和 {{title}}",
        saveTplBtn: "保存模板",
        saving: "保存中...",
        fillTplFieldsToast: "请填写模板名称和内容",
        savedTplToast: "已保存模板：{name}",
        saveFailedToast: "保存失败",
        saveFailedMsgToast: "保存失败：{msg}",
        quickCaptureTitle: "快速收件箱",
        quickCaptureBtnTitle: "快速收件箱 (Ctrl+Shift+K)",
        quickCaptureHint: "内容会附带时间追加到 <code>Quick Capture Inbox</code>（快捷键 <code>Ctrl+Shift+K</code>）。",
        quickCaptureTextPh: "输入备忘、摘录或待办...",
        quickCaptureTagPh: "可选标签（如 idea、todo）",
        quickCaptureSubmit: "写入收件箱",
        quickCaptureWriting: "写入中...",
        quickCaptureEmptyToast: "请输入内容",
        quickCaptureDoneToast: "已写入 Quick Capture Inbox ({ts})",
        quickCaptureFailToast: "写入失败：{msg}",
        exportTitle: "笔记信息与导出",
        exportBtnTitle: "笔记信息与 Markdown 导出",
        exportTitleWithNote: "笔记导出 · {title}",
        exportReadErr: "无法读取当前笔记：{msg}",
        unknownErr: "未知错误",
        thisNoteWords: "本篇字数",
        readingTime: "阅读时间",
        revHistory: "修订历史",
        childNotes: "子笔记",
        tags: "标签",
        noTagsShort: "无标签",
        backlinks: "反向链接",
        noBacklinks: "无反向引用",
        mdPreviewTitle: "Markdown 预览（含 YAML Frontmatter，共 {n} 篇）",
        copyMd: "复制 Markdown",
        downloadBranchMd: "下载当前分支 .md",
        downloadVaultMd: "下载整库 .md",
        copiedToast: "已复制到剪贴板",
        copyFailedToast: "复制失败，请使用下载按钮",
        langSwitchLabel: "EN",
        langSwitchTitle: "切换为英文 (Switch to English)",
        langSwitchingToast: "正在切换语言...",
        langSwitchFailToast: "切换语言失败：{msg}",
        enterVaultPw: "请输入知识库密码",
        setPw: "请设置密码",
        pwMismatch: "两次输入的密码不一致",
        submitFailed: "提交失败：{msg}"
    }
};

function getUiLang() {
    return uiLangCache === "zh" ? "zh" : "en";
}

function tr(key, vars = null) {
    const dict = TRILIUM_I18N[getUiLang()] || TRILIUM_I18N.en;
    let out = dict[key] ?? TRILIUM_I18N.en[key] ?? key;
    if (vars) {
        for (const [k, v] of Object.entries(vars)) {
            out = out.replace(new RegExp(`\\{${k}\\}`, "g"), String(v ?? ""));
        }
    }
    return out;
}

function setUiLang(lang) {
    const next = lang === "zh" ? "zh" : "en";
    uiLangCache = next;
    try { localStorage.setItem("dopame_trilium_lang", next); } catch {}
    refreshDockLabels();
}

function refreshDockLabels() {
    const map = [
        ["dopame-btn-analytics", "analyticsBtnTitle"],
        ["dopame-btn-templates", "templatesBtnTitle"],
        ["dopame-btn-capture", "quickCaptureBtnTitle"],
        ["dopame-btn-export", "exportBtnTitle"],
        ["dopame-btn-lang", "langSwitchTitle"]
    ];
    for (const [id, key] of map) {
        const el = document.getElementById(id);
        if (!el) continue;
        const txt = tr(key);
        el.title = txt;
        el.setAttribute("aria-label", txt);
    }
    const langSpan = document.querySelector("#dopame-btn-lang .dopame-launcher-lang-label");
    if (langSpan) langSpan.textContent = tr("langSwitchLabel");
    const closeBtn = document.getElementById("dopame-modal-close");
    if (closeBtn) {
        closeBtn.textContent = tr("close");
        closeBtn.setAttribute("aria-label", tr("closeModalAria"));
    }
}

async function toggleTriliumLanguage() {
    const targetLang = getUiLang() === "zh" ? "en" : "zh";
    const targetLocale = targetLang === "zh" ? "cn" : "en";
    showToast(tr("langSwitchingToast"));
    try {
        await triliumApi("PUT", `/api/options/locale/${encodeURIComponent(targetLocale)}`);
        setUiLang(targetLang);
        setTimeout(() => window.location.reload(), 120);
    } catch (err) {
        showToast(tr("langSwitchFailToast", { msg: err?.message || err }));
    }
}

async function getCsrfToken(forceRefresh = false) {
    if (!forceRefresh && csrfTokenCache) return csrfTokenCache;
    try {
        const resp = await fetch("/bootstrap", { cache: "no-store", credentials: "include" });
        if (resp.ok) {
            const data = await resp.json();
            if (data && data.options && typeof data.options.locale === "string") {
                const loc = data.options.locale.toLowerCase();
                setUiLang(loc === "cn" || loc === "tw" || loc.startsWith("zh") ? "zh" : "en");
            }
            if (data && data.csrfToken) {
                csrfTokenCache = data.csrfToken;
                return csrfTokenCache;
            }
        }
    } catch {
        // ignore when on setup/login page
    }
    return csrfTokenCache || "";
}

async function triliumApi(method, path, body = undefined, retryCsrf = true) {
    const token = await getCsrfToken(false);
    const headers = {
        "Content-Type": "application/json",
        "x-csrf-token": token
    };
    const resp = await fetch(path, {
        method,
        headers,
        credentials: "include",
        body: body !== undefined ? JSON.stringify(body) : undefined
    });
    if (resp.status === 403 && retryCsrf) {
        await getCsrfToken(true);
        return triliumApi(method, path, body, false);
    }
    const text = await resp.text();
    let parsed = text;
    try {
        parsed = text ? JSON.parse(text) : {};
    } catch {
        // plain text response
    }
    if (!resp.ok) {
        const msg = typeof parsed === "object" && parsed?.message ? parsed.message : `HTTP ${resp.status}: ${text.slice(0, 200)}`;
        throw new Error(msg);
    }
    return parsed;
}

function getActiveNoteIdFromHash() {
    const hash = window.location.hash || "";
    const cleaned = hash.replace(/^#/, "").split("?")[0];
    if (!cleaned) return "root";
    const parts = cleaned.split("/").filter(Boolean);
    return parts.length > 0 ? parts[parts.length - 1] : "root";
}

function navigateToNote(noteId) {
    if (!noteId) return;
    window.location.hash = `#root/${noteId}`;
}

function showToast(msg) {
    let toast = document.getElementById("dopame-toast");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "dopame-toast";
        toast.setAttribute("role", "status");
        toast.setAttribute("aria-live", "polite");
        document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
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

function escapeHtml(s) {
    return String(s ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function plainToHtmlIfNeeded(content) {
    if (!content) return "";
    if (/<[a-z][\s\S]*>/i.test(content)) return content;
    return content
        .split(/\n{2,}/)
        .map((p) => `<p>${escapeHtml(p).replace(/\n/g, "<br>")}</p>`)
        .join("");
}

async function createTriliumNote({ title, content = "", parentNoteId = "root", type = "text", templateId = "", tags = [] }) {
    let finalContent = content;
    let finalTags = Array.isArray(tags) ? [...tags] : [];

    if (templateId) {
        const tplResp = await fetch(`/api/dopame/templates?lang=${encodeURIComponent(getUiLang())}`, { cache: "no-store" });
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

    const created = await triliumApi("POST", `/api/notes/${encodeURIComponent(parentNoteId)}/children?target=into`, {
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
                await triliumApi("POST", `/api/notes/${encodeURIComponent(noteId)}/attributes`, {
                    type: "label",
                    name: cleanTag,
                    value: "",
                    isInheritable: false
                });
            } catch {
                // ignore duplicate/invalid tag
            }
        }
    }

    return {
        noteId,
        branchId: created?.branch?.branchId,
        title: created?.note?.title || title,
        parentNoteId,
        type
    };
}

async function updateTriliumNote({ noteId, title, content, append = false }) {
    if (title !== undefined && title !== null) {
        await triliumApi("PUT", `/api/notes/${encodeURIComponent(noteId)}/title`, { title: String(title) });
    }
    if (content !== undefined && content !== null) {
        let nextContent = plainToHtmlIfNeeded(String(content));
        if (append) {
            const insightsResp = await fetch(`/api/dopame/note-insights?noteId=${encodeURIComponent(noteId)}`, { cache: "no-store" });
            const insights = await insightsResp.json();
            const existing = insights?.contentHtml || "";
            nextContent = existing + nextContent;
        }
        await triliumApi("PUT", `/api/notes/${encodeURIComponent(noteId)}/data`, { content: nextContent });
    }
    return { noteId, updated: true };
}

async function quickCaptureEntry({ text, tag = "" }) {
    const searchResp = await fetch(`/api/dopame/search?q=${encodeURIComponent("Quick Capture Inbox")}&limit=5`, { cache: "no-store" });
    const searchJson = await searchResp.json();
    let inbox = (searchJson.results || []).find((r) => r.title === "Quick Capture Inbox");

    const tagBadge = tag ? ` <code>#${escapeHtml(tag.replace(/^#/, ""))}</code>` : "";
    const entryHtml = `<p><strong>[${formatNow()}]</strong>${tagBadge} ${escapeHtml(text)}</p>`;

    if (!inbox) {
        const created = await createTriliumNote({
            title: "Quick Capture Inbox",
            content: `<h2>${escapeHtml(tr("quickCaptureTitle"))}</h2>${entryHtml}`,
            parentNoteId: "root",
            type: "text",
            tags: ["inbox", "quick-capture"]
        });
        return { noteId: created.noteId, createdInbox: true, timestamp: formatNow() };
    }

    await updateTriliumNote({
        noteId: inbox.noteId,
        content: entryHtml,
        append: true
    });
    return { noteId: inbox.noteId, createdInbox: false, timestamp: formatNow() };
}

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
            const pathname = window.location.pathname;
            const loggedIn = data.initialized && !pathname.startsWith("/login") && !pathname.startsWith("/setup");
            return {
                ok: true,
                output: {
                    ...data,
                    loggedIn,
                    currentPath: pathname,
                    activeNoteId: loggedIn ? getActiveNoteIdFromHash() : null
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
            const noteId = String(args?.noteId || "root");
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
            if (!title) {
                return { error: { code: "invalid_args", message: "title is required" } };
            }
            const res = await createTriliumNote({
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
            if (!noteId) {
                return { error: { code: "invalid_args", message: "noteId is required" } };
            }
            const res = await updateTriliumNote({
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
            const noteId = String(args?.noteId || "root");
            const includeChildren = args?.includeChildren !== false;
            const resp = await fetch(
                `/api/dopame/export-md?noteId=${encodeURIComponent(noteId)}&includeChildren=${includeChildren}`,
                { cache: "no-store" }
            );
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
            if (!text) {
                return { error: { code: "invalid_args", message: "text is required" } };
            }
            const res = await quickCaptureEntry({ text, tag: args?.tag ? String(args.tag) : "" });
            return { ok: true, output: res };
        } catch (err) {
            return { error: { code: "quick_capture_failed", message: String(err?.message || err) } };
        }
    });
}

function applySemanticLabels() {
    const mappings = [
        [".note-title", "Note Title"],
        ["input.search-string", "Search Notes Input"],
        [".tree", "Note Tree"],
        [".ck-editor__editable", "Rich Text Note Editor"],
        ["button.create-note-button", "Create Child Note"],
        ["button.note-revisions-button", "Note Revisions History"]
    ];
    for (const [selector, label] of mappings) {
        const el = document.querySelector(selector);
        if (el && !el.getAttribute("aria-label")) {
            el.setAttribute("aria-label", label);
        }
    }
    for (const f of document.querySelectorAll('form[action="/login"], form[action="login"], form[action="/set-password"], form[action="set-password"]')) {
        if (!f.hasAttribute("novalidate")) f.setAttribute("novalidate", "");
    }
}

function ensureModal() {
    let backdrop = document.getElementById("dopame-modal-backdrop");
    if (!backdrop) {
        backdrop = document.createElement("div");
        backdrop.id = "dopame-modal-backdrop";
        backdrop.setAttribute("role", "dialog");
        backdrop.setAttribute("aria-modal", "true");
        backdrop.innerHTML = `
            <div class="dopame-modal">
                <div class="dopame-modal-header">
                    <h3 class="dopame-modal-title" id="dopame-modal-title"></h3>
                    <button type="button" class="dopame-modal-close" id="dopame-modal-close" aria-label="${escapeHtml(tr("closeModalAria"))}">${escapeHtml(tr("close"))}</button>
                </div>
                <div class="dopame-modal-body" id="dopame-modal-body"></div>
            </div>
        `;
        backdrop.addEventListener("click", (e) => {
            if (e.target === backdrop) closeModal();
        });
        document.body.appendChild(backdrop);
        document.getElementById("dopame-modal-close").addEventListener("click", closeModal);
    } else {
        const closeBtn = document.getElementById("dopame-modal-close");
        if (closeBtn) {
            closeBtn.textContent = tr("close");
            closeBtn.setAttribute("aria-label", tr("closeModalAria"));
        }
    }
    return backdrop;
}

let modalSessionId = 0;

function openModal(title, htmlOrRenderFn) {
    const sid = ++modalSessionId;
    const backdrop = ensureModal();
    document.getElementById("dopame-modal-title").textContent = title;
    const body = document.getElementById("dopame-modal-body");
    if (typeof htmlOrRenderFn === "string") {
        body.innerHTML = htmlOrRenderFn;
    } else {
        body.innerHTML = "";
        htmlOrRenderFn(body);
    }
    backdrop.classList.add("open");
    return sid;
}

function closeModal() {
    modalSessionId++;
    const backdrop = document.getElementById("dopame-modal-backdrop");
    if (backdrop) backdrop.classList.remove("open");
}

async function openAnalyticsModal() {
    const sid = openModal(tr("analyticsTitle"), `<p>${escapeHtml(tr("loading"))}</p>`);
    try {
        const resp = await fetch("/api/dopame/analytics", { cache: "no-store" });
        const data = await resp.json();
        if (sid !== modalSessionId) return;
        if (!data.initialized) {
            openModal(tr("analyticsTitle"), `<p>${escapeHtml(tr("pleaseInit"))}</p>`);
            return;
        }
        openModal(tr("analyticsTitle"), (container) => {
            const tagsHtml = (data.topTags || []).length
                ? data.topTags.map((t) => `<span class="dopame-tag">#${escapeHtml(t.name)} (${t.cnt})</span>`).join("")
                : `<span class="dopame-muted">${escapeHtml(tr("noTags"))}</span>`;

            container.innerHTML = `
                <div class="dopame-stats-grid">
                    <div class="dopame-stat-card"><div class="dopame-stat-value">${data.totalNotes}</div><div class="dopame-stat-label">${escapeHtml(tr("totalNotes"))}</div></div>
                    <div class="dopame-stat-card"><div class="dopame-stat-value">${data.totalWords}</div><div class="dopame-stat-label">${escapeHtml(tr("wordCount"))}</div></div>
                    <div class="dopame-stat-card"><div class="dopame-stat-value">${data.revisionCount}</div><div class="dopame-stat-label">${escapeHtml(tr("revisions"))}</div></div>
                    <div class="dopame-stat-card"><div class="dopame-stat-value">${data.attachmentCount}</div><div class="dopame-stat-label">${escapeHtml(tr("attachments"))}</div></div>
                </div>
                <div class="dopame-section-title">${escapeHtml(tr("topTags"))}</div>
                <div class="dopame-tag-list">${tagsHtml}</div>
                <div class="dopame-section-title">${escapeHtml(tr("recentUpdates"))}</div>
                <ul class="dopame-list" id="dopame-recent-list"></ul>
                <div class="dopame-section-title">${escapeHtml(tr("emptyNotes", { n: (data.emptyNotes || []).length }))}</div>
                <ul class="dopame-list" id="dopame-empty-list"></ul>
            `;

            const recentList = container.querySelector("#dopame-recent-list");
            for (const n of data.recentNotes || []) {
                const li = document.createElement("li");
                li.className = "dopame-list-item";
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = "dopame-link-btn";
                btn.textContent = `${n.title} (${n.type})`;
                btn.addEventListener("click", () => {
                    navigateToNote(n.noteId);
                    closeModal();
                });
                const dateSpan = document.createElement("span");
                dateSpan.className = "dopame-muted";
                dateSpan.style.fontSize = "11px";
                dateSpan.textContent = (n.dateModified || "").slice(0, 16);
                li.append(btn, dateSpan);
                recentList.appendChild(li);
            }

            const emptyList = container.querySelector("#dopame-empty-list");
            if (!(data.emptyNotes || []).length) {
                emptyList.innerHTML = `<li class="dopame-list-item dopame-muted">${escapeHtml(tr("noEmptyNotes"))}</li>`;
            } else {
                for (const n of data.emptyNotes) {
                    const li = document.createElement("li");
                    li.className = "dopame-list-item";
                    const btn = document.createElement("button");
                    btn.type = "button";
                    btn.className = "dopame-link-btn";
                    btn.textContent = n.title;
                    btn.addEventListener("click", () => {
                        navigateToNote(n.noteId);
                        closeModal();
                    });
                    li.appendChild(btn);
                    emptyList.appendChild(li);
                }
            }
        });
    } catch (err) {
        if (sid === modalSessionId) {
            openModal(tr("analyticsTitle"), `<p>${escapeHtml(tr("loadFailed", { msg: err.message }))}</p>`);
        }
    }
}

async function openTemplatesModal() {
    const sid = openModal(tr("templatesTitle"), `<p>${escapeHtml(tr("loading"))}</p>`);
    try {
        const resp = await fetch(`/api/dopame/templates?lang=${encodeURIComponent(getUiLang())}`, { cache: "no-store" });
        const data = await resp.json();
        if (sid !== modalSessionId) return;
        const templates = data.templates || [];
        const activeParent = getActiveNoteIdFromHash();

        openModal(tr("templatesTitle"), (container) => {
            container.innerHTML = `
                <label class="dopame-label">${escapeHtml(tr("newNoteTitleLabel"))}</label>
                <input type="text" id="dopame-tpl-title" class="dopame-input" placeholder="${escapeHtml(tr("newNoteTitlePlaceholder"))}" aria-label="${escapeHtml(tr("newNoteTitleLabel"))}" />
                <div class="dopame-muted" style="margin-bottom:10px;font-size:12px;">${escapeHtml(tr("parentNoteLabel"))}<code>${escapeHtml(activeParent)}</code></div>
                <div id="dopame-tpl-list"></div>
                <hr class="dopame-hr" />
                <div class="dopame-section-title">${escapeHtml(tr("newCustomTpl"))}</div>
                <input type="text" id="dopame-custom-tpl-name" class="dopame-input" placeholder="${escapeHtml(tr("customTplNamePh"))}" aria-label="${escapeHtml(tr("newCustomTpl"))}" />
                <textarea id="dopame-custom-tpl-content" class="dopame-textarea" placeholder="${escapeHtml(tr("customTplContentPh"))}" aria-label="${escapeHtml(tr("customTplContentPh"))}"></textarea>
                <button type="button" id="dopame-save-tpl-btn" class="dopame-btn">${escapeHtml(tr("saveTplBtn"))}</button>
            `;

            const listEl = container.querySelector("#dopame-tpl-list");
            for (const tpl of templates) {
                const card = document.createElement("div");
                card.className = "dopame-template-card";
                const info = document.createElement("div");
                info.innerHTML = `
                    <div style="font-weight:600;margin-bottom:2px;">${escapeHtml(tpl.name)} <span class="dopame-tag" style="margin-left:6px;">${escapeHtml(tpl.category)}</span></div>
                    <div class="dopame-muted" style="font-size:12px;">${escapeHtml(tpl.description)}</div>
                `;
                const actionsBox = document.createElement("div");
                actionsBox.style.display = "flex";
                actionsBox.style.gap = "6px";

                const useBtn = document.createElement("button");
                useBtn.type = "button";
                useBtn.className = "dopame-btn";
                useBtn.textContent = tr("createNoteBtn");
                useBtn.addEventListener("click", async () => {
                    const customTitle = container.querySelector("#dopame-tpl-title").value.trim();
                    const finalTitle = customTitle || `${tpl.name.split(" ")[0]} - ${formatToday()}`;
                    useBtn.disabled = true;
                    useBtn.textContent = tr("creating");
                    try {
                        const created = await createTriliumNote({
                            title: finalTitle,
                            parentNoteId: activeParent || "root",
                            templateId: tpl.id
                        });
                        showToast(tr("createdToast", { title: created.title }));
                        closeModal();
                        if (created.noteId) navigateToNote(created.noteId);
                    } catch (err) {
                        showToast(tr("createFailedToast", { msg: err.message }));
                        useBtn.disabled = false;
                        useBtn.textContent = tr("createNoteBtn");
                    }
                });
                actionsBox.appendChild(useBtn);

                if (!tpl.builtin) {
                    const delBtn = document.createElement("button");
                    delBtn.type = "button";
                    delBtn.className = "dopame-btn dopame-btn-secondary";
                    delBtn.textContent = tr("deleteBtn");
                    delBtn.addEventListener("click", async () => {
                        delBtn.disabled = true;
                        try {
                            const r = await fetch(`/api/dopame/templates?id=${encodeURIComponent(tpl.id)}`, { method: "DELETE" });
                            if (!r.ok) throw new Error(`HTTP ${r.status}`);
                            showToast(tr("deletedTplToast"));
                            openTemplatesModal();
                        } catch (err) {
                            showToast(tr("deleteFailedToast", { msg: err.message }));
                            delBtn.disabled = false;
                        }
                    });
                    actionsBox.appendChild(delBtn);
                }

                card.append(info, actionsBox);
                listEl.appendChild(card);
            }

            container.querySelector("#dopame-save-tpl-btn").addEventListener("click", async () => {
                const name = container.querySelector("#dopame-custom-tpl-name").value.trim();
                const content = container.querySelector("#dopame-custom-tpl-content").value.trim();
                if (!name || !content) {
                    showToast(tr("fillTplFieldsToast"));
                    return;
                }
                const saveBtn = container.querySelector("#dopame-save-tpl-btn");
                saveBtn.disabled = true;
                saveBtn.textContent = tr("saving");
                try {
                    const r = await fetch("/api/dopame/templates", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ name, content })
                    });
                    if (r.ok) {
                        showToast(tr("savedTplToast", { name }));
                        openTemplatesModal();
                    } else {
                        showToast(tr("saveFailedToast"));
                        saveBtn.disabled = false;
                        saveBtn.textContent = tr("saveTplBtn");
                    }
                } catch (err) {
                    showToast(tr("saveFailedMsgToast", { msg: err.message }));
                    saveBtn.disabled = false;
                    saveBtn.textContent = tr("saveTplBtn");
                }
            });
        });
    } catch (err) {
        if (sid === modalSessionId) {
            openModal(tr("templatesTitle"), `<p>${escapeHtml(tr("loadFailed", { msg: err.message }))}</p>`);
        }
    }
}

function openQuickCaptureModal() {
    openModal(tr("quickCaptureTitle"), (container) => {
        container.innerHTML = `
            <p class="dopame-muted" style="margin-top:0;">${tr("quickCaptureHint")}</p>
            <textarea id="dopame-qc-text" class="dopame-textarea" placeholder="${escapeHtml(tr("quickCaptureTextPh"))}" aria-label="${escapeHtml(tr("quickCaptureTitle"))}"></textarea>
            <input type="text" id="dopame-qc-tag" class="dopame-input" placeholder="${escapeHtml(tr("quickCaptureTagPh"))}" aria-label="${escapeHtml(tr("tags"))}" />
            <div style="display:flex;gap:8px;justify-content:flex-end;">
                <button type="button" id="dopame-qc-submit" class="dopame-btn">${escapeHtml(tr("quickCaptureSubmit"))}</button>
            </div>
        `;
        const textarea = container.querySelector("#dopame-qc-text");
        setTimeout(() => textarea.focus(), 30);

        container.querySelector("#dopame-qc-submit").addEventListener("click", async () => {
            const text = textarea.value.trim();
            const tag = container.querySelector("#dopame-qc-tag").value.trim();
            if (!text) {
                showToast(tr("quickCaptureEmptyToast"));
                return;
            }
            const btn = container.querySelector("#dopame-qc-submit");
            btn.disabled = true;
            btn.textContent = tr("quickCaptureWriting");
            try {
                const res = await quickCaptureEntry({ text, tag });
                showToast(tr("quickCaptureDoneToast", { ts: res.timestamp }));
                closeModal();
            } catch (err) {
                showToast(tr("quickCaptureFailToast", { msg: err.message }));
                btn.disabled = false;
                btn.textContent = tr("quickCaptureSubmit");
            }
        });
    });
}

async function openExportInsightsModal() {
    const noteId = getActiveNoteIdFromHash();
    const sid = openModal(tr("exportTitle"), `<p>${escapeHtml(tr("loading"))}</p>`);
    try {
        const [insResp, expResp] = await Promise.all([
            fetch(`/api/dopame/note-insights?noteId=${encodeURIComponent(noteId)}`, { cache: "no-store" }),
            fetch(`/api/dopame/export-md?noteId=${encodeURIComponent(noteId)}&includeChildren=true`, { cache: "no-store" })
        ]);
        const ins = await insResp.json();
        const exp = await expResp.json();
        if (sid !== modalSessionId) return;

        if (!ins.ok) {
            openModal(tr("exportTitle"), `<p>${escapeHtml(tr("exportReadErr", { msg: ins.error || tr("unknownErr") }))}</p>`);
            return;
        }

        openModal(tr("exportTitleWithNote", { title: ins.title || noteId }), (container) => {
            const tagsHtml = (ins.tags || []).length
                ? ins.tags.map((t) => `<span class="dopame-tag">#${escapeHtml(t.name)}${t.value ? "=" + escapeHtml(t.value) : ""}</span>`).join("")
                : `<span class="dopame-muted">${escapeHtml(tr("noTagsShort"))}</span>`;
            const backlinksHtml = (ins.backlinks || []).length
                ? ins.backlinks.map((b) => `<button type="button" class="dopame-tag dopame-backlink-jump" data-id="${escapeHtml(b.noteId)}" style="cursor:pointer;">${escapeHtml(b.title)}</button>`).join("")
                : `<span class="dopame-muted">${escapeHtml(tr("noBacklinks"))}</span>`;

            container.innerHTML = `
                <div class="dopame-stats-grid">
                    <div class="dopame-stat-card"><div class="dopame-stat-value">${ins.wordCount}</div><div class="dopame-stat-label">${escapeHtml(tr("thisNoteWords"))}</div></div>
                    <div class="dopame-stat-card"><div class="dopame-stat-value">${ins.readingMinutes} min</div><div class="dopame-stat-label">${escapeHtml(tr("readingTime"))}</div></div>
                    <div class="dopame-stat-card"><div class="dopame-stat-value">${ins.revisionCount}</div><div class="dopame-stat-label">${escapeHtml(tr("revHistory"))}</div></div>
                    <div class="dopame-stat-card"><div class="dopame-stat-value">${(ins.children || []).length}</div><div class="dopame-stat-label">${escapeHtml(tr("childNotes"))}</div></div>
                </div>
                <div class="dopame-section-title">${escapeHtml(tr("tags"))}</div>
                <div class="dopame-tag-list">${tagsHtml}</div>
                <div class="dopame-section-title">${escapeHtml(tr("backlinks"))}</div>
                <div class="dopame-tag-list">${backlinksHtml}</div>
                <div class="dopame-section-title">${escapeHtml(tr("mdPreviewTitle", { n: exp.noteCount || 1 }))}</div>
                <div style="display:flex;gap:8px;margin-bottom:8px;flex-wrap:wrap;">
                    <button type="button" id="dopame-copy-md" class="dopame-btn">${escapeHtml(tr("copyMd"))}</button>
                    <a class="dopame-btn dopame-btn-secondary" style="text-decoration:none;" href="/api/dopame/export-md?noteId=${encodeURIComponent(noteId)}&includeChildren=true&download=1" download>${escapeHtml(tr("downloadBranchMd"))}</a>
                    <a class="dopame-btn dopame-btn-secondary" style="text-decoration:none;" href="/api/dopame/export-md?noteId=root&includeChildren=true&download=1" download>${escapeHtml(tr("downloadVaultMd"))}</a>
                </div>
                <pre class="dopame-pre" id="dopame-md-preview"></pre>
            `;
            container.querySelector("#dopame-md-preview").textContent = exp.markdown || "";

            container.querySelector("#dopame-copy-md").addEventListener("click", async () => {
                try {
                    await navigator.clipboard.writeText(exp.markdown || "");
                    showToast(tr("copiedToast"));
                } catch {
                    showToast(tr("copyFailedToast"));
                }
            });

            for (const btn of container.querySelectorAll(".dopame-backlink-jump")) {
                btn.addEventListener("click", () => {
                    navigateToNote(btn.getAttribute("data-id"));
                    closeModal();
                });
            }
        });
    } catch (err) {
        if (sid === modalSessionId) {
            openModal(tr("exportTitle"), `<p>${escapeHtml(tr("loadFailed", { msg: err.message }))}</p>`);
        }
    }
}

let dockHotkeysBound = false;

function isDesktopWorkspaceReady() {
    const pathname = window.location.pathname;
    if (pathname.startsWith("/login") || pathname.startsWith("/setup") || pathname.startsWith("/set-password")) {
        return false;
    }
    if (document.querySelector('input[name="password"], input[name="password1"], form[action="/login"], form[action="login"]')) {
        return false;
    }
    return Boolean(
        document.querySelector("#launcher-container .bx-cog") &&
        document.querySelector(".note-split, .fancytree-container")
    );
}

function mountDock() {
    const existing = document.getElementById("dopame-launcher-group");
    if (!isDesktopWorkspaceReady()) {
        if (existing) existing.remove();
        return;
    }
    const launcher = document.getElementById("launcher-container");
    if (!launcher) return;
    if (existing && existing.isConnected) return;

    const group = document.createElement("div");
    group.id = "dopame-launcher-group";
    group.className = "launcher-slot";
    group.style.display = "contents";
    group.innerHTML = `
        <div class="dopame-launcher-sep" aria-hidden="true"></div>
        <button type="button" class="dopame-launcher-btn" id="dopame-btn-analytics" title="${escapeHtml(tr("analyticsBtnTitle"))}" aria-label="${escapeHtml(tr("analyticsBtnTitle"))}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
        </button>
        <button type="button" class="dopame-launcher-btn" id="dopame-btn-templates" title="${escapeHtml(tr("templatesBtnTitle"))}" aria-label="${escapeHtml(tr("templatesBtnTitle"))}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>
        </button>
        <button type="button" class="dopame-launcher-btn" id="dopame-btn-capture" title="${escapeHtml(tr("quickCaptureBtnTitle"))}" aria-label="${escapeHtml(tr("quickCaptureBtnTitle"))}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>
        </button>
        <button type="button" class="dopame-launcher-btn" id="dopame-btn-export" title="${escapeHtml(tr("exportBtnTitle"))}" aria-label="${escapeHtml(tr("exportBtnTitle"))}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
        </button>
        <button type="button" class="dopame-launcher-btn" id="dopame-btn-lang" title="${escapeHtml(tr("langSwitchTitle"))}" aria-label="${escapeHtml(tr("langSwitchTitle"))}">
            <span class="dopame-launcher-lang-label">${escapeHtml(tr("langSwitchLabel"))}</span>
        </button>
    `;

    // 插入到左侧图标栏第二个 spacer 之前（紧邻日历按钮下方），避免底部设置图标被挤出视野
    const spacers = Array.from(launcher.querySelectorAll(".spacer"));
    const anchorSpacer = spacers.length >= 2 ? spacers[spacers.length - 1] : spacers[0];
    const anchorSlot = anchorSpacer ? anchorSpacer.closest(".launcher-slot") : null;
    if (anchorSlot && anchorSlot.parentNode === launcher) {
        launcher.insertBefore(group, anchorSlot);
    } else {
        launcher.appendChild(group);
    }

    document.getElementById("dopame-btn-analytics").addEventListener("click", openAnalyticsModal);
    document.getElementById("dopame-btn-templates").addEventListener("click", openTemplatesModal);
    document.getElementById("dopame-btn-capture").addEventListener("click", openQuickCaptureModal);
    document.getElementById("dopame-btn-export").addEventListener("click", openExportInsightsModal);
    document.getElementById("dopame-btn-lang").addEventListener("click", toggleTriliumLanguage);

    if (!dockHotkeysBound) {
        dockHotkeysBound = true;
        window.addEventListener("keydown", (e) => {
            if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "k") {
                e.preventDefault();
                openQuickCaptureModal();
            }
            if (e.key === "Escape") {
                closeModal();
            }
        });
    }
}

function installPostFormBridge() {
    for (const f of document.querySelectorAll('form[action="/login"], form[action="login"], form[action="/set-password"], form[action="set-password"]')) {
        f.setAttribute("novalidate", "");
    }
    document.addEventListener("submit", async (e) => {
        const form = e.target;
        if (!(form instanceof HTMLFormElement)) return;
        if ((form.method || "").toUpperCase() !== "POST") return;
        const actionUrl = new URL(form.getAttribute("action") || window.location.href, window.location.href);
        if (actionUrl.origin !== window.location.origin) return;
        if (!["/set-password", "/login", "/logout"].includes(actionUrl.pathname)) return;
        if (e.defaultPrevented) return;
        e.preventDefault();
        if (actionUrl.pathname === "/login") {
            const pw = form.querySelector('input[name="password"]');
            if (pw && !pw.value) {
                showToast(tr("enterVaultPw"));
                pw.focus();
                return;
            }
        }
        if (actionUrl.pathname === "/set-password") {
            const pw1 = form.querySelector('input[name="password1"]');
            const pw2 = form.querySelector('input[name="password2"]');
            if (pw1 && !pw1.value) {
                showToast(tr("setPw"));
                pw1.focus();
                return;
            }
            if (pw1 && pw2 && pw1.value !== pw2.value) {
                showToast(tr("pwMismatch"));
                pw2.focus();
                return;
            }
        }
        try {
            const fd = new FormData(form);
            const params = new URLSearchParams();
            for (const [k, v] of fd.entries()) {
                params.append(k, String(v));
            }
            const headers = {
                "Content-Type": "application/x-www-form-urlencoded",
                "x-dopame-fetch": "1"
            };
            if (actionUrl.pathname === "/logout") {
                const tok = await getCsrfToken(false);
                if (tok) headers["x-csrf-token"] = tok;
            }
            const resp = await fetch(actionUrl.pathname + actionUrl.search, {
                method: "POST",
                headers,
                body: params.toString(),
                credentials: "include"
            });
            const ct = resp.headers.get("content-type") || "";
            if (ct.includes("application/json")) {
                const data = await resp.json();
                if (data && data.redirect) {
                    window.location.href = data.redirect;
                    return;
                }
            }
            if (ct.includes("text/html")) {
                const html = await resp.text();
                document.open();
                document.write(html);
                document.close();
                return;
            }
            if (resp.redirected && resp.url) {
                window.location.href = resp.url;
            } else if (resp.ok) {
                window.location.href = "/";
            } else {
                window.location.reload();
            }
        } catch (err) {
            showToast(tr("submitFailed", { msg: err?.message || err }));
        }
    }, false);
}

function installHiddenForceGraphGate() {
    if (window.__dopameRafGated) return;
    window.__dopameRafGated = true;
    const origRaf = window.requestAnimationFrame.bind(window);
    const origCaf = window.cancelAnimationFrame.bind(window);
    const timerHandles = new Map();
    let nextVirtualId = 90000000;
    let cachedVis = false;
    let cachedVisTs = 0;
    let wasVis = false;
    let activeGraphUntil = performance.now() + 5000;

    const wakeGraph = (ms = 5000) => {
        activeGraphUntil = Math.max(activeGraphUntil, performance.now() + ms);
        cachedVisTs = 0;
    };

    window.addEventListener("hashchange", () => wakeGraph(5000), { passive: true });
    window.addEventListener("resize", () => wakeGraph(3000), { passive: true });
    document.addEventListener("click", (e) => {
        if (e.target && e.target.closest && e.target.closest(".note-map-container, .force-graph-container, #launcher-container, .tab-row-widget, .right-pane")) {
            wakeGraph(5000);
        }
    }, { passive: true, capture: true });
    document.addEventListener("pointerdown", (e) => {
        if (e.target && e.target.closest && e.target.closest(".note-map-container, .force-graph-container, #launcher-container")) {
            wakeGraph(5000);
        }
    }, { passive: true, capture: true });
    document.addEventListener("pointermove", (e) => {
        if (cachedVis && e.target && e.target.closest && e.target.closest(".force-graph-container, .note-map-container")) {
            activeGraphUntil = performance.now() + 2500;
        }
    }, { passive: true, capture: true });
    document.addEventListener("wheel", (e) => {
        if (e.target && e.target.closest && e.target.closest(".note-map-container, .force-graph-container")) {
            wakeGraph(3500);
        }
    }, { passive: true, capture: true });

    function hasVisibleForceGraph() {
        const now = performance.now();
        if (now - cachedVisTs < 150) return cachedVis;
        cachedVisTs = now;
        const nodes = document.getElementsByClassName("force-graph-container");
        let vis = false;
        for (let i = 0; i < nodes.length; i++) {
            const r = nodes[i].getBoundingClientRect();
            if (r.width > 20 && r.height > 20) {
                vis = true;
                break;
            }
        }
        if (vis && !wasVis) {
            activeGraphUntil = now + 5000;
        }
        wasVis = vis;
        cachedVis = vis;
        return vis;
    }

    window.requestAnimationFrame = function gatedRaf(cb) {
        if (typeof cb === "function") {
            let isFg = cb.__dopameIsFg;
            if (isFg === undefined) {
                isFg = Function.prototype.toString.call(cb).includes("autoPauseRedraw");
                try { cb.__dopameIsFg = isFg; } catch {}
            }
            if (isFg) {
                const vis = hasVisibleForceGraph();
                const isSettled = performance.now() > activeGraphUntil;
                if (!vis || isSettled) {
                    const delay = vis ? 250 : 1000;
                    const vid = ++nextVirtualId;
                    const tid = setTimeout(() => {
                        timerHandles.delete(vid);
                        if (hasVisibleForceGraph() && performance.now() <= activeGraphUntil) {
                            origRaf(cb);
                        } else {
                            cb(performance.now());
                        }
                    }, delay);
                    timerHandles.set(vid, tid);
                    return vid;
                }
            }
        }
        return origRaf(cb);
    };

    window.cancelAnimationFrame = function gatedCaf(id) {
        if (timerHandles.has(id)) {
            clearTimeout(timerHandles.get(id));
            timerHandles.delete(id);
            return;
        }
        return origCaf(id);
    };
}

// 运行期无损样式合并器：将零散样式表合并为单表 + 静态主题变量内联 + 批量零重排按需激活
const PREWARMED_CLASSES = [
    "modal", "modal-dialog", "modal-content", "modal-header", "modal-body", "modal-footer",
    "modal-title", "modal-backdrop", "modal-lg", "modal-xl", "modal-sm", "modal-dialog-scrollable",
    "modal-dialog-centered", "btn-close", "show", "modal-open",
    "dropdown", "dropdown-menu", "dropdown-item", "dropdown-divider", "dropdown-header",
    "dropdown-toggle", "right-dropdown-menu", "popover", "popover-body", "popover-header",
    "calendar-dropdown-widget", "calendar-dropdown-menu", "calendar-header", "calendar-body",
    "calendar-grid", "calendar-day", "calendar-date", "calendar-date-today",
    "calendar-date-other-month", "calendar-date-prev-month", "calendar-date-next-month",
    "calendar-date-has-note", "calendar-week-number", "calendar-weekday",
    "jump-to-note-dialog", "jump-to-note-results", "jump-to-note-search-icon",
    "note-suggestion-list", "note-suggestion-item",
    "recent-changes-dialog", "recent-changes-content", "recent-changes-group", "recent-changes-item",
    "options-dialog", "options-section", "options-sidebar", "options-content",
    "tn-card", "tn-card-body", "tn-card-section", "tn-card-option", "tn-card-option-label",
    "tn-card-option-title", "tn-card-description",
    "nav-tabs", "nav-pills", "nav-link", "nav-item",
    "note-detail", "note-detail-text", "note-detail-printable", "note-detail-note-map",
    "note-map-container", "force-graph-container",
    "note-book-content", "note-book-card", "tn-note-card", "note-list", "card",
    "breadcrumb", "breadcrumb-separator", "status-bar", "status-bar-main-row", "toc",
    "icon-action", "tn-tool-button", "btn-group",
    "ck", "ck-editor", "ck-editor__editable", "ck-editor__main", "ck-content", "ck-toolbar",
    "ck-toolbar__items", "ck-button", "ck-button__label", "ck-dropdown", "ck-dropdown__button",
    "ck-dropdown__panel", "ck-list", "ck-list__item", "ck-balloon-panel", "ck-labeled-field-view",
    "ck-reset", "ck-reset_all", "ck-icon", "ck-focused", "ck-blurred", "ck-on", "ck-off",
    "ck-disabled", "ck-selected", "ck-widget_selected",
    "fancytree-active", "fancytree-focused", "fancytree-expanded", "fancytree-selected",
    "with-hue"
];

const KEEP_ROOT_VAR_EXACT = new Set([
    "--root-background", "--main-background-color", "--main-text-color", "--main-border-color",
    "--main-font-family", "--main-font-size", "--accented-background-color",
    "--muted-text-color", "--link-color", "--button-background-color", "--button-border-color",
    "--input-background-color", "--active-item-background-color", "--launcher-pane-text-color",
    "--menu-background-color-no-backdrop", "--modal-background-color",
    "--dropdown-backdrop-filter", "--tooltip-backdrop-filter",
    "--theme-style", "--theme-style-auto", "--tab-note-icons", "--mobile-toolbar-gap",
    "--mermaid-theme"
]);

const KEEP_ROOT_VAR_PREFIXES = [
    "--scroll-rail-", "--native-titlebar-", "--note-map-"
];

function shouldKeepRootVarDynamic(name) {
    if (KEEP_ROOT_VAR_EXACT.has(name)) return true;
    for (let i = 0; i < KEEP_ROOT_VAR_PREFIXES.length; i++) {
        if (name.startsWith(KEEP_ROOT_VAR_PREFIXES[i])) return true;
    }
    return false;
}

function splitCssTopLevel(str, sep) {
    const out = [];
    let paren = 0, brack = 0, q = "", start = 0;
    for (let i = 0; i < str.length; i++) {
        const c = str[i];
        if (q) { if (c === "\\") { i++; continue; } if (c === q) q = ""; continue; }
        if (c === '"' || c === "'") { q = c; continue; }
        if (c === "(") paren++;
        else if (c === ")") paren = Math.max(0, paren - 1);
        else if (c === "[") brack++;
        else if (c === "]") brack = Math.max(0, brack - 1);
        else if (c === sep && paren === 0 && brack === 0) {
            const part = str.slice(start, i).trim();
            if (part) out.push(part);
            start = i + 1;
        }
    }
    const tail = str.slice(start).trim();
    if (tail) out.push(tail);
    return out;
}

function extractRequiredClasses(sel) {
    // 剔除 (...) 与 [...] 内容，仅提取顶层必须命中的类名（绝不误杀 :not()/:is()）
    let stripped = "";
    let paren = 0, brack = 0, q = "";
    for (let i = 0; i < sel.length; i++) {
        const c = sel[i];
        if (q) { if (c === "\\") { i++; continue; } if (c === q) q = ""; continue; }
        if (c === '"' || c === "'") { q = c; continue; }
        if (c === "(") { paren++; continue; }
        if (c === ")") { paren = Math.max(0, paren - 1); continue; }
        if (c === "[") { brack++; continue; }
        if (c === "]") { brack = Math.max(0, brack - 1); continue; }
        if (paren === 0 && brack === 0) stripped += c;
    }
    const classes = [];
    const re = /\.((?:[a-zA-Z_-]|\\.)(?:[a-zA-Z0-9_-]|\\.)*)/g;
    let m;
    while ((m = re.exec(stripped)) !== null) {
        let raw = m[1];
        if (/\\[0-9a-fA-F]/.test(raw)) return [];
        raw = raw.replace(/\\(.)/g, "$1");
        if (raw && !classes.includes(raw)) classes.push(raw);
    }
    return classes;
}

function inlineStaticVars(text, safeMap, maxPasses = 5) {
    if (!text.includes("var(") || safeMap.size === 0) return text;
    let cur = text;
    for (let pass = 0; pass < maxPasses; pass++) {
        let changed = false;
        let out = "";
        let i = 0;
        while (i < cur.length) {
            const idx = cur.indexOf("var(", i);
            if (idx < 0) {
                out += cur.slice(i);
                break;
            }
            out += cur.slice(i, idx);
            let depth = 0, q = "", end = -1;
            for (let j = idx + 3; j < cur.length; j++) {
                const c = cur[j];
                if (q) { if (c === "\\") { j++; continue; } if (c === q) q = ""; continue; }
                if (c === '"' || c === "'") { q = c; continue; }
                if (c === "(") depth++;
                else if (c === ")") {
                    depth--;
                    if (depth === 0) { end = j; break; }
                }
            }
            if (end < 0) {
                out += cur.slice(idx);
                break;
            }
            const inner = cur.slice(idx + 4, end).trim();
            let comma = -1, p2 = 0, q2 = "";
            for (let j = 0; j < inner.length; j++) {
                const c = inner[j];
                if (q2) { if (c === "\\") { j++; continue; } if (c === q2) q2 = ""; continue; }
                if (c === '"' || c === "'") { q2 = c; continue; }
                if (c === "(") p2++;
                else if (c === ")") p2--;
                else if (c === "," && p2 === 0) { comma = j; break; }
            }
            const varName = (comma >= 0 ? inner.slice(0, comma) : inner).trim();
            const val = safeMap.get(varName);
            if (val !== undefined && val.trim().length > 0 && !val.includes("!important")) {
                out += val;
                changed = true;
                i = end + 1;
                continue;
            }
            out += cur.slice(idx, end + 1);
            i = end + 1;
        }
        cur = out;
        if (!changed) break;
    }
    return cur;
}

const cssRuntime = {
    initialized: false,
    unifiedEl: null,
    jitEl: null,
    jitRuleTexts: [],
    knownClasses: new Set(),
    waitingByClass: new Map(),
    prunedRootVars: new Map(),
    nonRootDefinedVars: new Set(),
    safeInlineMap: new Map(),
    pendingJitRules: [],
    jitFlushScheduled: false,
    absorbedSheets: new WeakSet(),
    rebuildTimer: null,
    domObserver: null
};

function isThemeMediaMismatch(link) {
    const media = (link.getAttribute("media") || "").trim();
    if (!media) return false;
    const prefersDark = Boolean(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
    if (media.includes("prefers-color-scheme: dark")) return !prefersDark;
    if (media.includes("prefers-color-scheme: light")) return prefersDark;
    return false;
}

function ensureStyleHosts() {
    const bridgeLink = document.querySelector('link[href*="dopame-bridge.css"]');
    if (!cssRuntime.unifiedEl || !cssRuntime.unifiedEl.isConnected) {
        cssRuntime.unifiedEl = document.getElementById("dopame-unified-css") || document.createElement("style");
        cssRuntime.unifiedEl.id = "dopame-unified-css";
        if (bridgeLink && bridgeLink.parentNode === document.head) {
            document.head.insertBefore(cssRuntime.unifiedEl, bridgeLink);
        } else {
            document.head.appendChild(cssRuntime.unifiedEl);
        }
    }
    if (!cssRuntime.jitEl || !cssRuntime.jitEl.isConnected) {
        cssRuntime.jitEl = document.getElementById("dopame-jit-css") || document.createElement("style");
        cssRuntime.jitEl.id = "dopame-jit-css";
        if (bridgeLink && bridgeLink.parentNode === document.head) {
            document.head.insertBefore(cssRuntime.jitEl, bridgeLink);
        } else {
            document.head.appendChild(cssRuntime.jitEl);
        }
    }
}

function collectClassNamesFromAttr(el, targetSet) {
    if (!el || !el.getAttribute) return;
    const attr = el.getAttribute("class");
    if (!attr) return;
    const parts = attr.trim().split(/\s+/);
    for (let i = 0; i < parts.length; i++) {
        if (parts[i]) targetSet.add(parts[i]);
    }
}

function flushJitRules() {
    cssRuntime.jitFlushScheduled = false;
    const batch = cssRuntime.pendingJitRules.splice(0);
    if (batch.length === 0 || !cssRuntime.jitEl || !cssRuntime.jitEl.sheet) return;
    const sheet = cssRuntime.jitEl.sheet;

    // 若新激活规则引用了被剪裁的动态 :root 变量，自动按需补齐
    const neededVars = [];
    if (cssRuntime.prunedRootVars.size > 0) {
        const varRe = /var\(\s*(--[a-zA-Z0-9_-]+)/g;
        const queue = [];
        const scanVars = (txt) => {
            varRe.lastIndex = 0;
            let m;
            while ((m = varRe.exec(txt)) !== null) {
                const name = m[1];
                if (cssRuntime.prunedRootVars.has(name)) {
                    const val = cssRuntime.prunedRootVars.get(name);
                    cssRuntime.prunedRootVars.delete(name);
                    neededVars.push(`${name}:${val}`);
                    queue.push(val);
                }
            }
        };
        for (let i = 0; i < batch.length; i++) scanVars(batch[i]);
        while (queue.length > 0) scanVars(queue.pop());
    }

    // 始终保持单表 #dopame-jit-css：大批次一次重写 textContent，小批次直接 insertRule，绝不产生数十个碎片样式表
    if (batch.length > 8) {
        if (neededVars.length > 0) {
            cssRuntime.jitRuleTexts.unshift(`:root{${neededVars.join(";")}}`);
        }
        for (let i = 0; i < batch.length; i++) {
            cssRuntime.jitRuleTexts.push(batch[i]);
        }
        cssRuntime.jitEl.textContent = cssRuntime.jitRuleTexts.join("\n");
        return;
    }

    if (neededVars.length > 0) {
        const rootRule = `:root{${neededVars.join(";")}}`;
        cssRuntime.jitRuleTexts.unshift(rootRule);
        try {
            sheet.insertRule(rootRule, 0);
        } catch {
            // ignore
        }
    }
    for (let i = 0; i < batch.length; i++) {
        cssRuntime.jitRuleTexts.push(batch[i]);
        try {
            sheet.insertRule(batch[i], sheet.cssRules.length);
        } catch {
            // ignore uninsertable rule
        }
    }
}

function activateKnownClass(cls) {
    if (!cls || cssRuntime.knownClasses.has(cls)) return;
    cssRuntime.knownClasses.add(cls);
    const list = cssRuntime.waitingByClass.get(cls);
    if (!list) return;
    cssRuntime.waitingByClass.delete(cls);
    let added = 0;
    for (let i = 0; i < list.length; i++) {
        const ent = list[i];
        if (ent.active) continue;
        let missing = null;
        for (let k = 0; k < ent.req.length; k++) {
            if (!cssRuntime.knownClasses.has(ent.req[k])) {
                missing = ent.req[k];
                break;
            }
        }
        if (missing === null) {
            ent.active = true;
            cssRuntime.pendingJitRules.push(ent.text);
            added++;
        } else {
            let bucket = cssRuntime.waitingByClass.get(missing);
            if (!bucket) {
                bucket = [];
                cssRuntime.waitingByClass.set(missing, bucket);
            }
            bucket.push(ent);
        }
    }
    if (added > 0 && !cssRuntime.jitFlushScheduled) {
        cssRuntime.jitFlushScheduled = true;
        queueMicrotask(flushJitRules);
    }
}

function scanSubtreeClasses(node) {
    if (!node || node.nodeType !== 1) return;
    const attr = node.getAttribute("class");
    if (attr) {
        const parts = attr.trim().split(/\s+/);
        for (let i = 0; i < parts.length; i++) {
            if (parts[i]) activateKnownClass(parts[i]);
        }
    }
    const desc = node.getElementsByTagName("*");
    for (let i = 0; i < desc.length; i++) {
        const da = desc[i].getAttribute("class");
        if (da) {
            const parts = da.trim().split(/\s+/);
            for (let k = 0; k < parts.length; k++) {
                if (parts[k]) activateKnownClass(parts[k]);
            }
        }
    }
}

function registerParsedRule(sel, body, fontFaceRaw, directToJit) {
    if (fontFaceRaw) {
        const isKatex = fontFaceRaw.includes("KaTeX");
        if (!isKatex || cssRuntime.knownClasses.has("katex")) {
            if (directToJit) cssRuntime.pendingJitRules.push(fontFaceRaw);
            return fontFaceRaw;
        }
        const ent = { text: fontFaceRaw, req: ["katex"], active: false };
        let bucket = cssRuntime.waitingByClass.get("katex");
        if (!bucket) { bucket = []; cssRuntime.waitingByClass.set("katex", bucket); }
        bucket.push(ent);
        return null;
    }

    const req = extractRequiredClasses(sel);
    const inlinedBody = inlineStaticVars(body, cssRuntime.safeInlineMap);
    const text = `${sel}{${inlinedBody}}`;
    let missing = null;
    for (let k = 0; k < req.length; k++) {
        if (!cssRuntime.knownClasses.has(req[k])) {
            missing = req[k];
            break;
        }
    }
    if (missing === null) {
        if (directToJit) cssRuntime.pendingJitRules.push(text);
        return text;
    }
    const ent = { text, req, active: false };
    let bucket = cssRuntime.waitingByClass.get(missing);
    if (!bucket) { bucket = []; cssRuntime.waitingByClass.set(missing, bucket); }
    bucket.push(ent);
    return null;
}

function shouldSkipConsolidateSheet(sheet) {
    const owner = sheet.ownerNode;
    if (!owner) return true;
    if (owner === cssRuntime.unifiedEl || owner === cssRuntime.jitEl) return true;
    if (owner.id === "dopame-all-icons-link") return true;
    if (owner.dataset && owner.dataset.dopameJit === "1") return true;
    const href = sheet.href || "";
    if (href.includes("dopame-bridge.css")) return true;
    if (owner.tagName === "LINK" && isThemeMediaMismatch(owner)) return true;
    // 跳过 Trilium 运行期动态改写位置的标签页/编辑器内联 <style>（不破坏 tab 定位与 CodeMirror style-mod）
    if (owner.tagName === "STYLE" && !owner.id) {
        try {
            const rules = sheet.cssRules;
            if (!rules || rules.length === 0) return true;
            const firstText = rules[0] ? rules[0].cssText : "";
            if (firstText.includes(".note-tab") || firstText.includes(".tab-row-") || firstText.includes(".cm-")) {
                return true;
            }
        } catch {
            return true;
        }
    }
    return false;
}

function resolveRelativeCssUrls(cssText, baseHref) {
    if (!baseHref || !cssText || !cssText.includes("url(")) return cssText;
    return cssText.replace(/url\(\s*(['"]?)([^)'"]+)\1\s*\)/g, (match, quote, rawUrl) => {
        const u = rawUrl.trim();
        if (!u || u.startsWith("data:") || u.startsWith("http:") || u.startsWith("https:") || u.startsWith("/") || u.startsWith("#") || u.startsWith("blob:")) {
            return match;
        }
        try {
            const resolved = new URL(u, baseHref);
            const pathOut = resolved.origin === window.location.origin
                ? resolved.pathname + resolved.search + resolved.hash
                : resolved.href;
            return `url("${pathOut}")`;
        } catch {
            return match;
        }
    });
}

function rebuildUnifiedStylesheets() {
    if (!isDesktopWorkspaceReady()) return;
    if (document.body && !document.body.classList.contains("backdrop-effects-disabled")) {
        document.body.classList.add("backdrop-effects-disabled");
    }

    ensureStyleHosts();

    // 1. 收集当前 DOM 所有类名 + 预热交互类名
    const known = new Set(PREWARMED_CLASSES);
    const allEls = document.getElementsByTagName("*");
    for (let i = 0; i < allEls.length; i++) {
        collectClassNamesFromAttr(allEls[i], known);
    }

    // 2. 收集所有源样式表的规则（即使之前被我们 disable 了，cssRules 依然完整可读）
    const rawNormalRules = []; // { sel, body }
    const whereRootDefs = new Map();
    const htmlRootDefs = new Map();
    const rootDefs = new Map();
    const htmlColonRootDefs = new Map();
    const nonRootDefinedVars = new Set();
    const fontFaces = [];
    const seenFontFaces = new Set();
    const sourceSheets = [];
    const varDefRe = /(--[a-zA-Z0-9_-]+)\s*:/g;
    const hasBsThemeAttr = Boolean(document.querySelector("[data-bs-theme]"));
    const isDarkBody = Boolean(document.body && document.body.classList.contains("dark-theme"));
    const backdropDisabled = Boolean(document.body && document.body.classList.contains("backdrop-effects-disabled"));

    for (const sheet of Array.from(document.styleSheets)) {
        if (shouldSkipConsolidateSheet(sheet)) continue;
        if (sheet.disabled && !cssRuntime.absorbedSheets.has(sheet)) continue;
        let cssRules;
        try { cssRules = sheet.cssRules; } catch { continue; }
        if (!cssRules || cssRules.length === 0) continue;
        sourceSheets.push(sheet);
        const sheetHref = sheet.href || window.location.href;

        for (let i = 0; i < cssRules.length; i++) {
            const r = cssRules[i];
            if (r.type === 5) { // FONT_FACE
                const txt = resolveRelativeCssUrls(r.cssText.replace(/\s+/g, " ").trim(), sheetHref);
                if (!seenFontFaces.has(txt)) {
                    seenFontFaces.add(txt);
                    fontFaces.push(txt);
                }
                continue;
            }
            if (r.type === 7 || r.type === 8) continue; // skip @keyframes
            if (r.type === 1) { // STYLE_RULE
                const txt = r.cssText;
                const brace = txt.indexOf("{");
                if (brace < 0) continue;
                let body = txt.slice(brace + 1, txt.lastIndexOf("}")).trim();
                if (!body) continue;
                if (body.includes("animation")) {
                    body = body.replace(/\banimation(?:-[a-z]+)?\s*:[^;]+;?/g, "").trim();
                    if (!body) continue;
                }
                body = resolveRelativeCssUrls(body, sheetHref);
                const sels = splitCssTopLevel(r.selectorText || txt.slice(0, brace), ",")
                    .filter((s) => s !== ":host" && !s.startsWith(":host("));
                if (sels.length === 0) continue;

                const isRootSel = (s) => s === ":root" || s === ":where(:root)" || s === "html" || s === "html:root";
                const rootOnlySels = sels.filter(isRootSel);
                const nonRootSels = sels.filter((s) => !isRootSel(s));

                if (rootOnlySels.length > 0) {
                    const decls = splitCssTopLevel(body, ";");
                    const nonVarHtmlDecls = [];
                    const hasHtmlColonRoot = rootOnlySels.includes("html:root");
                    const hasRoot = rootOnlySels.includes(":root");
                    const hasHtml = rootOnlySels.includes("html");
                    const target = hasHtmlColonRoot ? htmlColonRootDefs : (hasRoot ? rootDefs : (hasHtml ? htmlRootDefs : whereRootDefs));
                    for (let d = 0; d < decls.length; d++) {
                        const col = decls[d].indexOf(":");
                        if (col < 0) continue;
                        const k = decls[d].slice(0, col).trim();
                        const v = decls[d].slice(col + 1).trim();
                        if (!k || v === "") continue;
                        if (k.startsWith("--") || hasRoot || hasHtmlColonRoot || !hasHtml) {
                            target.set(k, v);
                        } else {
                            nonVarHtmlDecls.push(`${k}:${v}`);
                        }
                    }
                    if (hasHtml && nonVarHtmlDecls.length > 0) {
                        rawNormalRules.push({ sel: "html", body: nonVarHtmlDecls.join(";") });
                    }
                }
                if (nonRootSels.length === 0) continue;

                // 过滤当前主题下绝不命中的死分支（[data-bs-theme] / 非暗黑时的 body.dark-theme / background-effects）
                const effectiveNonRoot = nonRootSels.filter((s) => {
                    if (!hasBsThemeAttr && s.includes("data-bs-theme")) return false;
                    if (!isDarkBody && s.includes("body.dark-theme")) return false;
                    if (backdropDisabled && s.includes(".background-effects") && !s.includes(":not(.background-effects)")) return false;
                    return true;
                });
                if (effectiveNonRoot.length === 0) continue;

                // 记录非 :root 规则里覆盖过的自定义属性，避免错误内联
                if (body.includes("--")) {
                    varDefRe.lastIndex = 0;
                    let m;
                    while ((m = varDefRe.exec(body)) !== null) {
                        nonRootDefinedVars.add(m[1]);
                    }
                }
                for (let s = 0; s < effectiveNonRoot.length; s++) {
                    rawNormalRules.push({ sel: effectiveNonRoot[s], body });
                }
            }
        }
    }

    if (sourceSheets.length === 0) return;

    // 3. 按 CSS 优先级 (:where(:root) < html < :root < html:root) 合并并构建当前主题的安全静态内联表
    const allRootVars = new Map([...whereRootDefs, ...htmlRootDefs, ...rootDefs, ...htmlColonRootDefs]);
    const safeMap = new Map();
    for (const [k, v] of allRootVars) {
        if (!k.startsWith("--")) continue;
        if (nonRootDefinedVars.has(k) || shouldKeepRootVarDynamic(k)) continue;
        if (v.includes("!important") || v.trim() === "" || v.includes(`var(${k}`)) continue;
        safeMap.set(k, v);
    }
    // 传递展开静态变量自身引用
    for (let pass = 0; pass < 5; pass++) {
        let changed = false;
        for (const [k, v] of safeMap) {
            const nv = inlineStaticVars(v, safeMap, 1);
            if (nv !== v) {
                safeMap.set(k, nv);
                changed = true;
            }
        }
        if (!changed) break;
    }
    for (const [k, v] of Array.from(safeMap.entries())) {
        if (v.includes(`var(${k}`)) safeMap.delete(k);
    }

    // 4. 重置运行期状态并分拣活跃规则 / 延迟规则
    cssRuntime.jitRuleTexts = [];
    cssRuntime.knownClasses = known;
    cssRuntime.waitingByClass = new Map();
    cssRuntime.safeInlineMap = safeMap;
    cssRuntime.nonRootDefinedVars = nonRootDefinedVars;
    cssRuntime.prunedRootVars = new Map();
    cssRuntime.pendingJitRules = [];

    const activeRules = [];
    for (let i = 0; i < fontFaces.length; i++) {
        const res = registerParsedRule("", "", fontFaces[i], false);
        if (res) activeRules.push(res);
    }
    const seenActive = new Map();
    const activeNormal = [];
    for (let i = 0; i < rawNormalRules.length; i++) {
        const item = rawNormalRules[i];
        const res = registerParsedRule(item.sel, item.body, null, false);
        if (res) {
            seenActive.set(res, activeNormal.length);
            activeNormal.push(res);
        }
    }
    // 对活跃规则做精确去重（保留最后一次出现以保证层叠顺序）
    for (let i = 0; i < activeNormal.length; i++) {
        if (seenActive.get(activeNormal[i]) === i) {
            activeRules.push(activeNormal[i]);
        }
    }

    // 5. 剪裁未在当前活跃规则引用的 :root 动态变量（保留按需回填表）
    const remainingRoot = new Map();
    for (const [k, v] of allRootVars) {
        if (k.startsWith("--") && safeMap.has(k)) continue;
        remainingRoot.set(k, inlineStaticVars(v, safeMap));
    }
    const usedVars = new Set();
    const varUseRe = /var\(\s*(--[a-zA-Z0-9_-]+)/g;
    const queue = [];
    const markRefs = (txt) => {
        if (!txt || !txt.includes("var(")) return;
        varUseRe.lastIndex = 0;
        let m;
        while ((m = varUseRe.exec(txt)) !== null) {
            if (!usedVars.has(m[1])) {
                usedVars.add(m[1]);
                queue.push(m[1]);
            }
        }
    };
    for (let i = 0; i < activeRules.length; i++) markRefs(activeRules[i]);
    for (const k of remainingRoot.keys()) {
        if (shouldKeepRootVarDynamic(k) && !usedVars.has(k)) {
            usedVars.add(k);
            queue.push(k);
        }
    }
    while (queue.length > 0) {
        const k = queue.pop();
        const val = remainingRoot.get(k);
        if (val) markRefs(val);
    }

    const rootDecls = [];
    for (const [k, v] of remainingRoot) {
        if (!k.startsWith("--") || usedVars.has(k)) {
            rootDecls.push(`${k}:${v}`);
        } else {
            cssRuntime.prunedRootVars.set(k, v);
        }
    }

    const unifiedOutput = [];
    if (rootDecls.length > 0) unifiedOutput.push(`:root{${rootDecls.join(";")}}`);
    for (let i = 0; i < activeRules.length; i++) unifiedOutput.push(activeRules[i]);

    cssRuntime.unifiedEl.textContent = unifiedOutput.join("\n");
    cssRuntime.jitEl.textContent = "";

    for (let i = 0; i < sourceSheets.length; i++) {
        sourceSheets[i].disabled = true;
        cssRuntime.absorbedSheets.add(sourceSheets[i]);
    }

    // 同步 media 不匹配的主题表
    for (const link of document.querySelectorAll('link[rel="stylesheet"]')) {
        if (isThemeMediaMismatch(link)) {
            if (!link.disabled) link.disabled = true;
        }
    }

    cssRuntime.initialized = true;
    ensureDomClassObserver();
}

function absorbLateSheet(sheet) {
    if (!cssRuntime.initialized || !sheet || cssRuntime.absorbedSheets.has(sheet)) return;
    if (shouldSkipConsolidateSheet(sheet)) return;
    let cssRules;
    try { cssRules = sheet.cssRules; } catch { return; }
    if (!cssRules || cssRules.length === 0) return;
    // 若晚加载样式表体量较大或含 :root 变量定义（如主题/插件重载），直接触发单表重建以避免污染 JIT 表
    if (cssRules.length > 60) {
        cssRuntime.absorbedSheets.add(sheet);
        scheduleStylesheetRebuild(40);
        return;
    }
    cssRuntime.absorbedSheets.add(sheet);
    let added = 0;
    const sheetHref = sheet.href || window.location.href;
    for (let i = 0; i < cssRules.length; i++) {
        const r = cssRules[i];
        if (r.type === 7 || r.type === 8) continue;
        if (r.type === 5) {
            const ff = resolveRelativeCssUrls(r.cssText.replace(/\s+/g, " ").trim(), sheetHref);
            if (registerParsedRule("", "", ff, true)) added++;
        } else if (r.type === 1) {
            const txt = r.cssText;
            const brace = txt.indexOf("{");
            if (brace < 0) continue;
            let body = txt.slice(brace + 1, txt.lastIndexOf("}")).trim();
            if (!body) continue;
            if (body.includes("animation")) {
                body = body.replace(/\banimation(?:-[a-z]+)?\s*:[^;]+;?/g, "").trim();
                if (!body) continue;
            }
            body = resolveRelativeCssUrls(body, sheetHref);
            const sels = splitCssTopLevel(r.selectorText || txt.slice(0, brace), ",")
                .filter((s) => s !== ":host" && !s.startsWith(":host("));
            for (let s = 0; s < sels.length; s++) {
                if (registerParsedRule(sels[s], body, null, true)) added++;
            }
        }
    }
    sheet.disabled = true;
    if (added > 0 && !cssRuntime.jitFlushScheduled) {
        cssRuntime.jitFlushScheduled = true;
        queueMicrotask(flushJitRules);
    }
}

function ensureDomClassObserver() {
    if (cssRuntime.domObserver || !document.body) return;
    let lastDarkBody = document.body.classList.contains("dark-theme");
    cssRuntime.domObserver = new MutationObserver((muts) => {
        for (let i = 0; i < muts.length; i++) {
            const m = muts[i];
            if (m.type === "attributes") {
                if (m.target === document.body) {
                    const nowDark = document.body.classList.contains("dark-theme");
                    if (nowDark !== lastDarkBody) {
                        lastDarkBody = nowDark;
                        scheduleStylesheetRebuild(60);
                    }
                }
                const attr = m.target && m.target.getAttribute ? m.target.getAttribute("class") : null;
                if (attr) {
                    const parts = attr.trim().split(/\s+/);
                    for (let k = 0; k < parts.length; k++) {
                        if (parts[k]) activateKnownClass(parts[k]);
                    }
                }
            } else if (m.addedNodes && m.addedNodes.length) {
                for (let j = 0; j < m.addedNodes.length; j++) {
                    scanSubtreeClasses(m.addedNodes[j]);
                }
            }
        }
    });
    cssRuntime.domObserver.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["class"]
    });
}

function scheduleStylesheetRebuild(delayMs = 80) {
    clearTimeout(cssRuntime.rebuildTimer);
    cssRuntime.rebuildTimer = setTimeout(() => {
        cssRuntime.rebuildTimer = null;
        rebuildUnifiedStylesheets();
    }, delayMs);
}

function maintainStylesheets() {
    if (document.body && !document.body.classList.contains("backdrop-effects-disabled")) {
        document.body.classList.add("backdrop-effects-disabled");
    }
    if (!isDesktopWorkspaceReady()) {
        for (const link of document.querySelectorAll('link[rel="stylesheet"]')) {
            if (isThemeMediaMismatch(link) && !link.disabled) link.disabled = true;
        }
        return;
    }
    if (!cssRuntime.initialized) {
        rebuildUnifiedStylesheets();
        return;
    }
    for (const sheet of Array.from(document.styleSheets)) {
        if (!cssRuntime.absorbedSheets.has(sheet) && !shouldSkipConsolidateSheet(sheet)) {
            absorbLateSheet(sheet);
        }
    }
}

function syncIconPickerStylesheet() {
    const pickerOpen = Boolean(document.querySelector(".icon-picker-balloon"));
    let allLink = document.getElementById("dopame-all-icons-link");
    if (pickerOpen && !allLink) {
        allLink = document.createElement("link");
        allLink.id = "dopame-all-icons-link";
        allLink.rel = "stylesheet";
        allLink.href = "/api/icon-packs.css?all=1";
        document.head.appendChild(allLink);
    } else if (!pickerOpen && allLink) {
        allLink.remove();
    }
}

function installLocaleSyncHook() {
    if (window.__dopameLocaleHooked || typeof window.fetch !== "function") return;
    window.__dopameLocaleHooked = true;
    const origFetch = window.fetch.bind(window);
    window.fetch = function (input, init) {
        try {
            const url = typeof input === "string" ? input : (input && input.url) || "";
            const method = (init && init.method) || (input && input.method) || "GET";
            if (method.toUpperCase() === "PUT" && url.includes("/api/options/locale/")) {
                const seg = decodeURIComponent(url.split("/api/options/locale/")[1].split(/[?#]/)[0] || "").toLowerCase();
                if (seg) setUiLang(seg === "cn" || seg === "tw" || seg.startsWith("zh") ? "zh" : "en");
            }
        } catch {}
        return origFetch(input, init);
    };
}

function installFluencyTransitions() {
    if (window.__dopameFluencyInstalled) return;
    window.__dopameFluencyInstalled = true;

    let navBarDelayTimer = null;
    let navBarFinishTimer = null;
    let navBarActive = false;
    let optNode = null;
    let optClearTimer = null;
    let paneEnterTimer = null;
    let hashFallbackTimer = null;
    let lastAnimatedNoteId = "";

    function ensureNavBar() {
        const center = document.getElementById("center-pane");
        if (!center) return null;
        let bar = document.getElementById("dopame-nav-bar");
        if (!bar) {
            bar = document.createElement("div");
            bar.id = "dopame-nav-bar";
            bar.setAttribute("aria-hidden", "true");
            center.appendChild(bar);
        } else if (bar.parentNode !== center) {
            center.appendChild(bar);
        }
        return bar;
    }

    function clearOptimisticNode() {
        clearTimeout(optClearTimer);
        optClearTimer = null;
        if (optNode) {
            optNode.classList.remove("dopame-optimistic-active");
            optNode = null;
        }
    }

    function startNavProgress() {
        clearTimeout(navBarDelayTimer);
        clearTimeout(navBarFinishTimer);
        // 仅在切换耗时超过 100ms 时显示顶部细线进度条，瞬间切页不闪烁
        navBarDelayTimer = setTimeout(() => {
            navBarDelayTimer = null;
            const bar = ensureNavBar();
            if (!bar) return;
            navBarActive = true;
            bar.classList.remove("finishing");
            bar.classList.add("loading");
        }, 100);
    }

    function finishNavProgress() {
        clearTimeout(navBarDelayTimer);
        navBarDelayTimer = null;
        if (!navBarActive) return;
        navBarActive = false;
        const bar = document.getElementById("dopame-nav-bar");
        if (!bar) return;
        bar.classList.remove("loading");
        bar.classList.add("finishing");
        clearTimeout(navBarFinishTimer);
        navBarFinishTimer = setTimeout(() => {
            navBarFinishTimer = null;
            bar.classList.remove("finishing");
        }, 260);
    }

    function triggerPaneEnter() {
        clearTimeout(hashFallbackTimer);
        hashFallbackTimer = null;
        const noteId = getActiveNoteIdFromHash();
        if (!noteId || noteId === lastAnimatedNoteId) return;
        lastAnimatedNoteId = noteId;
        clearOptimisticNode();
        finishNavProgress();

        const activeSplit = document.querySelector(".note-split:not(.hidden-ext):not(.hidden-int)");
        const target = activeSplit
            ? (activeSplit.querySelector(".scrolling-container") || activeSplit.querySelector(".note-detail-printable") || activeSplit)
            : null;
        if (!target) return;

        clearTimeout(paneEnterTimer);
        target.classList.remove("dopame-pane-enter");
        requestAnimationFrame(() => {
            target.classList.add("dopame-pane-enter");
            paneEnterTimer = setTimeout(() => {
                paneEnterTimer = null;
                target.classList.remove("dopame-pane-enter");
            }, 165);
        });
    }

    // 0ms 乐观响应：点击左侧笔记树或标签页时立即给出高亮反馈
    document.addEventListener("pointerdown", (e) => {
        const t = e.target;
        if (!t || !t.closest) return;
        if (t.closest(".fancytree-expander")) return;
        const node = t.closest(".fancytree-node");
        if (node && !node.classList.contains("fancytree-active")) {
            clearOptimisticNode();
            optNode = node;
            node.classList.add("dopame-optimistic-active");
            optClearTimer = setTimeout(clearOptimisticNode, 420);
            startNavProgress();
            return;
        }
        const tab = t.closest(".note-tab");
        if (tab && !tab.hasAttribute("active") && !t.closest(".note-tab-close")) {
            startNavProgress();
        }
    }, { capture: true, passive: true });

    window.addEventListener("hashchange", () => {
        startNavProgress();
        clearTimeout(hashFallbackTimer);
        // 若两篇笔记同名导致 <title> 不变，110ms 后兜底触发单次入场过渡
        hashFallbackTimer = setTimeout(() => {
            hashFallbackTimer = null;
            triggerPaneEnter();
        }, 110);
    }, { passive: true });

    const titleEl = document.querySelector("head > title");
    if (titleEl) {
        const titleObs = new MutationObserver(() => {
            triggerPaneEnter();
        });
        titleObs.observe(titleEl, { childList: true, characterData: true, subtree: true });
    }
}

function init() {
    installLocaleSyncHook();
    installHiddenForceGraphGate();
    installPostFormBridge();
    installFluencyTransitions();
    registerAcdeActions();
    getCsrfToken(true);
    maintainStylesheets();
    if (window.matchMedia) {
        try {
            const mq = window.matchMedia("(prefers-color-scheme: dark)");
            if (mq.addEventListener) mq.addEventListener("change", () => scheduleStylesheetRebuild(60));
        } catch {
            // ignore
        }
    }
    const isThemeLink = (el) => {
        if (!el || el.nodeType !== 1 || el.tagName !== "LINK") return false;
        if ((el.rel || el.getAttribute("rel") || "").toLowerCase() !== "stylesheet") return false;
        const href = el.getAttribute("href") || el.href || "";
        return el.hasAttribute("data-theme-stylesheet") || el.hasAttribute("data-theme-base") || href.includes("theme-") || href.includes("/api/notes/download/");
    };
    const headObserver = new MutationObserver((muts) => {
        let sawTheme = false;
        let sawOther = false;
        for (let i = 0; i < muts.length; i++) {
            const m = muts[i];
            if (m.type === "attributes") {
                if (isThemeLink(m.target)) sawTheme = true;
                continue;
            }
            const removed = m.removedNodes;
            for (let j = 0; j < removed.length; j++) {
                if (isThemeLink(removed[j])) sawTheme = true;
            }
            const added = m.addedNodes;
            for (let j = 0; j < added.length; j++) {
                const n = added[j];
                if (!n || n.nodeType !== 1) continue;
                if (n === cssRuntime.unifiedEl || n === cssRuntime.jitEl || n.id === "dopame-all-icons-link" || (n.dataset && n.dataset.dopameJit === "1")) continue;
                if (n.tagName === "LINK" && (n.rel || "").toLowerCase() === "stylesheet") {
                    const href = n.getAttribute("href") || n.href || "";
                    if (href.includes("dopame-bridge.css")) continue;
                    const theme = isThemeLink(n);
                    if (theme) sawTheme = true;
                    else sawOther = true;
                    n.addEventListener("load", () => {
                        if (theme) scheduleStylesheetRebuild(60);
                        else if (n.sheet) absorbLateSheet(n.sheet);
                    }, { once: true });
                } else if (n.tagName === "STYLE") {
                    sawOther = true;
                }
            }
        }
        if (sawTheme) {
            scheduleStylesheetRebuild(100);
        } else if (sawOther) {
            setTimeout(maintainStylesheets, 60);
        }
    });
    if (document.head) {
        headObserver.observe(document.head, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ["media", "href"]
        });
    }
    mountDock();
    applySemanticLabels();
    window.addEventListener("hashchange", () => setTimeout(applySemanticLabels, 300));
    let labelTimer = null;
    const observer = new MutationObserver(() => {
        if (labelTimer) return;
        labelTimer = setTimeout(() => {
            labelTimer = null;
            mountDock();
            syncIconPickerStylesheet();
            applySemanticLabels();
            if (!cssRuntime.initialized && isDesktopWorkspaceReady()) {
                rebuildUnifiedStylesheets();
            }
        }, 250);
    });
    observer.observe(document.body || document.documentElement, { childList: true });
    setTimeout(() => { mountDock(); maintainStylesheets(); }, 400);
    setTimeout(() => { mountDock(); maintainStylesheets(); }, 1500);
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
} else {
    init();
}
