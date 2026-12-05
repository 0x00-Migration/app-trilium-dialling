import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{b as $}from"./chunk-Z5AVRJ63.mjs";import{$b as P,ac as y,m as a}from"./chunk-5YX4RHWD.mjs";y();import{execFile as L}from"child_process";import{chmodSync as M,existsSync as b,mkdirSync as O,writeFileSync as F}from"fs";import o from"path";import{promisify as R}from"util";var d=R(L),u="__TRILIUM_SHELL_ENV__",T=1e4,H=5e3,w=`printf %s ${u}; env; printf %s ${u}`,C=["ANTHROPIC_","CLAUDE_","CODEX_","COPILOT_","GEMINI_","GH_","GITHUB_"];async function nn(n){if(process.env.FLATPAK_ID&&await A())return z(n);let e=x(process.env.PATH,n);if(e)return e;let t=await N();if(!t)return;let i=x(t,n);return i&&(process.env.PATH=G(process.env.PATH,t),a().info(`Adopted PATH from the login shell to reach ${n} at ${i}`)),i}async function en(n){let e=process.env.FLATPAK_ID;if(!(!e||await A()))return P("llm_providers.flatpak_sandbox",{cli:n,grantCommand:`flatpak override --user --talk-name=org.freedesktop.Flatpak ${e}`,revokeCommand:`flatpak override --user --no-talk-name=org.freedesktop.Flatpak ${e}`})}function D(n,e){let t=e?` ${_(`--env=PATH=${e}`)}`:"",i=C.map(r=>`${r}*`).join("|");return`#!/bin/sh
# Written by Trilium: runs ${n} outside the Flatpak sandbox.
set -- ${_(n)} "$@"
for var in $(env | sed -n 's/^\\([A-Za-z_][A-Za-z0-9_]*\\)=.*/\\1/p'); do
    case "$var" in
        ${i}) eval "set -- \\"--env=$var=\\\${$var}\\" \\"\\$@\\"" ;;
    esac
done
case "$PWD" in
    "$HOME" | "$HOME"/*) ;;
    *) cd "$HOME" || exit 1 ;;
esac
exec flatpak-spawn --host --watch-bus${t} "$@"
`}function tn(n){let e;return{resolve(){return e||(e=n().catch(t=>{throw e=void 0,t})),e},reset(){e=void 0}}}function rn(n,e){return new Promise(t=>{let i=U(n),r={timeout:e,encoding:"utf8",shell:i};L(i?`"${n}"`:n,["--version"],r,(c,h,I)=>{let p=[h,I].map(l=>l.trim()).filter(Boolean).join(`
`);if(!c)t({output:p});else if(c.killed)t({output:p,failure:`did not exit within ${e/1e3} seconds`});else{let l=(c instanceof Error?c.message:String(c)).trim();t({output:h.trim(),failure:l})}}).stdin?.end()})}function U(n){return/\.(cmd|bat)$/i.test(n)}function E(n){let e=n.indexOf(u),t=n.lastIndexOf(u);if(e===-1||t<=e)return;let i=n.slice(e+u.length,t);return/^PATH=(.+)$/m.exec(i)?.[1]}function x(n,e){let t=process.platform==="win32"?[".cmd",".exe",".bat"]:[""];for(let i of(n??"").split(o.delimiter))if(i)for(let r of t){let s=o.join(i,e+r);if(b(s))return s}}var f;function N(){return f||(f=j()),f}async function j(){let n=process.platform==="win32"?void 0:process.env.SHELL?.trim();if(!n)return;let e=["-ilc",w];try{let{stdout:t}=await d(n,e,{timeout:T,encoding:"utf8",maxBuffer:1048576,env:{...process.env,TERM:"dumb"}});return E(t)}catch(t){let i=t instanceof Error?t.message:String(t);a().info(`Could not read PATH from the login shell "${n}" (${i})`);return}}function G(n,e){let t=[...(n??"").split(o.delimiter),...e.split(o.delimiter)];return[...new Set(t.filter(i=>i))].join(o.delimiter)}var m;function A(){return m||(m=d("flatpak-spawn",["--host","true"],{timeout:H}).then(()=>!0,n=>{let e=n instanceof Error?n.message:String(n);return a().info(`Running as a Flatpak that cannot start programs on the host (${e})`),!1})),m}async function z(n){let e=await S(n);if(e)return v(n,e);let t=await V(),i=t?await S(n,t):void 0;if(i)return a().info(`Found ${n} at ${i} on the PATH of the host's login shell`),v(n,i,t)}async function S(n,e){let t=e?[`--env=PATH=${e}`]:[];try{let{stdout:i}=await d("flatpak-spawn",["--host",...t,"sh","-c",'command -v "$1"',"sh",n],{timeout:H,encoding:"utf8"}),r=i.trim();return o.posix.isAbsolute(r)?r:void 0}catch{return}}var g;function V(){return g||(g=B()),g}async function B(){try{let{stdout:n}=await d("flatpak-spawn",["--host","--env=TERM=dumb","sh","-c",'exec "${SHELL:-/bin/sh}" -ilc "$1"',"sh",w],{timeout:T,encoding:"utf8",maxBuffer:1048576});return E(n)}catch(n){let e=n instanceof Error?n.message:String(n);a().info(`Could not read PATH from the host's login shell (${e})`);return}}async function v(n,e,t){let{default:i}=await import("./data_dir-EPL5A3VT.mjs"),r=o.resolve(i.TRILIUM_DATA_DIR,"flatpak-host");O(r,{recursive:!0});let s=o.join(r,n);return F(s,D(e,t)),M(s,493),s}function _(n){return`'${n.replaceAll("'","'\\''")}'`}import{createHash as K}from"crypto";function cn(n){let e=n.map(t=>[t.role,k(t.content).trim()]);return K("sha256").update(JSON.stringify(e)).digest("hex")}function un(n,e){return`${X(n)}

${e}`}function X(n){return`<conversation_history>
This is the prior conversation between the user and you. Continue it naturally; do not mention this replay.

${n.map(t=>`${t.role==="user"?"User":"Assistant"}: ${k(t.content)}`).join(`

`)}
</conversation_history>`}function k(n){return typeof n=="string"?n:n.map(e=>e.type==="text"?e.text:$(e)).join(`
`)}var dn=20;function ln(n){return`Generate a short title (at most 5 words) summarizing the chat message below. It is a new request: earlier messages in this conversation do not apply. Reply with only the title, no quotes or punctuation around it:

${n.substring(0,500)}`}function fn(n){return n.trim().replace(/^["']|["']$/g,"").substring(0,100)}export{nn as a,en as b,tn as c,rn as d,U as e,cn as f,un as g,X as h,k as i,dn as j,ln as k,fn as l};
