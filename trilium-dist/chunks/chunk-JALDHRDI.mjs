import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{j as e}from"./chunk-T5J5H6NS.mjs";import r from"path";import i from"fs";var t=r.join(e(),"assets"),s=r.resolve(t,"../.."),o=r.resolve(t,"db");i.existsSync(o)||(console.error(`Could not find DB initialization directory: ${o}`),process.exit(1));var f={RESOURCE_DIR:t,DB_INIT_DIR:o,ELECTRON_APP_ROOT_DIR:s};export{t as a,f as b};
