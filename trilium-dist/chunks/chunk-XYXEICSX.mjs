import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{a as f,c as i}from"./chunk-T5P4TFY7.mjs";var A=i((w,s)=>{"use strict";s.exports=v;var u=f("http"),p=typeof u.ServerResponse.prototype.appendHeader=="function",y=p?H:m;function d(a,r){var t=!1;return function(n){var o=c.apply(this,arguments);return t||(t=!0,r.call(this),typeof o[0]=="number"&&this.statusCode!==o[0]&&(o[0]=this.statusCode,o.length=1)),a.apply(this,o)}}function v(a,r){if(!a)throw new TypeError("argument res is required");if(typeof r!="function")throw new TypeError("argument listener must be a function");a.writeHead=d(a.writeHead,r)}function g(a,r){if(r.length&&Array.isArray(r[0]))h(a,r);else{if(r.length%2!==0)throw new TypeError("headers array is malformed");y(a,r)}}function l(a,r){for(var t=Object.keys(r),e=0;e<t.length;e++){var n=t[e];n&&a.setHeader(n,r[n])}}function c(a){var r=arguments.length,t=r>1&&typeof arguments[1]=="string"?2:1,e=r>=t+1?arguments[t]:void 0;this.statusCode=a,Array.isArray(e)?g(this,e):e&&l(this,e);for(var n=new Array(Math.min(r,t)),o=0;o<n.length;o++)n[o]=arguments[o];return n}function h(a,r){for(var t,e=0;e<r.length;e++)t=r[e][0],t&&a.setHeader(t,r[e][1])}function H(a,r){for(var t=0;t<r.length;t+=2)a.removeHeader(r[t]);for(var e,n=0;n<r.length;n+=2)e=r[n],e&&a.appendHeader(e,r[n+1])}function m(a,r){for(var t,e=0;e<r.length;e+=2)t=r[e],t&&a.setHeader(t,r[e+1])}});export{A as a};
/*! Bundled license information:

on-headers/index.js:
  (*!
   * on-headers
   * Copyright(c) 2014 Douglas Christopher Wilson
   * MIT Licensed
   *)
*/
