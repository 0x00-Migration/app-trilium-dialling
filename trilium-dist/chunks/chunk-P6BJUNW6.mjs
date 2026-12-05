import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
var f=(()=>{for(var e=new Uint8Array(128),r=0;r<64;r++)e[r<26?r+65:r<52?r+71:r<62?r-4:r*4-205]=r;return a=>{for(var A=a.length,h=new Uint8Array((A-(a[A-1]=="=")-(a[A-2]=="="))*3/4|0),o=0,d=0;o<A;){var C=e[a.charCodeAt(o++)],n=e[a.charCodeAt(o++)],v=e[a.charCodeAt(o++)],c=e[a.charCodeAt(o++)];h[d++]=C<<2|n>>4,h[d++]=n<<4|v>>2,h[d++]=v<<6|c}return h}})();export{f as a};
