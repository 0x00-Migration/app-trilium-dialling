import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{h as e,i as r}from"./chunk-I3XRWBMA.mjs";import{Mg as a,Ng as c,b as t,j as n}from"./chunk-5YX4RHWD.mjs";import"./chunk-GHJY5J6H.mjs";import"./chunk-F3P733R6.mjs";import"./chunk-CYXJRO2Y.mjs";import"./chunk-UC5XWC36.mjs";import"./chunk-CGEXUDMA.mjs";import"./chunk-WAEID4NZ.mjs";import"./chunk-FOX7FFAE.mjs";import"./chunk-RAW55QSS.mjs";import"./chunk-OM26TH5U.mjs";import"./chunk-CJEZF2DL.mjs";import{b as i}from"./chunk-T5P4TFY7.mjs";var l,m=i(()=>{c();r();n();l=()=>{t().init(()=>{e.load();for(let o of Object.values(a.notes))o.type==="aiChat"&&(console.log(`Migrating note '${o.noteId}' from aiChat to code type...`),o.type="code",o.mime="application/json",o.save())})}});m();export{l as default};
