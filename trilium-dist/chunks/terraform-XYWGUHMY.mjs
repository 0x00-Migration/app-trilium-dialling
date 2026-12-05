import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{b as s}from"./chunk-T5P4TFY7.mjs";function i(a){let e={className:"number",begin:"\\b\\d+(\\.\\d+)?",relevance:0},n={className:"string",begin:'"',end:'"',contains:[{className:"variable",begin:"\\${",end:"\\}",relevance:9,contains:[{className:"string",begin:'"',end:'"'},{className:"meta",begin:"[A-Za-z_0-9]*\\(",end:"\\)",contains:[e,{className:"string",begin:'"',end:'"',contains:[{className:"variable",begin:"\\${",end:"\\}",contains:[{className:"string",begin:'"',end:'"',contains:[{className:"variable",begin:"\\${",end:"\\}"}]},{className:"meta",begin:"[A-Za-z_0-9]*\\(",end:"\\)"}]}]},"self"]}]}]};return{aliases:["tf","hcl"],keywords:{keyword:["resource","variable","provider","output","locals","module","data","terraform|10"],literal:["false","true","null"]},contains:[a.COMMENT("\\#","$"),e,n]}}var l=s(()=>{});l();export{i as default};
