import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{a as p,b as S}from"./chunk-3ZJ47CJ2.mjs";import"./chunk-BTCNBGMY.mjs";import"./chunk-JKUTL7D2.mjs";import{b as y}from"./chunk-T5P4TFY7.mjs";function O(l){let b=document.createElement("style");b.id="cm-merge-revert-styles",b.textContent=`
    .cm-merge-revert {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-start;
      padding: 4px;
      background-color: ${l.backgroundColor};
      border-left: 1px solid ${l.borderColor};
      border-right: 1px solid ${l.borderColor};
      width: 32px;
    }
    
    .cm-merge-revert button {
      width: 100%;
      height: auto;
      background-color: transparent;
      border: none;
      color: ${l.buttonColor};
      cursor: pointer;
      margin: 0 auto;
      font-size: 20px;
    }
    
    .cm-merge-revert button:hover {
      background-color: ${l.buttonHoverColor};
    }
  `;let h=document.getElementById("cm-merge-revert-styles");h&&h.remove(),document.head.appendChild(b)}var a,o,u,r,m,k,x,i,e,t,d,n,c,f,v,$,s,w,g,C,F,W,H,D,B,I,L,M=y(()=>{S();a="#390000",o="#F8F8F8",u="#750000",r="#e7c0c0",m="#dd0000",k="#fc594d",x="#580000",i="#4a0000",e="#f95d54",t="#d47b3c",d="#fec758",n="#9df39f",c="#7df3f7",f="#7dcaf7",v="#c27df7",$="#f77dca",s="#ffffff",w="#ff000013",g="#680000",C="#75000080",F="#7500009a",W="#ff550040",H="#2a4a0080",D="#750000a0",B=p({name:"Volcano",dark:!0,ui:{background:a,foreground:o,border:"none",cursor:m,cursorWidth:"2px",cursorShadow:"none",fatCursor:{background:`${m}99`,border:"none"},selection:"#7500009c",selectionInactive:"#7500009c",selectionForeground:null,selectionOutline:"none",activeLine:w,activeLineBorder:{left:"none",right:"none"},ghostText:r,ghostTextOpacity:"0.5",specialChar:e,focusRing:`0 0 0 2px ${a}, 0 0 0 4px ${e}`,outlineWidth:"1px",searchMatch:{background:C,outline:e,foreground:o,shadow:"none",selectedBackground:e,selectedForeground:o,selectedOutline:`1px solid ${e}`,selectedShadow:"none"},selectionMatch:{background:F,outline:`${u}50`},matchingBracket:{background:W,outline:e,shadow:"none"},nonMatchingBracket:{background:`${e}40`,outline:s},panel:{background:x,foreground:o,border:a,borderWidth:"2px",outline:"none",shadow:"none",buttonBackground:i,buttonForeground:o,buttonBorder:"none",buttonHoverBackground:u,buttonHoverForeground:o,buttonHoverBorder:"none",buttonHoverShadow:"0 0 4px #ff550080",inputBackground:a,inputBorder:`1px solid ${a}`},gutter:{background:i,foreground:r,border:x,activeBackground:"#550000",activeForeground:o,activeFontWeight:"500",activeBorder:"none",foldHover:o},foldPlaceholder:{background:g,foreground:r,border:`${r}70`,borderStyle:"dotted"},tooltip:{background:g,foreground:o,border:`${e}60`,shadow:"0 2px 8px rgba(0, 0, 0, 0.4)",listBackground:g,listBorder:"none",hoverBackground:"transparent",selectedBackground:u,selectedForeground:o,selectedBorder:"none",icon:r,detail:r},diff:{insertedBackground:H,insertedForeground:n,insertedBorder:`1px solid ${n}40`,deletedBackground:D,deletedForeground:e,deletedBorder:`1px solid ${e}40`},diagnostic:{error:e,warning:t,info:c,hint:c,errorBackground:"transparent",warningBackground:"transparent",infoBackground:"transparent",borderWidth:"3px",underlineWidth:"2px"},scrollbar:{track:i,trackBorder:"none",thumb:u,thumbBorder:`3px solid ${i}`,thumbHover:e,thumbHoverShadow:"none"},merge:{backgroundColor:g,borderColor:i,buttonColor:o,buttonHoverColor:e}},syntax:{keyword:{color:k,fontWeight:"bold"},definitionKeyword:{color:k},modifier:{color:t,fontStyle:"italic"},separator:{color:o},operator:{color:v},punctuation:{color:r},name:{color:o},variable:{color:d},nameDefinition:{color:o},function:{color:c},self:{color:t},label:{color:c,fontStyle:"italic"},property:{color:c,fontStyle:"normal"},type:{color:n},typeDefinition:{color:n,fontWeight:"bold"},className:{color:d,fontStyle:"italic"},namespace:{color:f,fontStyle:"italic"},tag:{color:e},attribute:{color:d},content:{color:o},string:{color:d},regexp:{color:$},number:{color:t},constant:{color:t},comment:{fontStyle:"italic",color:r},meta:{color:r},processingInstruction:{color:n},annotation:{color:s,fontStyle:"italic"},heading:{fontWeight:"bold",color:t},headingLevel:{color:e,fontWeight:"bold"},heading2:{color:t},heading3:{color:d},heading4:{color:n},heading5:{color:c},heading6:{color:f},list:{color:t},quote:{color:r},monospace:{color:o},contentSeparator:{color:f},link:{color:v,fontWeight:"500",textDecoration:"underline",textUnderlinePosition:"under"},url:{color:c,textDecoration:"underline",textUnderlineOffset:"2px"},emphasis:{fontStyle:"italic",color:d},strong:{fontWeight:"bold",color:o},strikethrough:{color:s,textDecoration:"line-through"},invalid:{color:o,textDecoration:"underline wavy",borderBottom:`1px wavy ${s}`},inserted:{color:n},deleted:{color:e},changed:{color:t}}}),I=B.extension,L=B.mergeStyles});M();export{O as applyMergeRevertStyles,I as volcano,L as volcanoMergeStyles};
