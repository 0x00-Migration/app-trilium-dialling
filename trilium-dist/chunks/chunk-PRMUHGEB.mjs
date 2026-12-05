import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
var t={"claude-agent":"Claude Code","copilot-agent":"GitHub Copilot","antigravity-agent":"Google Antigravity","codex-agent":"OpenAI Codex"},r=new Map;function i(o,e){r.set(o,e)}function s(){r.clear()}async function a(o){let e=r.get(o);if(!e)throw new Error(`The ${t[o]} provider is not available in this build.`);return await e()}export{t as a,i as b,s as c,a as d};
