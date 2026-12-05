let csrfTokenCache = null;

async function getCsrfToken(forceRefresh = false) {
    if (!forceRefresh && csrfTokenCache) return csrfTokenCache;
    try {
        const resp = await fetch("/bootstrap", { cache: "no-store", credentials: "include" });
        if (resp.ok) {
            const data = await resp.json();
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
            content: `<h2>快速收件箱</h2>${entryHtml}`,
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
                    <button type="button" class="dopame-modal-close" id="dopame-modal-close" aria-label="关闭弹窗">关闭</button>
                </div>
                <div class="dopame-modal-body" id="dopame-modal-body"></div>
            </div>
        `;
        backdrop.addEventListener("click", (e) => {
            if (e.target === backdrop) closeModal();
        });
        document.body.appendChild(backdrop);
        document.getElementById("dopame-modal-close").addEventListener("click", closeModal);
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
    const sid = openModal("笔记库统计", "<p>加载中...</p>");
    try {
        const resp = await fetch("/api/dopame/analytics", { cache: "no-store" });
        const data = await resp.json();
        if (sid !== modalSessionId) return;
        if (!data.initialized) {
            openModal("笔记库统计", "<p>请先完成初始化并登录。</p>");
            return;
        }
        openModal("笔记库统计", (container) => {
            const tagsHtml = (data.topTags || []).length
                ? data.topTags.map((t) => `<span class="dopame-tag">#${escapeHtml(t.name)} (${t.cnt})</span>`).join("")
                : `<span class="dopame-muted">暂无标签</span>`;

            container.innerHTML = `
                <div class="dopame-stats-grid">
                    <div class="dopame-stat-card"><div class="dopame-stat-value">${data.totalNotes}</div><div class="dopame-stat-label">笔记总数</div></div>
                    <div class="dopame-stat-card"><div class="dopame-stat-value">${data.totalWords}</div><div class="dopame-stat-label">字数统计</div></div>
                    <div class="dopame-stat-card"><div class="dopame-stat-value">${data.revisionCount}</div><div class="dopame-stat-label">修订版本</div></div>
                    <div class="dopame-stat-card"><div class="dopame-stat-value">${data.attachmentCount}</div><div class="dopame-stat-label">附件数</div></div>
                </div>
                <div class="dopame-section-title">常用标签</div>
                <div class="dopame-tag-list">${tagsHtml}</div>
                <div class="dopame-section-title">最近更新</div>
                <ul class="dopame-list" id="dopame-recent-list"></ul>
                <div class="dopame-section-title">空白笔记 (${(data.emptyNotes || []).length})</div>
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
                emptyList.innerHTML = `<li class="dopame-list-item dopame-muted">暂无空白文本笔记</li>`;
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
            openModal("笔记库统计", `<p>加载失败：${escapeHtml(err.message)}</p>`);
        }
    }
}

async function openTemplatesModal() {
    const sid = openModal("笔记模板", "<p>加载中...</p>");
    try {
        const resp = await fetch("/api/dopame/templates", { cache: "no-store" });
        const data = await resp.json();
        if (sid !== modalSessionId) return;
        const templates = data.templates || [];
        const activeParent = getActiveNoteIdFromHash();

        openModal("笔记模板", (container) => {
            container.innerHTML = `
                <label class="dopame-label">新笔记标题</label>
                <input type="text" id="dopame-tpl-title" class="dopame-input" placeholder="留空则使用模板名 + 日期" aria-label="新笔记标题" />
                <div class="dopame-muted" style="margin-bottom:10px;font-size:12px;">父节点：<code>${escapeHtml(activeParent)}</code></div>
                <div id="dopame-tpl-list"></div>
                <hr class="dopame-hr" />
                <div class="dopame-section-title">新建自定义模板</div>
                <input type="text" id="dopame-custom-tpl-name" class="dopame-input" placeholder="模板名称，例如：周会记录" aria-label="自定义模板名称" />
                <textarea id="dopame-custom-tpl-content" class="dopame-textarea" placeholder="支持 HTML 或纯文本，可使用 {{date}} 和 {{title}}" aria-label="自定义模板正文"></textarea>
                <button type="button" id="dopame-save-tpl-btn" class="dopame-btn">保存模板</button>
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
                useBtn.textContent = "新建笔记";
                useBtn.addEventListener("click", async () => {
                    const customTitle = container.querySelector("#dopame-tpl-title").value.trim();
                    const finalTitle = customTitle || `${tpl.name.split(" ")[0]} - ${formatToday()}`;
                    useBtn.disabled = true;
                    useBtn.textContent = "创建中...";
                    try {
                        const created = await createTriliumNote({
                            title: finalTitle,
                            parentNoteId: activeParent || "root",
                            templateId: tpl.id
                        });
                        showToast(`已创建：${created.title}`);
                        closeModal();
                        if (created.noteId) navigateToNote(created.noteId);
                    } catch (err) {
                        showToast(`创建失败：${err.message}`);
                        useBtn.disabled = false;
                        useBtn.textContent = "新建笔记";
                    }
                });
                actionsBox.appendChild(useBtn);

                if (!tpl.builtin) {
                    const delBtn = document.createElement("button");
                    delBtn.type = "button";
                    delBtn.className = "dopame-btn dopame-btn-secondary";
                    delBtn.textContent = "删除";
                    delBtn.addEventListener("click", async () => {
                        delBtn.disabled = true;
                        try {
                            const r = await fetch(`/api/dopame/templates?id=${encodeURIComponent(tpl.id)}`, { method: "DELETE" });
                            if (!r.ok) throw new Error(`HTTP ${r.status}`);
                            showToast("已删除模板");
                            openTemplatesModal();
                        } catch (err) {
                            showToast(`删除失败：${err.message}`);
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
                    showToast("请填写模板名称和内容");
                    return;
                }
                const saveBtn = container.querySelector("#dopame-save-tpl-btn");
                saveBtn.disabled = true;
                saveBtn.textContent = "保存中...";
                try {
                    const r = await fetch("/api/dopame/templates", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ name, content })
                    });
                    if (r.ok) {
                        showToast(`已保存模板：${name}`);
                        openTemplatesModal();
                    } else {
                        showToast("保存失败");
                        saveBtn.disabled = false;
                        saveBtn.textContent = "保存模板";
                    }
                } catch (err) {
                    showToast(`保存失败：${err.message}`);
                    saveBtn.disabled = false;
                    saveBtn.textContent = "保存模板";
                }
            });
        });
    } catch (err) {
        if (sid === modalSessionId) {
            openModal("笔记模板", `<p>加载失败：${escapeHtml(err.message)}</p>`);
        }
    }
}

function openQuickCaptureModal() {
    openModal("快速收件箱", (container) => {
        container.innerHTML = `
            <p class="dopame-muted" style="margin-top:0;">内容会附带时间追加到 <code>Quick Capture Inbox</code>（快捷键 <code>Ctrl+Shift+K</code>）。</p>
            <textarea id="dopame-qc-text" class="dopame-textarea" placeholder="输入备忘、摘录或待办..." aria-label="快速记录内容"></textarea>
            <input type="text" id="dopame-qc-tag" class="dopame-input" placeholder="可选标签（如 idea、todo）" aria-label="快速记录标签" />
            <div style="display:flex;gap:8px;justify-content:flex-end;">
                <button type="button" id="dopame-qc-submit" class="dopame-btn">写入收件箱</button>
            </div>
        `;
        const textarea = container.querySelector("#dopame-qc-text");
        setTimeout(() => textarea.focus(), 30);

        container.querySelector("#dopame-qc-submit").addEventListener("click", async () => {
            const text = textarea.value.trim();
            const tag = container.querySelector("#dopame-qc-tag").value.trim();
            if (!text) {
                showToast("请输入内容");
                return;
            }
            const btn = container.querySelector("#dopame-qc-submit");
            btn.disabled = true;
            btn.textContent = "写入中...";
            try {
                const res = await quickCaptureEntry({ text, tag });
                showToast(`已写入 Quick Capture Inbox (${res.timestamp})`);
                closeModal();
            } catch (err) {
                showToast(`写入失败：${err.message}`);
                btn.disabled = false;
                btn.textContent = "写入收件箱";
            }
        });
    });
}

async function openExportInsightsModal() {
    const noteId = getActiveNoteIdFromHash();
    const sid = openModal("笔记信息与导出", "<p>加载中...</p>");
    try {
        const [insResp, expResp] = await Promise.all([
            fetch(`/api/dopame/note-insights?noteId=${encodeURIComponent(noteId)}`, { cache: "no-store" }),
            fetch(`/api/dopame/export-md?noteId=${encodeURIComponent(noteId)}&includeChildren=true`, { cache: "no-store" })
        ]);
        const ins = await insResp.json();
        const exp = await expResp.json();
        if (sid !== modalSessionId) return;

        if (!ins.ok) {
            openModal("笔记信息与导出", `<p>无法读取当前笔记：${escapeHtml(ins.error || "未知错误")}</p>`);
            return;
        }

        openModal(`笔记导出 · ${ins.title || noteId}`, (container) => {
            const tagsHtml = (ins.tags || []).length
                ? ins.tags.map((t) => `<span class="dopame-tag">#${escapeHtml(t.name)}${t.value ? "=" + escapeHtml(t.value) : ""}</span>`).join("")
                : `<span class="dopame-muted">无标签</span>`;
            const backlinksHtml = (ins.backlinks || []).length
                ? ins.backlinks.map((b) => `<button type="button" class="dopame-tag dopame-backlink-jump" data-id="${escapeHtml(b.noteId)}" style="cursor:pointer;">${escapeHtml(b.title)}</button>`).join("")
                : `<span class="dopame-muted">无反向引用</span>`;

            container.innerHTML = `
                <div class="dopame-stats-grid">
                    <div class="dopame-stat-card"><div class="dopame-stat-value">${ins.wordCount}</div><div class="dopame-stat-label">本篇字数</div></div>
                    <div class="dopame-stat-card"><div class="dopame-stat-value">${ins.readingMinutes} min</div><div class="dopame-stat-label">阅读时间</div></div>
                    <div class="dopame-stat-card"><div class="dopame-stat-value">${ins.revisionCount}</div><div class="dopame-stat-label">修订历史</div></div>
                    <div class="dopame-stat-card"><div class="dopame-stat-value">${(ins.children || []).length}</div><div class="dopame-stat-label">子笔记</div></div>
                </div>
                <div class="dopame-section-title">标签</div>
                <div class="dopame-tag-list">${tagsHtml}</div>
                <div class="dopame-section-title">反向链接</div>
                <div class="dopame-tag-list">${backlinksHtml}</div>
                <div class="dopame-section-title">Markdown 预览（含 YAML Frontmatter，共 ${exp.noteCount || 1} 篇）</div>
                <div style="display:flex;gap:8px;margin-bottom:8px;flex-wrap:wrap;">
                    <button type="button" id="dopame-copy-md" class="dopame-btn">复制 Markdown</button>
                    <a class="dopame-btn dopame-btn-secondary" style="text-decoration:none;" href="/api/dopame/export-md?noteId=${encodeURIComponent(noteId)}&includeChildren=true&download=1" download>下载当前分支 .md</a>
                    <a class="dopame-btn dopame-btn-secondary" style="text-decoration:none;" href="/api/dopame/export-md?noteId=root&includeChildren=true&download=1" download>下载整库 .md</a>
                </div>
                <pre class="dopame-pre" id="dopame-md-preview"></pre>
            `;
            container.querySelector("#dopame-md-preview").textContent = exp.markdown || "";

            container.querySelector("#dopame-copy-md").addEventListener("click", async () => {
                try {
                    await navigator.clipboard.writeText(exp.markdown || "");
                    showToast("已复制到剪贴板");
                } catch {
                    showToast("复制失败，请使用下载按钮");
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
            openModal("笔记信息与导出", `<p>加载失败：${escapeHtml(err.message)}</p>`);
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
    return Boolean(document.querySelector(".tree-wrapper, #launcher-pane, .note-split, .fancytree-container"));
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
        <button type="button" class="dopame-launcher-btn" id="dopame-btn-analytics" title="笔记库统计" aria-label="笔记库统计">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
        </button>
        <button type="button" class="dopame-launcher-btn" id="dopame-btn-templates" title="笔记模板" aria-label="笔记模板">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>
        </button>
        <button type="button" class="dopame-launcher-btn" id="dopame-btn-capture" title="快速收件箱 (Ctrl+Shift+K)" aria-label="快速收件箱">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>
        </button>
        <button type="button" class="dopame-launcher-btn" id="dopame-btn-export" title="笔记信息与 Markdown 导出" aria-label="笔记信息与 Markdown 导出">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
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
                showToast("请输入知识库密码");
                pw.focus();
                return;
            }
        }
        if (actionUrl.pathname === "/set-password") {
            const pw1 = form.querySelector('input[name="password1"]');
            const pw2 = form.querySelector('input[name="password2"]');
            if (pw1 && !pw1.value) {
                showToast("请设置密码");
                pw1.focus();
                return;
            }
            if (pw1 && pw2 && pw1.value !== pw2.value) {
                showToast("两次输入的密码不一致");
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
            showToast(`提交失败：${err?.message || err}`);
        }
    }, false);
}

// 合并上游分散样式表并按当前 DOM 裁剪，未命中规则按类名延迟按需插入，避免 libacde 样式重算卡顿
const cssOptimizer = {
    started: false,
    processedSheets: new WeakSet(),
    compiledEl: null,
    jitEl: null,
    compiledRules: [],
    deferredByClass: new Map(),
    hydratedClasses: new Set(),
    pendingAddedNodes: [],
    hydrateTimer: null,
    compileTimer: null,
    themeObserver: null
};

const CSS_DEAD_SELECTOR_RE = /\bbody\.mobile\b|\bbody\.ios\b|\.share-theme\b|\.ck-powered-by|\.ck-evaluation-badge|\.ck-accessibility-help|\.ML__/;
const CSS_ALWAYS_KEEP_RE = /\b(?:dropdown-menu|dropdown-item|modal-dialog|modal-content|modal-backdrop|context-menu|ck-balloon-panel|ck-dropdown__panel|ck-list__item|fancytree-active|fancytree-selected|fancytree-focused)\b/;
const CSS_PSEUDO_STRIP_RE = /::?(?:before|after|hover|focus|focus-visible|focus-within|active|visited|placeholder|selection|disabled|checked|enabled|empty|first-child|last-child|only-child|nth-child\([^)]*\)|nth-of-type\([^)]*\)|scrollbar[a-z-]*)/gi;

function absolutizeCssUrls(cssText, baseHref) {
    if (!baseHref || !cssText.includes("url(")) return cssText;
    return cssText.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/gi, (match, quote, rawUrl) => {
        const trimmed = rawUrl.trim();
        if (!trimmed || /^(?:data:|blob:|https?:|\/|#)/i.test(trimmed)) return match;
        try {
            const abs = new URL(trimmed, baseHref);
            return `url("${abs.pathname}${abs.search}${abs.hash}")`;
        } catch {
            return match;
        }
    });
}

function cleanHeavyDeclarations(cssText) {
    return cssText
        .replace(/backdrop-filter\s*:[^;{}]+;?/gi, "")
        .replace(/-webkit-backdrop-filter\s*:[^;{}]+;?/gi, "")
        .replace(/transition(?:-[a-z]+)?\s*:[^;{}]+;?/gi, "")
        .replace(/animation(?:-[a-z]+)?\s*:[^;{}]+;?/gi, "");
}

function isDarkModeActive() {
    const theme = window.glob?.theme || "";
    if (theme === "dark" || theme === "next-dark") return true;
    if (theme === "light" || theme === "next-light") return false;
    return Boolean(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
}

function collectCurrentDomClasses() {
    const cls = new Set();
    for (const el of document.querySelectorAll("*")) {
        if (el.classList && el.classList.length > 0) {
            for (const c of el.classList) cls.add(c);
        }
    }
    return cls;
}

function extractClassTokens(selector) {
    const m = selector.match(/\.[a-zA-Z_-][a-zA-Z0-9_-]*/g);
    return m ? m.map((s) => s.slice(1)) : [];
}

function compileUpstreamStylesheets(fullReset = false) {
    if (!isDesktopWorkspaceReady()) return;

    if (!cssOptimizer.compiledEl || !cssOptimizer.compiledEl.isConnected) {
        cssOptimizer.compiledEl = document.createElement("style");
        cssOptimizer.compiledEl.id = "dopame-compiled-css";
        document.head.appendChild(cssOptimizer.compiledEl);
    }
    if (!cssOptimizer.jitEl || !cssOptimizer.jitEl.isConnected) {
        cssOptimizer.jitEl = document.createElement("style");
        cssOptimizer.jitEl.id = "dopame-jit-css";
        document.head.appendChild(cssOptimizer.jitEl);
    }

    if (fullReset) {
        cssOptimizer.processedSheets = new WeakSet();
        cssOptimizer.compiledRules = [];
        cssOptimizer.deferredByClass.clear();
        cssOptimizer.hydratedClasses.clear();
        cssOptimizer.jitEl.textContent = "";
    }

    const dark = isDarkModeActive();
    const domClasses = collectCurrentDomClasses();
    let addedCompiled = 0;

    const processGroup = (group, baseHref, isIconPack) => {
        let rules;
        try {
            rules = group.cssRules;
        } catch {
            return;
        }
        if (!rules) return;
        for (const r of rules) {
            if (r.type === 5) { // @font-face
                cssOptimizer.compiledRules.push(absolutizeCssUrls(r.cssText, baseHref));
                addedCompiled++;
                continue;
            }
            if (r.type === 4) { // @media
                const cond = (r.conditionText || "").trim();
                const lower = cond.toLowerCase();
                if (lower.includes("print")) continue;
                if (lower.includes("prefers-color-scheme: dark") && !dark) continue;
                if (lower.includes("prefers-color-scheme: light") && dark) continue;
                if (lower.includes("max-width: 767") || lower.includes("max-width: 575")) continue;
                if (cond && window.matchMedia) {
                    try {
                        if (!window.matchMedia(cond).matches) continue;
                    } catch {
                        // keep if media query cannot be evaluated
                    }
                }
                processGroup(r, baseHref, isIconPack);
                continue;
            }
            if (r.type === 12) { // @supports，跳过不支持的条件（如 content-visibility）
                const cond = (r.conditionText || "").trim();
                if (cond.toLowerCase().includes("content-visibility")) continue;
                try {
                    if (typeof CSS === "undefined" || !CSS.supports(cond)) continue;
                } catch {
                    continue;
                }
                processGroup(r, baseHref, isIconPack);
                continue;
            }
            if (r.cssRules) {
                // Skip @container / @keyframes / unknown grouping rules
                if (r.type === 7 || r.type === 8) continue;
                processGroup(r, baseHref, isIconPack);
                continue;
            }
            if (r.type !== 1) continue; // CSSStyleRule only

            const sel = r.selectorText || "";
            if (!sel) continue;
            if (sel.includes(":has(") || sel.includes("ck-reset_all-excluded")) continue;
            if (CSS_DEAD_SELECTOR_RE.test(sel)) continue;

            const normalizedCss = cleanHeavyDeclarations(absolutizeCssUrls(r.cssText, baseHref));

            if (isIconPack) {
                const tokens = extractClassTokens(sel);
                const iconCls = tokens.find((t) => t.startsWith("bx") && t !== "bx") || tokens[0];
                if (!iconCls || domClasses.has(iconCls)) {
                    cssOptimizer.compiledRules.push(normalizedCss);
                    addedCompiled++;
                } else {
                    let bucket = cssOptimizer.deferredByClass.get(iconCls);
                    if (!bucket) {
                        bucket = [];
                        cssOptimizer.deferredByClass.set(iconCls, bucket);
                    }
                    bucket.push(normalizedCss);
                }
                continue;
            }

            // Always keep root/html/body/global rules or critical interactive overlays
            const tokens = extractClassTokens(sel);
            if (tokens.length === 0 || sel.includes(":root") || CSS_ALWAYS_KEEP_RE.test(sel)) {
                cssOptimizer.compiledRules.push(normalizedCss);
                addedCompiled++;
                continue;
            }

            // Fast pre-check: if ANY class token in selector is present in DOM (or matches querySelector)
            let matched = false;
            for (const t of tokens) {
                if (domClasses.has(t)) {
                    matched = true;
                    break;
                }
            }
            if (matched) {
                // Verify selector actually matches current DOM (with dynamic pseudo-classes stripped)
                const stripped = sel.replace(CSS_PSEUDO_STRIP_RE, "").trim();
                if (!stripped) {
                    matched = true;
                } else {
                    try {
                        matched = Boolean(document.querySelector(stripped));
                    } catch {
                        matched = true;
                    }
                }
            }

            if (matched) {
                cssOptimizer.compiledRules.push(normalizedCss);
                addedCompiled++;
            } else {
                // Index under its most specific (last) class token for instant JIT hydration if mounted later
                const key = tokens[tokens.length - 1];
                let bucket = cssOptimizer.deferredByClass.get(key);
                if (!bucket) {
                    bucket = [];
                    cssOptimizer.deferredByClass.set(key, bucket);
                }
                bucket.push(normalizedCss);
            }
        }
    };

    const origLen = cssOptimizer.compiledRules.length;
    const sheets = Array.from(document.styleSheets);
    for (const sheet of sheets) {
        if (cssOptimizer.processedSheets.has(sheet)) continue;
        const owner = sheet.ownerNode;
        if (owner === cssOptimizer.compiledEl || owner === cssOptimizer.jitEl) continue;
        const href = sheet.href || "";
        if (href.includes("dopame-bridge")) continue;

        // Skip sheets whose CSS rules aren't accessible yet
        try {
            if (!sheet.cssRules) continue;
        } catch {
            continue;
        }

        cssOptimizer.processedSheets.add(sheet);

        // Skip inactive light/dark theme-next sheet
        if (href.includes("theme-next-dark") && !dark) {
            sheet.disabled = true;
            continue;
        }
        if (href.includes("theme-next-light") && dark) {
            sheet.disabled = true;
            continue;
        }

        const isIconPack = href.includes("icon-packs.css");
        processGroup(sheet, href || window.location.href, isIconPack);
        sheet.disabled = true;
    }

    if (fullReset || origLen === 0) {
        if (addedCompiled > 0 || fullReset) {
            cssOptimizer.compiledEl.textContent = cssOptimizer.compiledRules.join("\n");
        }
    } else if (addedCompiled > 0 && cssOptimizer.compiledEl.sheet) {
        // Incrementally append new rules without re-parsing the entire stylesheet
        const targetSheet = cssOptimizer.compiledEl.sheet;
        for (let i = origLen; i < cssOptimizer.compiledRules.length; i++) {
            try {
                targetSheet.insertRule(cssOptimizer.compiledRules[i], targetSheet.cssRules.length);
            } catch {
                // skip uninsertable rule
            }
        }
    }
}

function flushJitHydration() {
    cssOptimizer.hydrateTimer = null;
    if (!cssOptimizer.jitEl || cssOptimizer.deferredByClass.size === 0) {
        cssOptimizer.pendingAddedNodes.length = 0;
        return;
    }
    const nodes = cssOptimizer.pendingAddedNodes.splice(0);
    const toAppend = [];

    const inspectEl = (el) => {
        if (!el || el.nodeType !== 1) return;
        if (el.classList && el.classList.length > 0) {
            for (const c of el.classList) {
                if (cssOptimizer.hydratedClasses.has(c)) continue;
                const bucket = cssOptimizer.deferredByClass.get(c);
                if (bucket) {
                    cssOptimizer.hydratedClasses.add(c);
                    cssOptimizer.deferredByClass.delete(c);
                    // Cap single-class burst so a rare widget never bloats total active rules
                    for (let i = 0; i < Math.min(bucket.length, 40); i++) {
                        toAppend.push(bucket[i]);
                    }
                }
            }
        }
    };

    for (const n of nodes) {
        if (!n || n.nodeType !== 1) continue;
        inspectEl(n);
        if (n.querySelectorAll) {
            for (const child of n.querySelectorAll("[class]")) inspectEl(child);
        }
    }

    if (toAppend.length > 0 && cssOptimizer.jitEl.sheet) {
        const jitSheet = cssOptimizer.jitEl.sheet;
        const maxJitRules = 650;
        for (const ruleCss of toAppend) {
            if (jitSheet.cssRules.length >= maxJitRules && !ruleCss.includes(".bx")) break;
            try {
                jitSheet.insertRule(ruleCss, jitSheet.cssRules.length);
            } catch {
                // ignore invalid rule
            }
        }
    }
}

function scheduleCssCompile(fullReset = false, delayMs = 200) {
    clearTimeout(cssOptimizer.compileTimer);
    cssOptimizer.compileTimer = setTimeout(() => compileUpstreamStylesheets(fullReset), delayMs);
}

function startCssOptimizer() {
    if (cssOptimizer.started || !isDesktopWorkspaceReady()) return;
    cssOptimizer.started = true;

    // Initial compile after lazy desktop CSS chunks settle
    scheduleCssCompile(false, 600);
    // Catch any late-loaded lazy sheets (~2.5s after boot)
    setTimeout(() => compileUpstreamStylesheets(false), 2500);

    // Watch <head> for dynamically loaded Vite CSS chunks or theme switches
    const headObs = new MutationObserver((mutations) => {
        let sawThemeChange = false;
        let sawNewSheet = false;
        for (const m of mutations) {
            for (const n of m.addedNodes) {
                if (n.nodeType !== 1) continue;
                if (n === cssOptimizer.compiledEl || n === cssOptimizer.jitEl) continue;
                if (n.tagName === "LINK" && n.rel === "stylesheet") {
                    if (n.hasAttribute("data-theme-stylesheet") || (n.href || "").includes("theme-")) {
                        sawThemeChange = true;
                    } else {
                        sawNewSheet = true;
                    }
                    n.addEventListener("load", () => scheduleCssCompile(sawThemeChange, 120), { once: true });
                } else if (n.tagName === "STYLE") {
                    sawNewSheet = true;
                }
            }
        }
        if (sawThemeChange) scheduleCssCompile(true, 250);
        else if (sawNewSheet) scheduleCssCompile(false, 200);
    });
    headObs.observe(document.head, { childList: true });

    // Watch newly added DOM subtrees for JIT rule hydration (<1ms)
    const domObs = new MutationObserver((mutations) => {
        if (cssOptimizer.deferredByClass.size === 0) return;
        for (const m of mutations) {
            for (const n of m.addedNodes) {
                if (n.nodeType === 1) cssOptimizer.pendingAddedNodes.push(n);
            }
        }
        if (cssOptimizer.pendingAddedNodes.length > 0 && !cssOptimizer.hydrateTimer) {
            cssOptimizer.hydrateTimer = setTimeout(flushJitHydration, 350);
        }
    });
    domObs.observe(document.body || document.documentElement, { childList: true, subtree: true });
}

function init() {
    installPostFormBridge();
    registerAcdeActions();
    mountDock();
    startCssOptimizer();
    applySemanticLabels();
    window.addEventListener("hashchange", () => setTimeout(applySemanticLabels, 300));
    let labelTimer = null;
    const observer = new MutationObserver(() => {
        if (labelTimer) return;
        labelTimer = setTimeout(() => {
            labelTimer = null;
            mountDock();
            startCssOptimizer();
            applySemanticLabels();
        }, 600);
    });
    observer.observe(document.body || document.documentElement, { childList: true });
    setTimeout(() => { mountDock(); startCssOptimizer(); }, 800);
    setInterval(() => { mountDock(); startCssOptimizer(); }, 1500);
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
} else {
    init();
}
