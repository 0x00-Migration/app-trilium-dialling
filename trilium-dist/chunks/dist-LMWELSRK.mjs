import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{a as p,b as W}from"./chunk-3ZJ47CJ2.mjs";import"./chunk-BTCNBGMY.mjs";import"./chunk-JKUTL7D2.mjs";import{b as F}from"./chunk-T5P4TFY7.mjs";function L(c){let g=document.createElement("style");g.id="cm-merge-revert-styles",g.textContent=`
    .cm-merge-revert {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-start;
      padding: 4px;
      background-color: ${c.backgroundColor};
      border-left: 1px solid ${c.borderColor};
      border-right: 1px solid ${c.borderColor};
      width: 32px;
    }
    
    .cm-merge-revert button {
      width: 100%;
      height: auto;
      background-color: transparent;
      border: none;
      color: ${c.buttonColor};
      cursor: pointer;
      margin: 0 auto;
      font-size: 20px;
    }
    
    .cm-merge-revert button:hover {
      background-color: ${c.buttonHoverColor};
    }
  `;let h=document.getElementById("cm-merge-revert-styles");h&&h.remove(),document.head.appendChild(g)}var i,d,t,r,m,o,a,D,e,k,l,s,x,v,b,n,f,B,y,$,H,M,u,T,E,C,S,w,N,K,O=F(()=>{W();i="#1e1e1e",d="#252526",t="#2d2d30",r="#9f9f9f",m="#c6c6c6",o="#d4d4d4",a="#e9e9e9",D="#1c1c1c",e="#5fa5df",k="#c98ac4",l="#9cdcfe",s="#4ec9b0",x="#dcdcaa",v="#b5cea8",b="#ce9178",n="#fd746d",f="#d7ba7d",B="#7cac67",y="#FFFFFF08",$="#264f7889",H="#72a1ff59",M="#ffffff15",u="#54a1fd",T="#1e3f1e80",E="#4b1c1c80",C="#6cc26f",S="#f14c4c",w=p({name:"VSCode Dark",dark:!0,ui:{background:i,foreground:o,border:"none",cursor:m,cursorWidth:"2px",cursorShadow:"none",fatCursor:{background:`${m}99`,border:"none"},selection:$,selectionInactive:$,selectionForeground:null,selectionOutline:"none",activeLine:y,activeLineBorder:{left:"none",right:"none"},ghostText:r,ghostTextOpacity:"0.5",specialChar:n,focusRing:`0 0 0 2px ${r}`,outlineWidth:"1px",searchMatch:{background:"#72a1ff40",outline:`${e}90`,foreground:a,shadow:"none",selectedBackground:`${u}90`,selectedForeground:a,selectedOutline:`1px solid ${e}99`,selectedShadow:"none"},selectionMatch:{background:H,outline:`${t}70`},matchingBracket:{background:M,outline:`${e}99`,shadow:"none"},nonMatchingBracket:{background:`${n}40`,outline:n},panel:{background:d,foreground:o,border:t,borderWidth:"1px",outline:"none",shadow:"0 2px 6px rgba(0, 0, 0, 0.45)",buttonBackground:t,buttonForeground:o,buttonBorder:`1px solid ${t}`,buttonHoverBackground:"#3a3a3a",buttonHoverForeground:o,buttonHoverBorder:`1px solid ${r}80`,buttonHoverShadow:"none",inputBackground:i,inputBorder:`1px solid ${t}`},gutter:{background:D,foreground:r,border:t,activeBackground:y,activeForeground:a,activeFontWeight:"500",activeBorder:"none",foldHover:a},foldPlaceholder:{background:d,foreground:r,border:`${r}70`,borderStyle:"dotted"},tooltip:{background:d,foreground:o,border:t,shadow:"0 3px 8px rgba(0, 0, 0, 0.3)",listBackground:d,listBorder:"none",hoverBackground:"transparent",selectedBackground:"#04395e",selectedForeground:a,selectedBorder:"none",icon:r,detail:r},diff:{insertedBackground:T,insertedForeground:C,insertedBorder:`1px solid ${C}40`,deletedBackground:E,deletedForeground:S,deletedBorder:`1px solid ${S}40`},diagnostic:{error:n,warning:f,info:u,hint:u,errorBackground:"transparent",warningBackground:"transparent",infoBackground:"transparent",borderWidth:"3px",underlineWidth:"2px"},scrollbar:{track:i,trackBorder:"none",thumb:"#424242",thumbBorder:`3px solid ${i}`,thumbHover:"#525252",thumbHoverShadow:"none"},merge:{backgroundColor:d,borderColor:t,buttonColor:o,buttonHoverColor:"#3a3a3a"}},syntax:{keyword:{color:e,fontWeight:"bold"},controlKeyword:{color:k,fontWeight:"bold"},definitionKeyword:{color:e},modifier:{color:e,fontStyle:"normal"},operator:{color:o},punctuation:{color:o},name:{color:o},variable:{color:l},nameDefinition:{color:o},function:{color:x},self:{color:e},label:{color:x,fontStyle:"normal"},property:{color:l,fontStyle:"normal"},type:{color:s},typeDefinition:{color:s,fontWeight:"bold"},className:{color:s,fontStyle:"normal"},namespace:{color:o,fontStyle:"normal"},tag:{color:e},attribute:{color:l},content:{color:o},string:{color:b},regexp:{color:"#eb807f"},constantName:{color:l},standardName:{color:l},null:{color:v},number:{color:v},constant:{color:e},comment:{fontStyle:"italic",color:B},meta:{color:r},processingInstruction:{color:b},annotation:{color:f,fontStyle:"italic"},heading:{fontWeight:"bold",color:e},headingLevel:{color:e},heading1:{color:e,fontWeight:"bold"},list:{color:e},quote:{color:B},monospace:{color:o},link:{color:k,textDecoration:"underline",textUnderlinePosition:"under"},url:{color:u,textDecoration:"underline",textUnderlineOffset:"2px"},emphasis:{fontStyle:"italic",color:s},strong:{fontWeight:"bold",color:e},strikethrough:{color:n,textDecoration:"line-through"},invalid:{color:o,textDecoration:"underline wavy",borderBottom:`1px wavy ${n}`},inserted:{color:b},deleted:{color:n},changed:{color:f}}}),N=w.extension,K=w.mergeStyles});O();export{L as applyMergeRevertStyles,N as vsCodeDark,K as vsCodeDarkMergeStyles};
