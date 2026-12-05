import{Ar as e,Or as t,Sr as n,_r as r,ct as i,dr as a,fr as o,mr as s,wr as c,wt as l,yr as u}from"./shell.desktop.mobile.login.setup.set_password.print-DDG8nYLG.js";import{Gt as d,l as f,o as p}from"./shell.desktop.mobile-uumxG-J7.js";import{I as m}from"./shell.desktop.mobile.print-B_7gBWnL.js";e(),u();function h({className:e,title:n,css:a,cssVars:l,bodyClassName:u,children:f}){let p=s(null),[m,h]=r(null),_=d(),v=()=>{let e=p.current?.contentDocument?.body;e&&h(e)};return o(v,[]),o(()=>{let e=m?.ownerDocument;if(!e)return;let t=e.getElementById(`isolated-frame-style`);t||(t=e.createElement(`style`),t.id=`isolated-frame-style`,e.head.appendChild(t)),t.textContent=`:root { color-scheme: ${_}; }\n${g(l)}${a??``}`},[a,l,_,m]),o(()=>{m&&(m.className=u??``)},[u,m]),i(c,{children:[i(`iframe`,{ref:p,className:e,title:n,onLoad:v}),m&&t(f,m)]})}function g(e){if(!e?.length)return``;let t=getComputedStyle(document.documentElement),n=e.map(e=>[e,t.getPropertyValue(e).trim()]).filter(([,e])=>e).map(([e,t])=>`${e}: ${t};`).join(` `);return n?`:root { ${n} }\n`:``}var _=`/*
 * Styles for the isolated icon-pack preview iframe. Imported as a raw string (\`?raw\`) and combined
 * with the dynamically generated @font-face in IconPack.tsx, then injected into the frame's <head> —
 * it is intentionally NOT a side-effect import, so these rules never touch the host document.
 *
 * The \`.ip-glyph\` font family must match PREVIEW_FONT_FAMILY in IconPackPreview.tsx.
 * The CSS variables used here should be present in the PREVIEW_CSS_VARS array in IconPackPreview.tsx.
 */

html,
body {
    margin: 0;
    height: 100%;
    user-select: none;
    /* Read-only previews (collection tiles) are clipped; interactive mode scrolls (see below). */
    overflow: hidden;
}

body {
    color: var(--main-text-color, #000);
    padding: 0;
    box-sizing: border-box;
}

body.interactive {
    overflow: auto;
    padding: 20px;
}

.ip-grid {
    --icon-size: 24px;
    --icon-size-ratio: .85;

    display: grid;
    grid-template-columns: repeat(auto-fill, var(--icon-size));
    gap: 8px;
    justify-content: start;
}

body.interactive .ip-grid {
    --icon-size: 48px;
    --icon-size-ratio: .75;
}

.ip-cell {
    width: var(--icon-size);
    height: var(--icon-size);
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 6px;
    cursor: default;
    /* Skip layout/paint for off-screen cells so large packs stay responsive. */
    content-visibility: auto;
    contain-intrinsic-size: var(--icon-size) var(--icon-size);
}

/* Hover highlight only in interactive mode (off for read-only content-renderer previews). */
body.interactive .ip-cell:hover {
    background: var(--hover-item-background-color, rgba(127, 127, 127, 0.2));
    color: var(--hover-item-text-color);
    transform: scale(1.5);
    transition: transform 200ms ease-in-out,
                background 150ms ease-in-out;
}

.ip-glyph {
    font-family: "tn-icon-pack-preview";
    font-size: calc(var(--icon-size) * var(--icon-size-ratio));
    line-height: 1;
}

.ip-count {
    display: inline-block;
    position: absolute;
    right: 0;
    bottom: 0;
    padding: 4px 8px;
    border-radius: 6px;
    font-family: sans-serif;
    background: var(--accented-background-color, gray);
    font-size: .85rem;
}

body.interactive .ip-count {
    position: fixed;
    right: 16px;
    bottom: 8px;
}`;u();var v=1500,y=250,b=[`--main-text-color`,`--hover-item-background-color`,`--hover-item-text-color`,`--accented-background-color`];function x({note:e,content:t,interactive:r=!0}){let[a]=m(e,`iconPack`),o=a??e.getLabelValue(`disabled:iconPack`),s=A(t,v),c=E(e),u=n(()=>C(s),[s]),d=n(()=>k(c),[c]);if(!u.ok)return i(`div`,{className:`icon-pack-preview`,children:i(p,{icon:`bx bx-error-circle`,text:l(`icon_pack.invalid_manifest`)})});if(!s.trim())return i(`div`,{className:`icon-pack-preview`});if(!u.icons.length)return i(`div`,{className:`icon-pack-preview`,children:i(p,{icon:`bx bx-images`,text:l(`icon_pack.no_icons`)})});let f=r?u.icons:u.icons.slice(0,y);return i(h,{className:`icon-pack-frame`,title:l(`icon_pack.preview_title`),css:d,cssVars:b,bodyClassName:r?`interactive`:void 0,children:[i(`div`,{className:`ip-grid`,children:f.map(e=>i(`div`,{className:`ip-cell`,title:r?S(o,e):void 0,children:i(`span`,{className:`ip-glyph`,children:e.glyph})},e.id))}),i(`div`,{className:`ip-count`,children:l(`icon_pack.count`,{count:u.icons.length})})]})}function S(e,t){let n=e?`${e} ${t.id}`:t.id,r=t.glyph.codePointAt(0),i=r==null?``:`\\${r.toString(16)}`;return l(`icon_pack.tooltip`,{class:n,code:i,terms:t.terms.join(`, `)})}function C(e){if(!e.trim())return{ok:!0,icons:[]};let t;try{t=JSON.parse(e)}catch{return{ok:!1}}let n=t?.icons;return!n||typeof n!=`object`?{ok:!1}:{ok:!0,icons:Object.entries(n).map(([e,t])=>{let n=t;return{id:e,glyph:typeof n?.glyph==`string`?w(n.glyph):``,terms:Array.isArray(n?.terms)?n.terms.filter(e=>typeof e==`string`):[]}})}}function w(e){let t=e.match(/^\\u?([0-9a-fA-F]{2,6})$/);if(t){let e=parseInt(t[1],16);if(!Number.isNaN(e)&&e<=1114111)return String.fromCodePoint(e)}return e}var T={"font/woff2":`woff2`,"font/woff":`woff`,"font/ttf":`truetype`};function E(e){let[t,n]=r(null);return a(()=>{let t=!1,r=null;return D(e).then(e=>{t?e&&URL.revokeObjectURL(e.url):(r=e?.url??null,n(e))}).catch(()=>{t||n(null)}),()=>{t=!0,r&&URL.revokeObjectURL(r)}},[e]),t}async function D(e){let t=await e.getAttachmentsByRole(`file`),n=Object.keys(T).map(e=>t.find(t=>t.mime===e)).find(Boolean);if(!n)return null;let r=new URL(`api/attachments/download/${n.attachmentId}`,document.baseURI).href,i=await fetch(r);return i.ok?{url:URL.createObjectURL(await i.blob()),format:T[n.mime]}:null}var O=`tn-icon-pack-preview`;function k(e){return`${e?`@font-face { font-family: "${O}"; src: url("${e.url}") format("${e.format}"); font-display: block; }`:``}\n${_}`}function A(e,t){let[i,o]=r(e),s=n(()=>f(o,t),[t]);return a(()=>(s(e),s.clear),[e,s]),i}export{w as i,D as n,C as r,x as t};