import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{La as g,Ma as u,Tb as f}from"./chunk-5YX4RHWD.mjs";import{i as c,j as m}from"./chunk-RAW55QSS.mjs";f();var l=/<([a-zA-Z][a-zA-Z0-9]*)\b[^>]*?\sid="([^"]*)"/g;function x(o,i,s=[]){let n=new Map;for(let{at:e,id:t}of i){let r=n.get(e);r?r.push(t):n.set(e,[t])}return p(o,[...Array.from(n,([e,t])=>({at:e,text:` ${g}="${t.join(" ")}"`})),...s.map(({at:e,name:t})=>({at:e,text:` ${u}="${c(t)}"`}))])}function T(o,i){let s=new Map;for(let n of o.matchAll(l)){let e=m(n[2]);if(!i.has(e))continue;let t=s.get(e);if(t)t.count++;else{let r=n[1],a=n.index,d=a+1+r.length;s.set(e,{tagName:r,tagOffset:a,tagNameEnd:d,count:1})}}return s}function p(o,i){let s=i.toSorted((t,r)=>t.at-r.at),n=[],e=0;for(let t of s)n.push(o.slice(e,t.at),t.text),e=t.at;return n.push(o.slice(e)),n.join("")}export{x as a,T as b,p as c};
