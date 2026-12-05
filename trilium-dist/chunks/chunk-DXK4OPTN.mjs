import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{b as f}from"./chunk-T5P4TFY7.mjs";function p(o){let u=h(o),e=[],i=[],t="",r=!1,n=0;for(;n<u.length;){let s=u[n];if(r){if(s==='"'){if(u[n+1]==='"'){t+='"',n+=2;continue}r=!1,n++;continue}t+=s,n++;continue}if(s==='"'){r=!0,n++;continue}if(s===","){i.push(t),t="",n++;continue}if(s===`
`){i.push(t),t="",e.push(i),i=[],n++;continue}if(s==="\r"){i.push(t),t="",e.push(i),i=[],n+=u[n+1]===`
`?2:1;continue}t+=s,n++}i.push(t),e.push(i);let c=e[e.length-1];return c.length===1&&c[0]===""&&e.pop(),e}function h(o){return o.charCodeAt(0)===65279?o.slice(1):o}var l=f(()=>{"use strict"});export{p as a,l as b};
