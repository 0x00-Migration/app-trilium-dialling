import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
var a=[{name:"search_syntax",description:"Trilium search query syntax reference \u2014 labels, relations, note properties, boolean logic, ordering, and more.",summary:"Trilium search query syntax",file:"search_syntax.md"},{name:"backend_scripting",description:"Backend (Node.js) scripting API \u2014 creating notes, handling events, accessing entities, database operations, and automation.",summary:"the backend Node.js scripting API",file:"backend_scripting.md",reference:"backend_scripting_api.md"},{name:"frontend_scripting",description:"Frontend (browser) scripting API \u2014 UI widgets, navigation, dialogs, editor access, Preact/JSX components, and keyboard shortcuts.",summary:"the frontend browser scripting API",file:"frontend_scripting.md",reference:"frontend_scripting_api.md"},{name:"dashboards",description:"Dashboard collections \u2014 creating a dashboard note, adding widgets (text, diagrams, web views), and building interactive widgets with Preact render notes.",summary:"creating dashboard collections and their widgets",file:"dashboards.md"}],n=null;function o(i){n=i}function d(i){let e=a.find(s=>s.name===i);if(!e||!n)return null;let r=n(e.file),t=e.reference?n(e.reference):null;return r&&t?`${r.trimEnd()}

${t}`:r}export{a,o as b,d as c};
