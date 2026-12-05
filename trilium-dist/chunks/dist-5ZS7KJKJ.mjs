import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{a as x,b as D}from"./chunk-3ZJ47CJ2.mjs";import"./chunk-BTCNBGMY.mjs";import"./chunk-JKUTL7D2.mjs";import{b as w}from"./chunk-T5P4TFY7.mjs";function A(a){let b=document.createElement("style");b.id="cm-merge-revert-styles",b.textContent=`
    .cm-merge-revert {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-start;
      padding: 4px;
      background-color: ${a.backgroundColor};
      border-left: 1px solid ${a.borderColor};
      border-right: 1px solid ${a.borderColor};
      width: 32px;
    }
    
    .cm-merge-revert button {
      width: 100%;
      height: auto;
      background-color: transparent;
      border: none;
      color: ${a.buttonColor};
      cursor: pointer;
      margin: 0 auto;
      font-size: 20px;
    }
    
    .cm-merge-revert button:hover {
      background-color: ${a.buttonHoverColor};
    }
  `;let k=document.getElementById("cm-merge-revert-styles");k&&k.remove(),document.head.appendChild(b)}var i,c,o,e,l,f,E,h,n,p,d,B,r,t,s,u,g,m,v,W,y,H,M,C,L,T,F,S,$,N,P,O=w(()=>{D();i="#ffffff",c="#f5f5f5",o="#212121",e="#676767",l="#9e9e9e",f="#424242",E="#eeeeee",h="#fafafa",n="#ce0f0e",p="#c22f06",d="#b719a7ff",B="#ffc107",r="#95590e",t="#15717f",s="#3949ab",u="#8e24aa",g="#0d771c",m="#0b7468",v="#0c69b6",W="#00000008",y="#d7e8f9",H="#90a4ae26",M="#DDEEFF80",C="#ECEFF180",L="#e6ffed80",T="#ffebe980",F="#28a745",S="#d73a49",$=x({name:"Material Light",dark:!1,ui:{background:i,foreground:o,border:"none",cursor:"#8f8f8f",cursorWidth:"2px",cursorShadow:"none",fatCursor:{background:`${o}99`,border:"none"},selection:y,selectionInactive:y,selectionForeground:null,selectionOutline:"none",activeLine:W,activeLineBorder:{left:"none",right:"none"},ghostText:e,ghostTextOpacity:"0.5",specialChar:n,focusRing:`0 0 0 2px ${i}, 0 0 0 4px ${t}`,outlineWidth:"1px",searchMatch:{background:"#FFA72680",outline:B,foreground:o,shadow:"none",selectedBackground:t,selectedForeground:i,selectedOutline:`1px solid ${B}`,selectedShadow:"none"},selectionMatch:{background:H,outline:`${e}30`},matchingBracket:{background:M,outline:t,shadow:"none"},nonMatchingBracket:{background:`${n}20`,outline:n},panel:{background:E,foreground:o,border:l,borderWidth:"1px",outline:"none",shadow:"0 2px 8px rgba(0, 0, 0, 0.15)",buttonBackground:c,buttonForeground:o,buttonBorder:"none",buttonHoverBackground:"#CFD8DC",buttonHoverForeground:o,buttonHoverBorder:"none",buttonHoverShadow:"none",inputBackground:i,inputBorder:`1px solid ${l}`},gutter:{background:h,foreground:e,border:l,activeBackground:"#E0E0E0",activeForeground:o,activeFontWeight:"500",activeBorder:"none",foldHover:o},foldPlaceholder:{background:c,foreground:e,border:`${e}70`,borderStyle:"dotted"},tooltip:{background:c,foreground:o,border:l,shadow:"0 2px 8px rgba(0, 0, 0, 0.15)",listBackground:c,listBorder:"none",hoverBackground:C,selectedBackground:C,selectedForeground:o,selectedBorder:"none",icon:e,detail:e},diff:{insertedBackground:L,insertedForeground:F,insertedBorder:`1px solid ${F}30`,deletedBackground:T,deletedForeground:S,deletedBorder:`1px solid ${S}30`},diagnostic:{error:n,warning:r,info:t,hint:t,errorBackground:"transparent",warningBackground:"transparent",infoBackground:"transparent",borderWidth:"3px",underlineWidth:"2px"},scrollbar:{track:h,trackBorder:"none",thumb:e,thumbBorder:`3px solid ${h}`,thumbHover:o,thumbHoverShadow:"none"},merge:{backgroundColor:c,borderColor:l,buttonColor:o,buttonHoverColor:"#CFD8DC"}},syntax:{keyword:{color:t,fontWeight:"bold"},definitionKeyword:{color:t},modifier:{color:r,fontStyle:"italic"},separator:{color:d},operator:{color:s},punctuation:{color:e},bracket:{color:u},angleBracket:{color:o},squareBracket:{color:n},name:{color:f},localVariable:{color:d},variableDefinition:{color:d},function:{color:p},self:{color:r},label:{color:v,fontStyle:"italic"},property:{color:m,fontStyle:"normal"},type:{color:r},typeDefinition:{color:d,fontWeight:"bold"},className:{color:r,fontStyle:"italic"},namespace:{color:s,fontStyle:"italic"},tag:{color:p},attribute:{color:f},content:{color:o},string:{color:g},regexp:{color:d},atom:{color:u},constantName:{color:p},specialVariable:{color:f},number:{color:r},constant:{color:r},comment:{fontStyle:"italic",color:e},meta:{color:e},processingInstruction:{color:g},annotation:{color:n,fontStyle:"italic"},heading:{fontWeight:"bold",color:m},headingLevel:{color:v},heading5:{color:u},heading2:{color:r},heading3:{color:t},heading4:{color:s},heading6:{color:g},list:{color:m},monospace:{color:o},contentSeparator:{color:t},link:{color:u,fontWeight:"500",textDecoration:"underline",textUnderlinePosition:"under"},url:{color:t,textDecoration:"underline",textUnderlineOffset:"2px"},emphasis:{fontStyle:"italic",color:r},strong:{fontWeight:"bold",color:s},strikethrough:{color:n,textDecoration:"line-through"},invalid:{color:o,textDecoration:"underline wavy",borderBottom:`1px dotted ${n}`},inserted:{color:g},deleted:{color:n},changed:{color:r}}}),N=$.extension,P=$.mergeStyles});O();export{A as applyMergeRevertStyles,N as materialLight,P as materialLightMergeStyles};
