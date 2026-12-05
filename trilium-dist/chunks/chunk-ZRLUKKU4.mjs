import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{k as o}from"./chunk-T5J5H6NS.mjs";import{d as i}from"./chunk-4YM2LOSO.mjs";import{m as r}from"./chunk-5YX4RHWD.mjs";import s from"fs";var t=`${i.TRILIUM_DATA_DIR}/session_secret.txt`,e,n="ascii";s.existsSync(t)?e=s.readFileSync(t,n):(e=o(64).slice(0,64),r().info("Generated session secret"),s.writeFileSync(t,e,n));var l=e;export{l as a};
