import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{a as c,b as m}from"./chunk-DXK4OPTN.mjs";import{o as u}from"./chunk-OM26TH5U.mjs";import{b as i}from"./chunk-T5P4TFY7.mjs";function N(t){let e=c(t),n=D(e),o=e.reduce((a,r)=>Math.max(a,r.length),0),s={id:l,name:"Sheet1",cellData:n,rowCount:Math.max(C,e.length),columnCount:Math.max(h,o)};return{version:1,workbook:{sheetOrder:[l],styles:{},sheets:{[l]:s}}}}function D(t){let e={};return t.forEach((n,o)=>{n.forEach((s,a)=>{let r=f(s);r&&((e[o]??={})[a]=r)})}),e}function f(t){if(t==="")return null;if(t==="TRUE")return{v:!0,t:3};if(t==="FALSE")return{v:!1,t:3};let e=Number(t);return Number.isFinite(e)&&String(e)===t?{v:e,t:2}:{v:t,t:1}}var C,h,l,E=i(()=>{m();u();C=1e3,h=20,l="sheet-0"});E();export{N as parseCsvToWorkbook};
