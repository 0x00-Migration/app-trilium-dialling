import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{b as s}from"./chunk-T5P4TFY7.mjs";function c(t){let i={begin:[n,/\b(?:Given|When|Then|And|But)\b/],beginScope:{2:"keyword"},end:/$/,contains:[e,t.QUOTE_STRING_MODE]},o={begin:[n,/\*(?=[ \t])/],beginScope:{2:"keyword"},end:/$/,contains:[e,t.QUOTE_STRING_MODE]};return{name:"Gherkin",aliases:["feature"],contains:[{scope:"comment",begin:/^[ \t]*#/,end:/$/},{begin:[n,/@[^@\s]+(?:[ \t]+@[^@\s]+)*/],beginScope:{2:"meta"}},{scope:"string",variants:[{begin:/^[ \t]*"""\w*/,end:/^[ \t]*"""[ \t]*$/},{begin:/^[ \t]*```\w*/,end:/^[ \t]*```[ \t]*$/}]},{begin:[n,/(Feature|Business Need|Ability|Rule|Examples?|Scenario(?:s| Outline| Template)?|Background)/,/:/],beginScope:{2:"keyword",3:"punctuation"},end:/$/,contains:[e,t.QUOTE_STRING_MODE]},i,o,{begin:/^[ \t]*\|/,end:/$/,contains:[e,{scope:"string",match:/[^|<\n]+/}]}]}}var e,n,a=s(()=>{e={scope:"variable",begin:/<[^>\s]+>/},n=/^[ \t]*/});a();export{c as default};
