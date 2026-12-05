import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{h as a,i as l}from"./chunk-I3XRWBMA.mjs";import{Mg as r,Ng as g,b as i,j as p,jf as s,kf as f}from"./chunk-5YX4RHWD.mjs";import"./chunk-GHJY5J6H.mjs";import"./chunk-F3P733R6.mjs";import"./chunk-CYXJRO2Y.mjs";import"./chunk-UC5XWC36.mjs";import"./chunk-CGEXUDMA.mjs";import"./chunk-WAEID4NZ.mjs";import"./chunk-FOX7FFAE.mjs";import"./chunk-RAW55QSS.mjs";import"./chunk-OM26TH5U.mjs";import"./chunk-CJEZF2DL.mjs";import{b as m}from"./chunk-T5P4TFY7.mjs";var v,d=m(()=>{g();l();p();f();v=()=>{i().init(()=>{a.load(),s.checkHiddenSubtree(!0);for(let t of Object.values(r.notes))if(t.type==="geoMap"){if(console.log(`Migrating note '${t.noteId}' from geoMap to book type...`),t.type="book",t.mime="",t.save(),!t.isProtected){let e=t.getContent();if(e){let o="geoMap.json",n=t.getAttachmentsByRole("viewConfig").filter(c=>c.title===o)[0];n?n.setContent(e):t.saveAttachment({role:"viewConfig",title:o,mime:"application/json",content:e,position:0})}t.setContent("")}t.setRelation("template","_template_geo_map")}})}});d();export{v as default};
