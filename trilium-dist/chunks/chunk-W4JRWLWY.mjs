import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{c as C}from"./chunk-XT7XEYV6.mjs";import{a as h,c as d}from"./chunk-T5P4TFY7.mjs";var p=d(u=>{"use strict";var g=h("crypto");u.sign=function(e,i){if(typeof e!="string")throw new TypeError("Cookie value must be provided as a string.");if(typeof i!="string")throw new TypeError("Secret string must be provided.");return e+"."+g.createHmac("sha256",i).update(e).digest("base64").replace(/\=+$/,"")};u.unsign=function(e,i){if(typeof e!="string")throw new TypeError("Signed cookie string must be provided.");if(typeof i!="string")throw new TypeError("Secret string must be provided.");var o=e.slice(0,e.lastIndexOf(".")),n=u.sign(o,i);return k(n)==k(e)?o:!1};function k(e){return g.createHash("sha1").update(e).digest("hex")}});var b=d((x,a)=>{"use strict";var O=C(),w=p();a.exports=S;a.exports.JSONCookie=v;a.exports.JSONCookies=f;a.exports.signedCookie=y;a.exports.signedCookies=l;function S(e,i){var o=!e||Array.isArray(e)?e||[]:[e];return function(r,c,s){if(r.cookies)return s();var t=r.headers.cookie;if(r.secret=o[0],r.cookies=Object.create(null),r.signedCookies=Object.create(null),!t)return s();r.cookies=O.parse(t,i),o.length!==0&&(r.signedCookies=l(r.cookies,o),r.signedCookies=f(r.signedCookies)),r.cookies=f(r.cookies),s()}}function v(e){if(!(typeof e!="string"||e.substr(0,2)!=="j:"))try{return JSON.parse(e.slice(2))}catch{return}}function f(e){for(var i=Object.keys(e),o,n,r=0;r<i.length;r++)o=i[r],n=v(e[o]),n&&(e[o]=n);return e}function y(e,i){if(typeof e=="string"){if(e.substr(0,2)!=="s:")return e;for(var o=!i||Array.isArray(i)?i||[]:[i],n=0;n<o.length;n++){var r=w.unsign(e.slice(2),o[n]);if(r!==!1)return r}return!1}}function l(e,i){for(var o=Object.keys(e),n,r,c=Object.create(null),s,t=0;t<o.length;t++)r=o[t],s=e[r],n=y(s,i),s!==n&&(c[r]=n,delete e[r]);return c}});export{b as a};
/*! Bundled license information:

cookie-parser/index.js:
  (*!
   * cookie-parser
   * Copyright(c) 2014 TJ Holowaychuk
   * Copyright(c) 2015 Douglas Christopher Wilson
   * MIT Licensed
   *)
*/
