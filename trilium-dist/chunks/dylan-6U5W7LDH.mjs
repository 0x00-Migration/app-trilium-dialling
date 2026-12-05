import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{b as D}from"./chunk-T5P4TFY7.mjs";function E(e){let s=["define","end","handler","let","local","macro","otherwise"],a=["begin","block","case","for","if","method","select","unless","until","while"],t=[],o=["class","library","method","module"],c=["constant","variable","domain"],i=[].concat(s,a,t,o.map(function(l){return l+"|2"}),c),_=["#t","#f","#next","#rest","#key","#all-keys","#include"],n="[a-z-+*/^=#!%$_><@?~][a-z0-9-+*/^=#!%$_><@?~]*";return{case_insensitive:!0,className:"dylan",keywords:{$pattern:n,literal:_.join(" "),keyword:i.join(" ")},contains:[{className:"class",begin:"<"+n+">",relevance:0},{className:"symbol",begin:"#"+n},{className:"symbol",begin:n+":",relevance:0},{className:"string",begin:"'\\\\?.",end:"'",illegal:"."},e.C_NUMBER_MODE,e.QUOTE_STRING_MODE,e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE]}}var r=D(()=>{});r();export{E as default};
