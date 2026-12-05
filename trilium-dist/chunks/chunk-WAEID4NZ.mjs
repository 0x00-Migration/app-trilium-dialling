import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{b as e}from"./chunk-T5P4TFY7.mjs";async function n(t){if(i)throw new Error("SQL already initialized");i=t,(await import("./sql_init-R2MRFGVT.mjs")).default.initializeDb()}function o(){if(!i)throw new Error("SQL not initialized");return i}var i,l=e(()=>{"use strict";i=null});export{n as a,o as b,l as c};
