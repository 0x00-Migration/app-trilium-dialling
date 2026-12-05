import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{a as e,b as r}from"./chunk-5RE54S7R.mjs";import{b as o}from"./chunk-T5P4TFY7.mjs";var t,i,c=o(()=>{r();t=/(%[0-9]|%~\S+|%\S+%)/,i=e({start:[{regex:/(rem|::)(?:\s.*|$)/i,token:"comment",sol:!0},{regex:/(@echo|echo)/i,token:"builtin",sol:!0,next:"echo"},{regex:/(?:\s|^)(assoc|aux|break|call|cd|chcp|chdir|choice|cls|cmdextversion|color|com1|com2|com3|com4|com|con|copy|country|ctty|date|defined|del|dir|do|dpath|else|endlocal|erase|errorlevel|exist|exit|for|ftype|goto|if|in|loadfix|loadhigh|lpt|lpt1|lpt2|lpt3|lpt4|md|mkdir|move|not|nul|path|pause|popd|prn|prompt|pushd|rd|rename|ren|rmdir|setlocal|set|shift|start|time|title|type|verify|ver|vol)(?:\s|$)/i,token:"builtin"},{regex:t,token:"variable-2"},{regex:/\s*:.*/,token:"string",sol:!0}],echo:[{regex:t,token:"variable-2"},{regex:/.$/,next:"start"}]})});c();export{i as batch};
