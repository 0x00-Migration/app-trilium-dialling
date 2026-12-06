import { Database } from "bun:sqlite";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { pathToFileURL } from "node:url";

const APP_DATA_DIR = process.env.ACDE_APP_DATA || process.cwd();
const TRILIUM_DATA_DIR = path.join(APP_DATA_DIR, "trilium-data");
const TEMPLATES_FILE = path.join(APP_DATA_DIR, "dopame-templates.json");
const TRILIUM_DIST_DIR = path.resolve(import.meta.dir, "../trilium-dist");
const SERVER_PORT = process.env.PORT || "8080";

fs.mkdirSync(TRILIUM_DATA_DIR, { recursive: true });

process.env.TRILIUM_DATA_DIR = TRILIUM_DATA_DIR;
process.env.TRILIUM_RESOURCE_DIR = TRILIUM_DIST_DIR;
process.env.TRILIUM_PORT = SERVER_PORT;
process.env.TRILIUM_ENV = "production";
process.env.NODE_ENV = "production";

// 未勾选记住登录时，冷启动清理临时 session；登录跳转期间通过标记文件跳过清理
const NAV_PRESERVE_MARKER = path.join(APP_DATA_DIR, ".nav-preserve");
let isPostLoginNav = false;
try {
    if (fs.existsSync(NAV_PRESERVE_MARKER)) {
        const ts = Number(fs.readFileSync(NAV_PRESERVE_MARKER, "utf8").trim() || "0");
        fs.unlinkSync(NAV_PRESERVE_MARKER);
        if (Date.now() - ts < 15000) {
            isPostLoginNav = true;
        }
    }
} catch {
    // ignore
}

if (!isPostLoginNav) {
    try {
        const initDbPath = path.join(TRILIUM_DATA_DIR, "document.db");
        if (fs.existsSync(initDbPath)) {
            const cleanDb = new Database(initDbPath);
            try {
                cleanDb.exec("DELETE FROM sessions WHERE json_extract(data, '$.cookie.originalMaxAge') IS NULL");
            } catch {
                // sessions table may not exist yet before DB initialization
            } finally {
                cleanDb.close();
            }
        }
    } catch {
        // ignore
    }
}

interface NoteTemplate {
    id: string;
    name: string;
    category: string;
    description: string;
    tags: string[];
    content: string;
    builtin?: boolean;
}

const BUILTIN_TEMPLATES_ZH: NoteTemplate[] = [
    {
        id: "meeting",
        name: "会议纪要",
        category: "工作",
        description: "议题、参会人、结论与待办",
        tags: ["meeting", "work"],
        builtin: true,
        content: `<h2>基本信息</h2><ul><li><strong>日期</strong>：{{date}}</li><li><strong>参会人</strong>：</li><li><strong>主题</strong>：{{title}}</li></ul><h2>讨论议题</h2><ol><li>议题一：</li><li>议题二：</li></ol><h2>结论</h2><ul><li>结论 1：</li></ul><h2>待办事项</h2><ul><li>[ ] 负责人 - 事项 - 截止日期</li></ul>`
    },
    {
        id: "cornell",
        name: "康奈尔笔记",
        category: "学习",
        description: "问题线索、正文记录与底部总结",
        tags: ["study", "cornell"],
        builtin: true,
        content: `<h2>线索问题</h2><ul><li>核心概念是什么？</li><li>解决了什么问题？</li></ul><h2>正文记录</h2><p>在此补充正文、代码示例与推导过程。</p><h2>总结</h2><blockquote><p>用几句话概括核心要点（{{date}}）。</p></blockquote>`
    },
    {
        id: "weekly",
        name: "项目周报",
        category: "工作",
        description: "本周完成、进行中、风险与下周安排",
        tags: ["weekly", "report"],
        builtin: true,
        content: `<h2>本周完成 ({{date}})</h2><ul><li>完成项 1</li><li>完成项 2</li></ul><h2>进行中</h2><ul><li>当前进度说明</li></ul><h2>风险与阻塞</h2><ul><li>需要协调的问题</li></ul><h2>下周安排</h2><ul><li>计划 1</li><li>计划 2</li></ul>`
    },
    {
        id: "adr",
        name: "架构决策记录 (ADR)",
        category: "研发",
        description: "记录背景、候选方案、结论与影响",
        tags: ["adr", "architecture"],
        builtin: true,
        content: `<h2>状态</h2><p><strong>Proposed / Accepted</strong> · {{date}}</p><h2>背景</h2><p>说明触发本次决策的业务或技术背景。</p><h2>决策</h2><p>说明最终采用的方案与理由。</p><h2>备选方案</h2><ul><li><strong>方案 A</strong>：优点 / 缺点</li><li><strong>方案 B</strong>：优点 / 缺点</li></ul><h2>影响</h2><ul><li>预期收益：</li><li>已知代价：</li></ul>`
    },
    {
        id: "daily",
        name: "每日复盘",
        category: "日常",
        description: "当日重点任务、记录与复盘",
        tags: ["daily", "journal"],
        builtin: true,
        content: `<h2>今日重点 ({{date}})</h2><ol><li>任务 1</li><li>任务 2</li><li>任务 3</li></ol><h2>随手记</h2><p></p><h2>复盘</h2><ul><li><strong>进展顺利的部分</strong>：</li><li><strong>待改进的部分</strong>：</li></ul>`
    }
];

const BUILTIN_TEMPLATES_EN: NoteTemplate[] = [
    {
        id: "meeting",
        name: "Meeting Notes",
        category: "Work",
        description: "Agenda, attendees, decisions, and action items",
        tags: ["meeting", "work"],
        builtin: true,
        content: `<h2>Overview</h2><ul><li><strong>Date</strong>: {{date}}</li><li><strong>Attendees</strong>:</li><li><strong>Topic</strong>: {{title}}</li></ul><h2>Agenda</h2><ol><li>Topic 1:</li><li>Topic 2:</li></ol><h2>Decisions</h2><ul><li>Decision 1:</li></ul><h2>Action Items</h2><ul><li>[ ] Owner - Task - Due date</li></ul>`
    },
    {
        id: "cornell",
        name: "Cornell Notes",
        category: "Study",
        description: "Cue questions, main notes, and bottom summary",
        tags: ["study", "cornell"],
        builtin: true,
        content: `<h2>Cue Questions</h2><ul><li>What is the core concept?</li><li>What problem does it solve?</li></ul><h2>Notes</h2><p>Write main ideas, code examples, and derivations here.</p><h2>Summary</h2><blockquote><p>Summarize the key takeaways in a few sentences ({{date}}).</p></blockquote>`
    },
    {
        id: "weekly",
        name: "Weekly Report",
        category: "Work",
        description: "Completed, in progress, blockers, and next week",
        tags: ["weekly", "report"],
        builtin: true,
        content: `<h2>Completed ({{date}})</h2><ul><li>Item 1</li><li>Item 2</li></ul><h2>In Progress</h2><ul><li>Current progress notes</li></ul><h2>Risks &amp; Blockers</h2><ul><li>Issues needing coordination</li></ul><h2>Next Week</h2><ul><li>Plan 1</li><li>Plan 2</li></ul>`
    },
    {
        id: "adr",
        name: "Architecture Decision Record (ADR)",
        category: "Engineering",
        description: "Context, options considered, decision, and consequences",
        tags: ["adr", "architecture"],
        builtin: true,
        content: `<h2>Status</h2><p><strong>Proposed / Accepted</strong> · {{date}}</p><h2>Context</h2><p>Describe the technical or product background motivating this decision.</p><h2>Decision</h2><p>State the chosen approach and rationale.</p><h2>Alternatives</h2><ul><li><strong>Option A</strong>: Pros / Cons</li><li><strong>Option B</strong>: Pros / Cons</li></ul><h2>Consequences</h2><ul><li>Expected benefits:</li><li>Trade-offs:</li></ul>`
    },
    {
        id: "daily",
        name: "Daily Review",
        category: "Daily",
        description: "Top priorities, quick log, and daily reflection",
        tags: ["daily", "journal"],
        builtin: true,
        content: `<h2>Top Priorities ({{date}})</h2><ol><li>Task 1</li><li>Task 2</li><li>Task 3</li></ol><h2>Log</h2><p></p><h2>Reflection</h2><ul><li><strong>What went well</strong>:</li><li><strong>What to improve</strong>:</li></ul>`
    }
];

function getBuiltinTemplates(lang: string): NoteTemplate[] {
    return lang === "zh" ? BUILTIN_TEMPLATES_ZH : BUILTIN_TEMPLATES_EN;
}

function getDocumentDbPath(): string {
    return path.join(TRILIUM_DATA_DIR, "document.db");
}

function openReadonlyDb(): Database | null {
    const dbPath = getDocumentDbPath();
    if (!fs.existsSync(dbPath)) return null;
    try {
        return new Database(dbPath, { readonly: true });
    } catch {
        return null;
    }
}

function isDbInitialized(db: Database | null): boolean {
    if (!db) return false;
    try {
        const row = db.query("SELECT value FROM options WHERE name = 'initialized'").get() as { value?: string } | null;
        return row?.value === "true";
    } catch {
        return false;
    }
}

function stripHtml(html: string): string {
    return html
        .replace(/<script[\s\S]*?<\/script>/gi, " ")
        .replace(/<style[\s\S]*?<\/style>/gi, " ")
        .replace(/<[^>]+>/g, " ")
        .replace(/&nbsp;/g, " ")
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/\s+/g, " ")
        .trim();
}

function countWords(text: string): number {
    if (!text) return 0;
    const cjkMatches = text.match(/[\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g) || [];
    const latinWords = text
        .replace(/[\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g, " ")
        .trim()
        .split(/\s+/)
        .filter(Boolean);
    return cjkMatches.length + latinWords.length;
}

function htmlToMarkdown(html: string): string {
    if (!html) return "";
    let md = html;
    md = md.replace(/<pre[^>]*><code[^>]*class="[^"]*language-([^"\s]+)[^"]*"[^>]*>([\s\S]*?)<\/code><\/pre>/gi, (_m, lang, code) => {
        return `\n\`\`\`${lang}\n${decodeEntities(code)}\n\`\`\`\n`;
    });
    md = md.replace(/<pre[^>]*><code[^>]*>([\s\S]*?)<\/code><\/pre>/gi, (_m, code) => {
        return `\n\`\`\`\n${decodeEntities(code)}\n\`\`\`\n`;
    });
    md = md.replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, "\n# $1\n");
    md = md.replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, "\n## $1\n");
    md = md.replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, "\n### $1\n");
    md = md.replace(/<h4[^>]*>([\s\S]*?)<\/h4>/gi, "\n#### $1\n");
    md = md.replace(/<h5[^>]*>([\s\S]*?)<\/h5>/gi, "\n##### $1\n");
    md = md.replace(/<h6[^>]*>([\s\S]*?)<\/h6>/gi, "\n###### $1\n");
    md = md.replace(/<blockquote[^>]*>([\s\S]*?)<\/blockquote>/gi, (_m, inner) => {
        return "\n" + stripHtml(inner).split("\n").map((l) => `> ${l}`).join("\n") + "\n";
    });
    md = md.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, "- $1\n");
    md = md.replace(/<hr\s*\/?>/gi, "\n---\n");
    md = md.replace(/<br\s*\/?>/gi, "\n");
    md = md.replace(/<(strong|b)[^>]*>([\s\S]*?)<\/\1>/gi, "**$2**");
    md = md.replace(/<(em|i)[^>]*>([\s\S]*?)<\/\1>/gi, "*$2*");
    md = md.replace(/<code[^>]*>([\s\S]*?)<\/code>/gi, "`$1`");
    md = md.replace(/<a[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, "[$2]($1)");
    md = md.replace(/<img[^>]*alt="([^"]*)"[^>]*src="([^"]*)"[^>]*\/?>/gi, "![$1]($2)");
    md = md.replace(/<img[^>]*src="([^"]*)"[^>]*\/?>/gi, "![]($1)");
    md = md.replace(/<\/p>/gi, "\n\n");
    md = md.replace(/<[^>]+>/g, "");
    md = decodeEntities(md);
    return md.replace(/\n{3,}/g, "\n\n").trim();
}

function decodeEntities(s: string): string {
    return s
        .replace(/&nbsp;/g, " ")
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'");
}

function loadCustomTemplates(): NoteTemplate[] {
    try {
        if (!fs.existsSync(TEMPLATES_FILE)) return [];
        const raw = fs.readFileSync(TEMPLATES_FILE, "utf8");
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function saveCustomTemplates(templates: NoteTemplate[]): void {
    fs.writeFileSync(TEMPLATES_FILE, JSON.stringify(templates, null, 2), "utf8");
}

function sendJson(res: http.ServerResponse, status: number, data: unknown): void {
    const body = JSON.stringify(data);
    res.writeHead(status, {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store"
    });
    res.end(body);
}

async function readJsonBody(req: http.IncomingMessage): Promise<any> {
    const chunks: Buffer[] = [];
    for await (const chunk of req) {
        chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
    }
    const text = Buffer.concat(chunks).toString("utf8").trim();
    return text ? JSON.parse(text) : {};
}

function blobToString(content: unknown): string {
    if (content === null || content === undefined) return "";
    if (typeof content === "string") return content;
    if (content instanceof Uint8Array) return Buffer.from(content).toString("utf8");
    return String(content);
}

async function handleDopameApi(req: http.IncomingMessage, res: http.ServerResponse): Promise<boolean> {
    const url = new URL(req.url || "/", "http://acde.local");
    const pathname = url.pathname;

    if (!pathname.startsWith("/api/dopame/")) {
        return false;
    }

    if (pathname === "/api/dopame/status" && req.method === "GET") {
        const db = openReadonlyDb();
        try {
            const initialized = isDbInitialized(db);
            let totalNotes = 0;
            if (initialized && db) {
                const row = db.query(
                    "SELECT COUNT(*) as cnt FROM notes WHERE isDeleted = 0 AND noteId NOT LIKE '\\_%' ESCAPE '\\'"
                ).get() as { cnt?: number } | null;
                totalNotes = Number(row?.cnt || 0);
            }
            sendJson(res, 200, {
                ok: true,
                initialized,
                totalNotes,
                appVersion: "0.108.0",
                dataDir: TRILIUM_DATA_DIR
            });
        } finally {
            db?.close();
        }
        return true;
    }

    if (pathname === "/api/dopame/analytics" && req.method === "GET") {
        const db = openReadonlyDb();
        try {
            if (!isDbInitialized(db) || !db) {
                sendJson(res, 200, { ok: true, initialized: false });
                return true;
            }
            const notes = db.query(`
                SELECT n.noteId, n.title, n.type, n.dateCreated, n.dateModified, b.content
                FROM notes n
                LEFT JOIN blobs b ON b.blobId = n.blobId
                WHERE n.isDeleted = 0 AND n.noteId NOT LIKE '\\_%' ESCAPE '\\'
            `).all() as Array<{
                noteId: string;
                title: string;
                type: string;
                dateCreated: string;
                dateModified: string;
                content: unknown;
            }>;

            const byType: Record<string, number> = {};
            let totalWords = 0;
            let totalChars = 0;
            const emptyNotes: Array<{ noteId: string; title: string }> = [];

            for (const n of notes) {
                byType[n.type] = (byType[n.type] || 0) + 1;
                if (n.type === "text" || n.type === "code") {
                    const plain = n.type === "text" ? stripHtml(blobToString(n.content)) : blobToString(n.content).trim();
                    const wc = countWords(plain);
                    totalWords += wc;
                    totalChars += plain.length;
                    if (wc === 0 && n.noteId !== "root" && emptyNotes.length < 20) {
                        emptyNotes.push({ noteId: n.noteId, title: n.title || "(无标题)" });
                    }
                }
            }

            const attachmentRow = db.query("SELECT COUNT(*) as cnt FROM attachments WHERE isDeleted = 0").get() as { cnt?: number } | null;
            const revisionRow = db.query("SELECT COUNT(*) as cnt FROM revisions").get() as { cnt?: number } | null;
            const topTags = db.query(`
                SELECT name, COUNT(*) as cnt
                FROM attributes
                WHERE isDeleted = 0 AND type = 'label'
                  AND name NOT IN ('iconClass', 'sorted', 'expanded', 'workspace', 'readOnly', 'archived', 'excludeFromNoteMap', 'disableInclusion', 'hideChildrenOverview', 'template', 'book', 'shareRoot', 'shareHiddenFromTree')
                GROUP BY name
                ORDER BY cnt DESC
                LIMIT 15
            `).all() as Array<{ name: string; cnt: number }>;

            const recentNotes = [...notes]
                .sort((a, b) => (b.dateModified || "").localeCompare(a.dateModified || ""))
                .slice(0, 10)
                .map((n) => ({
                    noteId: n.noteId,
                    title: n.title || "(无标题)",
                    type: n.type,
                    dateModified: n.dateModified
                }));

            sendJson(res, 200, {
                ok: true,
                initialized: true,
                totalNotes: notes.length,
                byType,
                totalWords,
                totalChars,
                estimatedReadingMinutes: Math.max(1, Math.round(totalWords / 250)),
                attachmentCount: Number(attachmentRow?.cnt || 0),
                revisionCount: Number(revisionRow?.cnt || 0),
                topTags,
                emptyNotes,
                recentNotes
            });
        } finally {
            db?.close();
        }
        return true;
    }

    if (pathname === "/api/dopame/export-md" && req.method === "GET") {
        const rootId = url.searchParams.get("noteId") || "root";
        const includeChildren = url.searchParams.get("includeChildren") !== "false";
        const download = url.searchParams.get("download") === "1";

        const db = openReadonlyDb();
        try {
            if (!isDbInitialized(db) || !db) {
                sendJson(res, 400, { ok: false, error: "Database not initialized yet." });
                return true;
            }

            const visited = new Set<string>();
            const sections: string[] = [];

            const getNoteStmt = db.query(`
                SELECT n.noteId, n.title, n.type, n.mime, n.dateCreated, n.dateModified, b.content
                FROM notes n
                LEFT JOIN blobs b ON b.blobId = n.blobId
                WHERE n.noteId = ? AND n.isDeleted = 0
            `);
            const getTagsStmt = db.query(`
                SELECT name, value FROM attributes
                WHERE noteId = ? AND isDeleted = 0 AND type = 'label'
            `);
            const getChildrenStmt = db.query(`
                SELECT noteId AS childNoteId FROM branches
                WHERE parentNoteId = ? AND isDeleted = 0
                ORDER BY notePosition ASC
            `);

            const walk = (noteId: string, depth: number) => {
                if (visited.has(noteId) || depth > 12 || sections.length >= 200) return;
                if (noteId.startsWith("_")) return;
                visited.add(noteId);

                const note = getNoteStmt.get(noteId) as {
                    noteId: string;
                    title: string;
                    type: string;
                    mime: string;
                    dateCreated: string;
                    dateModified: string;
                    content: unknown;
                } | null;
                if (!note) return;

                const tags = (getTagsStmt.all(noteId) as Array<{ name: string; value: string }>)
                    .map((t) => (t.value ? `${t.name}=${t.value}` : t.name));

                const rawContent = blobToString(note.content);
                let bodyMd = "";
                if (note.type === "text") {
                    bodyMd = htmlToMarkdown(rawContent);
                } else if (note.type === "code") {
                    const lang = (note.mime || "").split("/").pop() || "";
                    bodyMd = `\`\`\`${lang}\n${rawContent}\n\`\`\``;
                } else {
                    bodyMd = `*[${note.type} note]*`;
                }

                const frontmatter = [
                    "---",
                    `noteId: "${note.noteId}"`,
                    `title: "${(note.title || "").replace(/"/g, '\\"')}"`,
                    `type: "${note.type}"`,
                    `tags: [${tags.map((t) => `"${t.replace(/"/g, '\\"')}"`).join(", ")}]`,
                    `dateCreated: "${note.dateCreated || ""}"`,
                    `dateModified: "${note.dateModified || ""}"`,
                    "---"
                ].join("\n");

                const headingPrefix = "#".repeat(Math.min(depth + 1, 6));
                sections.push(`${frontmatter}\n\n${headingPrefix} ${note.title || "(无标题)"}\n\n${bodyMd}`);

                if (includeChildren) {
                    const children = getChildrenStmt.all(noteId) as Array<{ childNoteId: string }>;
                    for (const ch of children) {
                        walk(ch.childNoteId, depth + 1);
                    }
                }
            };

            walk(rootId, 0);
            const markdown = sections.join("\n\n---\n\n");
            const safeName = rootId.replace(/[^A-Za-z0-9_-]/g, "_") + "-export.md";

            if (download) {
                res.writeHead(200, {
                    "Content-Type": "text/markdown; charset=utf-8",
                    "Content-Disposition": `attachment; filename="${safeName}"`,
                    "Cache-Control": "no-store"
                });
                res.end(markdown);
                return true;
            }

            sendJson(res, 200, {
                ok: true,
                noteId: rootId,
                filename: safeName,
                noteCount: sections.length,
                markdown
            });
        } finally {
            db?.close();
        }
        return true;
    }

    if (pathname === "/api/dopame/templates" && req.method === "GET") {
        const lang = (url.searchParams.get("lang") || "en").toLowerCase().startsWith("zh") ? "zh" : "en";
        const custom = loadCustomTemplates();
        sendJson(res, 200, {
            ok: true,
            templates: [...getBuiltinTemplates(lang), ...custom]
        });
        return true;
    }

    if (pathname === "/api/dopame/templates" && req.method === "POST") {
        try {
            const body = await readJsonBody(req);
            const name = String(body.name || "").trim();
            const content = String(body.content || "").trim();
            if (!name || !content) {
                sendJson(res, 400, { ok: false, error: "Template name and content are required." });
                return true;
            }
            const custom = loadCustomTemplates();
            const tpl: NoteTemplate = {
                id: "custom-" + Date.now().toString(36),
                name,
                category: String(body.category || "自定义模板").trim(),
                description: String(body.description || "用户自定义模板").trim(),
                tags: Array.isArray(body.tags) ? body.tags.map(String) : ["custom-template"],
                content,
                builtin: false
            };
            custom.push(tpl);
            saveCustomTemplates(custom);
            sendJson(res, 201, { ok: true, template: tpl });
        } catch (err: any) {
            sendJson(res, 400, { ok: false, error: err?.message || "Invalid JSON" });
        }
        return true;
    }

    if (pathname === "/api/dopame/templates" && req.method === "DELETE") {
        const id = url.searchParams.get("id") || "";
        const custom = loadCustomTemplates().filter((t) => t.id !== id);
        saveCustomTemplates(custom);
        sendJson(res, 200, { ok: true });
        return true;
    }

    if (pathname === "/api/dopame/note-insights" && req.method === "GET") {
        const noteId = url.searchParams.get("noteId") || "root";
        const db = openReadonlyDb();
        try {
            if (!isDbInitialized(db) || !db) {
                sendJson(res, 200, { ok: true, initialized: false });
                return true;
            }
            const note = db.query(`
                SELECT n.noteId, n.title, n.type, n.mime, n.dateCreated, n.dateModified, b.content
                FROM notes n
                LEFT JOIN blobs b ON b.blobId = n.blobId
                WHERE n.noteId = ? AND n.isDeleted = 0
            `).get(noteId) as {
                noteId: string;
                title: string;
                type: string;
                mime: string;
                dateCreated: string;
                dateModified: string;
                content: unknown;
            } | null;

            if (!note) {
                sendJson(res, 404, { ok: false, error: `Note '${noteId}' not found` });
                return true;
            }

            const rawContent = blobToString(note.content);
            const plainText = note.type === "text" ? stripHtml(rawContent) : rawContent;
            const wordCount = countWords(plainText);

            const tags = db.query(`
                SELECT name, value FROM attributes
                WHERE noteId = ? AND isDeleted = 0 AND type = 'label'
            `).all(noteId) as Array<{ name: string; value: string }>;

            const children = db.query(`
                SELECT n.noteId, n.title, n.type
                FROM branches b
                JOIN notes n ON n.noteId = b.noteId
                WHERE b.parentNoteId = ? AND b.isDeleted = 0 AND n.isDeleted = 0
                ORDER BY b.notePosition ASC
            `).all(noteId) as Array<{ noteId: string; title: string; type: string }>;

            const revRow = db.query("SELECT COUNT(*) as cnt FROM revisions WHERE noteId = ?").get(noteId) as { cnt?: number } | null;

            const backlinks = db.query(`
                SELECT DISTINCT n.noteId, n.title
                FROM attributes a
                JOIN notes n ON n.noteId = a.noteId
                WHERE a.isDeleted = 0 AND a.type = 'relation' AND a.value = ? AND n.isDeleted = 0
                LIMIT 30
            `).all(noteId) as Array<{ noteId: string; title: string }>;

            sendJson(res, 200, {
                ok: true,
                noteId: note.noteId,
                title: note.title,
                type: note.type,
                mime: note.mime,
                dateCreated: note.dateCreated,
                dateModified: note.dateModified,
                contentHtml: rawContent,
                plainText,
                wordCount,
                charCount: plainText.length,
                readingMinutes: Math.max(1, Math.round(wordCount / 250)),
                revisionCount: Number(revRow?.cnt || 0),
                tags,
                children,
                backlinks
            });
        } finally {
            db?.close();
        }
        return true;
    }

    if (pathname === "/api/dopame/search" && req.method === "GET") {
        const q = (url.searchParams.get("q") || "").trim();
        const limit = Math.min(50, Math.max(1, Number(url.searchParams.get("limit") || 20)));
        const db = openReadonlyDb();
        try {
            if (!isDbInitialized(db) || !db) {
                sendJson(res, 200, { ok: true, results: [], initialized: false });
                return true;
            }
            const lowerQ = q.toLowerCase();
            const rows = db.query(`
                SELECT n.noteId, n.title, n.type, n.dateModified, b.content
                FROM notes n
                LEFT JOIN blobs b ON b.blobId = n.blobId
                WHERE n.isDeleted = 0 AND n.noteId NOT LIKE '\\_%' ESCAPE '\\'
                ORDER BY n.dateModified DESC
            `).all() as Array<{
                noteId: string;
                title: string;
                type: string;
                dateModified: string;
                content: unknown;
            }>;

            const results: Array<{ noteId: string; title: string; type: string; snippet: string; dateModified: string }> = [];
            for (const r of rows) {
                const plain = r.type === "text" ? stripHtml(blobToString(r.content)) : blobToString(r.content);
                const titleMatch = (r.title || "").toLowerCase().includes(lowerQ);
                const bodyIdx = lowerQ ? plain.toLowerCase().indexOf(lowerQ) : 0;
                if (!lowerQ || titleMatch || bodyIdx !== -1) {
                    let snippet = plain.slice(0, 160);
                    if (bodyIdx > 40) {
                        snippet = "..." + plain.slice(bodyIdx - 30, bodyIdx + 130) + "...";
                    }
                    results.push({
                        noteId: r.noteId,
                        title: r.title || "(无标题)",
                        type: r.type,
                        snippet,
                        dateModified: r.dateModified
                    });
                    if (results.length >= limit) break;
                }
            }
            sendJson(res, 200, { ok: true, query: q, count: results.length, results });
        } finally {
            db?.close();
        }
        return true;
    }

    return false;
}

const origCreateServer = http.createServer.bind(http);

(http as any).createServer = function patchedCreateServer(optionsOrListener: any, maybeListener?: any) {
    const hasOptions = typeof optionsOrListener !== "function";
    const listener: http.RequestListener | undefined = hasOptions ? maybeListener : optionsOrListener;

    const wrappedListener: http.RequestListener = (req, res) => {
        // AF_UNIX 连接下 remoteAddress 为空，兜底回环地址避免 express-rate-limit 报错
        if (req.socket && !req.socket.remoteAddress) {
            try {
                Object.defineProperty(req.socket, "remoteAddress", { value: "127.0.0.1", configurable: true });
            } catch {
                // ignore if non-configurable
            }
        }

        const urlStr = req.url || "/";

        if (urlStr.startsWith("/api/dopame/")) {
            handleDopameApi(req, res).catch((err) => {
                console.error("[dopame-api] error:", err);
                if (!res.headersSent) {
                    sendJson(res, 500, { ok: false, error: String(err?.message || err) });
                }
            });
            return;
        }

        // 补齐 Max-Age 防止跨页导航丢 session cookie
        const origSetHeader = res.setHeader.bind(res);
        (res as any).setHeader = function (name: string, value: any) {
            if (typeof name === "string" && name.toLowerCase() === "set-cookie" && value) {
                const list = Array.isArray(value) ? value.map(String) : [String(value)];
                const patched = list.map((c) => {
                    if (c.startsWith("trilium.sid=") && !/;\s*(Max-Age|Expires)=/i.test(c)) {
                        return `${c}; Max-Age=86400`;
                    }
                    return c;
                });
                return origSetHeader(name, Array.isArray(value) ? patched : patched[0]);
            }
            return origSetHeader(name, value);
        };

        // 认证表单的 302 转为 200 JSON，保留 Set-Cookie
        const isLoginPost = req.method === "POST" && urlStr.startsWith("/login");
        const isAuthPost = req.method === "POST"
            && (urlStr.startsWith("/login") || urlStr.startsWith("/set-password") || urlStr.startsWith("/logout"));
        const isBridgeFetch = req.headers["x-dopame-fetch"] === "1";

        if (isAuthPost) {
            const origWriteHead = res.writeHead.bind(res);
            const origEnd = res.end.bind(res);
            let redirectedTo: string | null = null;
            (res as any).writeHead = function (statusCode: number, statusMessageOrHeaders?: any, maybeHeaders?: any) {
                const hdrs = typeof statusMessageOrHeaders === "object" ? statusMessageOrHeaders : maybeHeaders;
                if (hdrs) {
                    for (const [k, v] of Object.entries(hdrs)) {
                        res.setHeader(k, v as any);
                    }
                }
                if (isLoginPost && statusCode >= 300 && statusCode < 400) {
                    const loc = String(res.getHeader("location") || "/");
                    if (!loc.includes("login")) {
                        try {
                            fs.writeFileSync(NAV_PRESERVE_MARKER, String(Date.now()), "utf8");
                        } catch {
                            // ignore
                        }
                    }
                }
                if (isBridgeFetch && statusCode >= 300 && statusCode < 400) {
                    redirectedTo = String(res.getHeader("location") || "/");
                    res.removeHeader("location");
                    res.removeHeader("content-length");
                    res.setHeader("content-type", "application/json; charset=utf-8");
                    return origWriteHead(200, res.getHeaders() as any);
                }
                return origWriteHead(statusCode, res.getHeaders() as any);
            };
            (res as any).end = function (chunk?: any, encoding?: any, cb?: any) {
                if (redirectedTo !== null) {
                    const payload = Buffer.from(JSON.stringify({ ok: true, redirect: redirectedTo }), "utf8");
                    return origEnd(payload, typeof chunk === "function" ? chunk : (typeof encoding === "function" ? encoding : cb));
                }
                return origEnd(chunk, encoding, cb);
            };
        }

        // 登录/初始化页注入打包样式与桥接脚本
        const pathname = urlStr.split("?")[0];
        if (req.method === "GET" && pathname === "/api/icon-packs.css") {
            const includeAll = urlStr.includes("all=1");
            const origWriteHead = res.writeHead.bind(res);
            const origWrite = res.write.bind(res);
            const origEnd = res.end.bind(res);
            let capturedStatus = 200;
            const chunks: Buffer[] = [];
            (res as any).writeHead = function (statusCode: number, statusMessageOrHeaders?: any, maybeHeaders?: any) {
                capturedStatus = statusCode;
                const hdrs = typeof statusMessageOrHeaders === "object" ? statusMessageOrHeaders : maybeHeaders;
                if (hdrs) {
                    for (const [k, v] of Object.entries(hdrs)) {
                        res.setHeader(k, v as any);
                    }
                }
                return res;
            };
            (res as any).write = function (chunk: any, encoding?: any, cb?: any) {
                if (chunk) {
                    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk, typeof encoding === "string" ? encoding as BufferEncoding : "utf8"));
                }
                if (typeof encoding === "function") encoding();
                else if (typeof cb === "function") cb();
                return true;
            };
            (res as any).end = function (chunk?: any, encoding?: any, cb?: any) {
                if (chunk && typeof chunk !== "function") {
                    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk, typeof encoding === "string" ? encoding as BufferEncoding : "utf8"));
                }
                const raw = Buffer.concat(chunks).toString("utf8");
                const optimized = capturedStatus === 200 ? optimizeIconPacksCss(raw, includeAll) : raw;
                const outBuf = Buffer.from(optimized, "utf8");
                res.removeHeader("content-length");
                res.setHeader("content-length", String(outBuf.length));
                origWriteHead(capturedStatus, res.getHeaders() as any);
                return origEnd(outBuf, typeof chunk === "function" ? chunk : (typeof encoding === "function" ? encoding : cb));
            };
        }

        if (req.method === "GET" && (pathname === "/login" || pathname === "/setup" || pathname === "/set-password")) {
            const BRIDGE_INJECT = `<link rel="stylesheet" href="/trilium-bundle.css"><link rel="stylesheet" href="/dopame-bridge.css"><script type="module" src="/dopame-bridge.js"></script>`;
            const origWriteHead = res.writeHead.bind(res);
            const origWrite = res.write.bind(res);
            const origEnd = res.end.bind(res);
            let capturedStatus = 200;
            const chunks: Buffer[] = [];
            let isHtml = false;
            const checkHtml = () => {
                const ct = String(res.getHeader("content-type") || "");
                return ct.includes("text/html");
            };
            (res as any).writeHead = function (statusCode: number, statusMessageOrHeaders?: any, maybeHeaders?: any) {
                capturedStatus = statusCode;
                const hdrs = typeof statusMessageOrHeaders === "object" ? statusMessageOrHeaders : maybeHeaders;
                if (hdrs) {
                    for (const [k, v] of Object.entries(hdrs)) {
                        res.setHeader(k, v as any);
                    }
                }
                isHtml = checkHtml();
                if (!isHtml) {
                    return origWriteHead(statusCode, res.getHeaders() as any);
                }
                return res;
            };
            (res as any).write = function (chunk: any, encoding?: any, cb?: any) {
                if (!isHtml) isHtml = checkHtml();
                if (!isHtml) return origWrite(chunk, encoding, cb);
                if (chunk) {
                    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk, typeof encoding === "string" ? encoding as BufferEncoding : "utf8"));
                }
                if (typeof encoding === "function") encoding();
                else if (typeof cb === "function") cb();
                return true;
            };
            (res as any).end = function (chunk?: any, encoding?: any, cb?: any) {
                if (!isHtml) isHtml = checkHtml();
                if (!isHtml) return origEnd(chunk, encoding, cb);
                if (chunk && typeof chunk !== "function") {
                    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk, typeof encoding === "string" ? encoding as BufferEncoding : "utf8"));
                }
                let html = Buffer.concat(chunks).toString("utf8");
                if (!html.includes("/dopame-bridge.js")) {
                    html = html.includes("</body>")
                        ? html.replace("</body>", `${BRIDGE_INJECT}</body>`)
                        : html + BRIDGE_INJECT;
                }
                const outBuf = Buffer.from(html, "utf8");
                res.removeHeader("content-length");
                res.setHeader("content-length", String(outBuf.length));
                origWriteHead(capturedStatus, res.getHeaders() as any);
                return origEnd(outBuf, typeof chunk === "function" ? chunk : (typeof encoding === "function" ? encoding : cb));
            };
        }

        if (listener) {
            return listener(req, res);
        }
    };

    if (hasOptions) {
        return origCreateServer(optionsOrListener, wrappedListener);
    }
    return origCreateServer(wrappedListener);
};

const USED_UI_ICONS: Set<string> = (() => {
    try {
        const raw = fs.readFileSync(path.join(TRILIUM_DIST_DIR, "used-icons.json"), "utf8");
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) return new Set(arr.map(String));
    } catch {
        // fallback to full icon pack
    }
    return new Set();
})();

function getDbUsedIcons(): Set<string> {
    const out = new Set<string>();
    const db = openReadonlyDb();
    if (!db) return out;
    try {
        const rows = db.query("SELECT DISTINCT value FROM attributes WHERE name = 'iconClass' AND isDeleted = 0").all() as Array<{ value?: string }>;
        for (const r of rows) {
            if (!r.value) continue;
            for (const m of String(r.value).matchAll(/\b(?:bx|bxs|bxl|tn-brand)-[a-z0-9-]+/g)) {
                out.add(m[0]);
            }
        }
    } catch {
        // ignore
    } finally {
        db.close();
    }
    return out;
}

let cachedIconCssAll: { key: string; body: string } | null = null;
let cachedIconCssFiltered: { key: string; body: string; ts: number } | null = null;

function optimizeIconPacksCss(css: string, includeAll: boolean): string {
    const cacheKey = `${css.length}:${css.slice(0, 64)}`;
    if (includeAll) {
        if (cachedIconCssAll && cachedIconCssAll.key === cacheKey) return cachedIconCssAll.body;
    } else if (cachedIconCssFiltered && cachedIconCssFiltered.key === cacheKey && Date.now() - cachedIconCssFiltered.ts < 30000) {
        return cachedIconCssFiltered.body;
    }

    const allowed = includeAll || USED_UI_ICONS.size === 0 ? null : new Set([...USED_UI_ICONS, ...getDbUsedIcons()]);
    const lines = css.split("\n");
    const out: string[] = [];
    for (const rawLine of lines) {
        const line = rawLine.trim();
        if (!line) continue;
        const m = line.match(/^\.(bx|tn-brand)\.((?:bx|bxs|bxl|tn-brand)-[a-z0-9-]+)(::?before\b.*)$/);
        if (m) {
            const [, base, icon, rest] = m;
            if (allowed && !allowed.has(icon)) continue;
            // Put specific icon class first so libacde indexes into 1-entry hash buckets instead of a 1898-entry .bx bucket
            out.push(`.${icon}.${base}${rest}`);
        } else {
            out.push(rawLine);
        }
    }
    const body = out.join("\n") + "\n";
    if (includeAll) {
        cachedIconCssAll = { key: cacheKey, body };
    } else {
        cachedIconCssFiltered = { key: cacheKey, body, ts: Date.now() };
    }
    return body;
}

// Boot Trilium server
const mainEntry = pathToFileURL(path.join(TRILIUM_DIST_DIR, "main.mjs")).href;
await import(mainEntry);
