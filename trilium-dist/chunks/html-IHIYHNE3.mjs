import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{b as n,d as o}from"./chunk-VJ7OKTWC.mjs";import"./chunk-DANXMNGC.mjs";import{$c as h}from"./chunk-5YX4RHWD.mjs";import"./chunk-GHJY5J6H.mjs";import"./chunk-F3P733R6.mjs";import"./chunk-CYXJRO2Y.mjs";import"./chunk-UC5XWC36.mjs";import"./chunk-CGEXUDMA.mjs";import"./chunk-WAEID4NZ.mjs";import"./chunk-FOX7FFAE.mjs";import{i as s}from"./chunk-RAW55QSS.mjs";import"./chunk-OM26TH5U.mjs";import"./chunk-CJEZF2DL.mjs";import"./chunk-T5P4TFY7.mjs";h();var l=class extends o{constructor(e,t){super(e);this.navigationMeta=null;this.indexMeta=null;this.cssMeta=null;this.options=t??{}}prepareMeta(e){this.zipExportOptions?.skipExtraFiles||(this.navigationMeta={noImport:!0,dataFileName:"navigation.html"},e.files.push(this.navigationMeta),this.indexMeta={noImport:!0,dataFileName:"index.html"},e.files.push(this.indexMeta),this.cssMeta={noImport:!0,dataFileName:"style.css"},e.files.push(this.cssMeta))}prepareContent(e,t,i){if(i.format==="html"&&typeof t=="string"){if(!t.substr(0,100).toLowerCase().includes("<html")&&!this.zipExportOptions?.skipHtmlTemplate){if(!i?.notePath?.length)throw new Error("Missing note path.");let a=`${"../".repeat(i.notePath.length-1)}style.css`,r=s(e);t=`<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="stylesheet" href="${a}">
    <base target="_parent">
    <title data-trilium-title>${r}</title>
</head>
<body>
    <div class="content">
    <h1 data-trilium-h1>${r}</h1>

    <div class="ck-content">${t}</div>
    </div>
</body>
</html>`}return n(this.rewriteFn(t,i))}return t}afterDone(e){if(!this.zipExportOptions?.skipExtraFiles){if(!this.navigationMeta||!this.indexMeta||!this.cssMeta)throw new Error("Missing meta.");this.#e(e,this.navigationMeta),this.#i(e,this.indexMeta),this.#a(e,this.cssMeta)}}#t(e,t){let i="<li>",a=s(`${t.prefix?`${t.prefix} - `:""}${t.title}`);if(t.dataFileName&&t.noteId){let r=this.getNoteTargetUrl(t.noteId,e);i+=`<a href="${r}" target="detail">${a}</a>`}else i+=a;if(t.children&&t.children.length>0){i+="<ul>";for(let r of t.children)i+=this.#t(e,r);i+="</ul>"}return`${i}</li>`}#e(e,t){if(!t.dataFileName)return;let i=`<html>
    <head>
        <meta charset="utf-8">
        <link rel="stylesheet" href="style.css">
    </head>
    <body>
        <ul>${this.#t(e,e)}</ul>
    </body>
    </html>`;this.archive.append(n(i),{name:t.dataFileName})}#i(e,t){let i,a=e;if(!t.dataFileName)return;for(;!i&&(a.dataFileName&&a.noteId&&(i=this.getNoteTargetUrl(a.noteId,e)),a.children&&a.children.length>0);)a=a.children[0];let r=`<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
</head>
<frameset cols="25%,75%">
    <frame name="navigation" src="navigation.html">
    <frame name="detail" src="${i}">
</frameset>
</html>`;this.archive.append(r,{name:t.dataFileName})}#a(e,t){t.dataFileName&&this.options.contentCss&&this.archive.append(this.options.contentCss,{name:t.dataFileName})}};export{l as default};
