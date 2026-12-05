import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{b as g}from"./chunk-T5P4TFY7.mjs";function o(n){let e={scope:"char.escape",variants:[{begin:/\\n/},{begin:/\\r/},{begin:/\\t/},{begin:/\\"/},{begin:/\\\\/},{begin:/\\b/},{begin:/\\f/}]},i=["true","false","null"],t={scope:"string",variants:[{begin:/r(#)+"/,end:/"(#)+/},{begin:/"/,end:/"/}],contains:[e]},a={scope:"comment",variants:[n.C_BLOCK_COMMENT_MODE,n.C_LINE_COMMENT_MODE,{begin:/\/-/,end:/\n/}]},s={scope:"number",variants:[{begin:/([+-])?0b[_01]*/},{begin:/([+-])?0o[_0-7]*/},{begin:/([+-])?0x[_0-9A-Fa-f]*/},{begin:n.C_NUMBER_RE}]};return{name:"KDL",aliases:["kdl"],contains:[t,a,s,{scope:"type",begin:/\(/,end:/\)/}],keywords:{literal:i}}}var b=g(()=>{});b();export{o as default};
