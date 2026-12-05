import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{h as r,i as p}from"./chunk-I3XRWBMA.mjs";import{Mg as c,Ng as d,b as n,j as f,m as a,n as l}from"./chunk-5YX4RHWD.mjs";import"./chunk-GHJY5J6H.mjs";import"./chunk-F3P733R6.mjs";import"./chunk-CYXJRO2Y.mjs";import"./chunk-UC5XWC36.mjs";import"./chunk-CGEXUDMA.mjs";import{b as m,c as g}from"./chunk-WAEID4NZ.mjs";import"./chunk-FOX7FFAE.mjs";import"./chunk-RAW55QSS.mjs";import"./chunk-OM26TH5U.mjs";import"./chunk-CJEZF2DL.mjs";import{b as i}from"./chunk-T5P4TFY7.mjs";var b,u=i(()=>{d();l();g();f();p();b=()=>{n().init(()=>{let s=m(),e=a();s.execute("UPDATE options SET value = 'false' WHERE name = 'compressImages'"),r.load();for(let o of Object.values(c.notes))try{let t=o.convertToParentAttachment({autoConversion:!0});t&&e.info(`Auto-converted note '${o.noteId}' into attachment '${t.attachmentId}'.`)}catch(t){e.error(`Cannot convert note '${o.noteId}' to attachment: ${t.message} ${t.stack}`)}})}});u();export{b as default};
