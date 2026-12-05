import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import"./chunk-T5P4TFY7.mjs";function e(r){return async o=>{if(!Object.hasOwn(r,o))throw Error(`No bundled decoder for ${o}`);let{default:a}=await r[o]();return a}}var s=e({"jbig2.wasm":()=>import("./pdfjs-jbig2-EMQ3BC5S.mjs"),"jbig2_nowasm_fallback.js":()=>import("./pdfjs-jbig2_nowasm_fallback-2MJ4PUP2.mjs"),"openjpeg.wasm":()=>import("./pdfjs-openjpeg-DDVB3C5E.mjs"),"openjpeg_nowasm_fallback.js":()=>import("./pdfjs-openjpeg_nowasm_fallback-3BM3VBNJ.mjs")});export{s as loadDecoder};
