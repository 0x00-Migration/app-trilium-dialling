import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{b as o}from"./chunk-T5P4TFY7.mjs";function g(a){let t="[ \\t\\f]*",r="[ \\t\\f]+",n=t+"[:=]"+t,s=r,i="("+n+"|"+s+")",e="([^\\\\:= \\t\\f\\n]|\\\\.)+",c={end:i,relevance:0,starts:{className:"string",end:/$/,relevance:0,contains:[{begin:"\\\\\\\\"},{begin:"\\\\\\n"}]}};return{name:".properties",disableAutodetect:!0,case_insensitive:!0,illegal:/\S/,contains:[a.COMMENT("^\\s*[!#]","$"),{returnBegin:!0,variants:[{begin:e+n},{begin:e+s}],contains:[{className:"attr",begin:e,endsParent:!0}],starts:c},{className:"attr",begin:e+t+"$"}]}}var l=o(()=>{});l();export{g as default};
