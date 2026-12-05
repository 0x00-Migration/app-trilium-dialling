import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{a as m,b as $}from"./chunk-3ZJ47CJ2.mjs";import"./chunk-BTCNBGMY.mjs";import"./chunk-JKUTL7D2.mjs";import{b as S}from"./chunk-T5P4TFY7.mjs";function O(c){let s=document.createElement("style");s.id="cm-merge-revert-styles",s.textContent=`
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
  `;let p=document.getElementById("cm-merge-revert-styles");p&&p.remove(),document.head.appendChild(s)}var g,o,w,C,b,e,r,n,l,i,f,u,W,k,h,t,d,a,x,F,B,H,D,v,y,T,I,M=S(()=>{$();g="#1b1e26",o="#e4dff0",w="#db45a270",C="#2b303b",b="#ffffff",e="#d679fa",r="#24e3c3",n="#ffdd80",l="#a6e07a",i="#fc7860",f="#a8aab9",u="#fe6bbc",W="#fe7099",k="#c7c7ff",h="#6ae4b9",t="#59a2fe",d="#fb7586",a="#242830",x="#30343d40",F="#1f232d",B="#db45a230",H="#0f3a2440",D="#78112230",v="#ff5d7a",y=m({name:"Andromeda",dark:!0,ui:{background:g,foreground:o,border:"none",cursor:b,cursorWidth:"2px",cursorShadow:"none",fatCursor:{background:`${b}99`,border:"none"},selection:"#db45a248",selectionInactive:"#db45a248",selectionForeground:b,selectionOutline:"none",activeLine:x,activeLineBorder:{left:"none",right:"none"},ghostText:f,ghostTextOpacity:"0.5",specialChar:d,focusRing:`0 0 0 2px ${g}, 0 0 0 4px ${e}`,outlineWidth:"1px",searchMatch:{background:B,outline:`${e}30`,foreground:o,shadow:"none",selectedBackground:"#db45a280",selectedForeground:o,selectedOutline:`1px solid ${e}99`,selectedShadow:"none"},selectionMatch:{background:"#db45a240",outline:`${e}50`},matchingBracket:{background:B,outline:`${e}99`,shadow:"none"},nonMatchingBracket:{background:"#ff405030",outline:d},panel:{background:a,foreground:r,border:"#3a3e4c",borderWidth:"1px",outline:"none",shadow:"none",buttonBackground:a,buttonForeground:r,buttonBorder:"none",buttonHoverBackground:"#343946",buttonHoverForeground:r,buttonHoverBorder:"none",buttonHoverShadow:"none",inputBackground:g,inputBorder:"1px solid #3a3e4c"},gutter:{background:a,foreground:"#828fa8",border:"#33384550",activeBackground:x,activeForeground:o,activeFontWeight:"500",activeBorder:"none",foldHover:o},foldPlaceholder:{background:"transparent",foreground:w,border:`${e}70`,borderStyle:"dotted"},tooltip:{background:F,foreground:o,border:"#3a3e4c",shadow:"0 2px 8px rgba(0, 0, 0, 0.3)",listBackground:C,listBorder:"none",hoverBackground:"transparent",selectedBackground:"#db45a240",selectedForeground:o,selectedBorder:"none",icon:"#828fa8",detail:"#828fa8"},diff:{insertedBackground:H,insertedForeground:l,insertedBorder:`1px solid ${l}40`,deletedBackground:D,deletedForeground:v,deletedBorder:`1px solid ${v}40`},diagnostic:{error:d,warning:n,info:t,hint:t,errorBackground:"transparent",warningBackground:"transparent",infoBackground:"transparent",borderWidth:"3px",underlineWidth:"2px"},scrollbar:{track:a,trackBorder:"none",thumb:"#3b4151",thumbBorder:`3px solid ${a}`,thumbHover:"#4e5568",thumbHoverShadow:"none"},merge:{backgroundColor:a,borderColor:"#3a3e4c",buttonColor:r,buttonHoverColor:"#343946"}},syntax:{keyword:{color:e,fontWeight:"bold"},definitionKeyword:{color:e},modifier:{color:t,fontStyle:"italic"},functionDefinition:{color:r},operator:{color:k},punctuation:{color:k},name:{color:r},function:{color:n},self:{color:i},label:{color:n},property:{color:r,fontStyle:"normal"},type:{color:n},typeDefinition:{color:n,fontWeight:"bold"},className:{color:n,fontStyle:"italic"},namespace:{color:h,fontStyle:"italic"},tag:{color:W},attribute:{color:t},content:{color:o},string:{color:l},number:{color:i},constant:{color:i},comment:{fontStyle:"italic",color:f},meta:{color:f},processingInstruction:{color:l},annotation:{color:t,fontStyle:"italic"},heading:{fontWeight:"bold",color:u},headingLevel:{color:u},list:{color:u},monospace:{color:u},contentSeparator:{color:u},link:{color:t,fontWeight:"500",textDecoration:"underline",textUnderlinePosition:"under"},url:{color:h,textDecoration:"underline",textUnderlineOffset:"2px"},emphasis:{fontStyle:"italic",color:h},strong:{fontWeight:"bold",color:i},strikethrough:{color:d,textDecoration:"line-through"},invalid:{color:d,textDecoration:"underline wavy"},inserted:{color:l},deleted:{color:d},changed:{color:i}}}),T=y.extension,I=y.mergeStyles});M();export{T as andromeda,I as andromedaMergeStyles,O as applyMergeRevertStyles};
