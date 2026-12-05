import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{a as p,b as y}from"./chunk-3ZJ47CJ2.mjs";import"./chunk-BTCNBGMY.mjs";import"./chunk-JKUTL7D2.mjs";import{b as v}from"./chunk-T5P4TFY7.mjs";function O(a){let u=document.createElement("style");u.id="cm-merge-revert-styles",u.textContent=`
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
  `;let h=document.getElementById("cm-merge-revert-styles");h&&h.remove(),document.head.appendChild(u)}var g,o,t,m,b,i,s,d,n,e,f,l,$,k,r,c,S,x,w,C,W,F,H,D,B,I,N,M=v(()=>{y();g="#1a2a33",o="#d0d8e0",t="#8faebd",m="#c594c5",b="#a9d3ab",i="#51baaf",s="#7caee0",d="#fd887f",n="#cfa17b",e="#ffb74d",f="#9ccc65",l="#4dd0e1",$="#97a6ed",k="#de8aed",r="#fe8780",c="#233039",S="#314443aa",x="#2a3b42",w="#2c5a3acc",C="#5d482faa",W="#7c9aa8",F="#2c5a3a80",H="#28513a80",D="#763c3c70",B=p({name:"Forest",dark:!0,ui:{background:g,foreground:o,border:"none",cursor:m,cursorWidth:"2px",cursorShadow:"none",fatCursor:{background:`${m}99`,border:"none"},selection:"#2c5a3a92",selectionInactive:"#2c5a3a92",selectionForeground:o,selectionOutline:"none",activeLine:"#31444366",activeLineBorder:{left:"none",right:"none"},ghostText:"#8fa7b5",ghostTextOpacity:"0.5",specialChar:r,focusRing:`0 0 0 2px ${g}, 0 0 0 4px ${e}`,outlineWidth:"1px",searchMatch:{background:"#4d653b80",outline:`${e}90`,foreground:o,shadow:"none",selectedBackground:"#42855c",selectedForeground:o,selectedOutline:`1px solid ${e}90`,selectedShadow:"none"},selectionMatch:{background:C,outline:`${e}40`},matchingBracket:{background:F,outline:`${e}80`,shadow:"none"},nonMatchingBracket:{background:"#5d482f80",outline:`${r}80`},panel:{background:c,foreground:o,border:"#3e5059",borderWidth:"1px",outline:"none",shadow:"none",buttonBackground:c,buttonForeground:o,buttonBorder:"none",buttonHoverBackground:"#2d3d47",buttonHoverForeground:o,buttonHoverBorder:"none",buttonHoverShadow:"none",inputBackground:g,inputBorder:"1px solid #3e5059"},gutter:{background:c,foreground:W,border:"#3e505980",activeBackground:S,activeForeground:o,activeFontWeight:"500",activeBorder:"none",foldHover:o},foldPlaceholder:{background:"transparent",foreground:t,border:`${e}70`,borderStyle:"dotted"},tooltip:{background:x,foreground:o,border:"#3e5059",shadow:"0 2px 8px rgba(0, 0, 0, 0.3)",listBackground:x,listBorder:"none",hoverBackground:"transparent",selectedBackground:w,selectedForeground:o,selectedBorder:"none",icon:t,detail:t},diff:{insertedBackground:H,insertedForeground:f,insertedBorder:`1px solid ${f}40`,deletedBackground:D,deletedForeground:d,deletedBorder:`1px solid ${d}40`},diagnostic:{error:r,warning:e,info:l,hint:l,errorBackground:"transparent",warningBackground:"transparent",infoBackground:"transparent",borderWidth:"3px",underlineWidth:"2px"},scrollbar:{track:c,trackBorder:"none",thumb:"#3e5059",thumbBorder:`3px solid ${c}`,thumbHover:"#4e616a",thumbHoverShadow:"none"},merge:{backgroundColor:c,borderColor:"#3e5059",buttonColor:o,buttonHoverColor:"#2d3d47"}},syntax:{keyword:{color:b,fontWeight:"bold"},definitionKeyword:{color:b},modifier:{color:n,fontStyle:"italic"},operator:{color:k},punctuation:{color:k},name:{color:i},localVariable:{color:s},variableDefinition:{color:s},nameDefinition:{color:i},function:{color:s},self:{color:n},label:{color:s},property:{color:f,fontStyle:"normal"},type:{color:e},typeDefinition:{color:e,fontWeight:"bold"},className:{color:e,fontStyle:"italic"},namespace:{color:i,fontStyle:"italic"},tag:{color:$},attribute:{color:l},content:{color:o},string:{color:d},number:{color:n},constant:{color:n},comment:{fontStyle:"italic",color:t},meta:{color:t},processingInstruction:{color:d},standardName:{color:n,fontWeight:"bold"},heading5:{color:e},heading6:{color:e},annotation:{color:r,fontStyle:"italic"},heading:{fontWeight:"bold",color:e},list:{color:e},quote:{color:t},monospace:{color:o},contentSeparator:{color:l},link:{color:e,fontWeight:"500",textDecoration:"underline",textUnderlinePosition:"under"},url:{color:l,textDecoration:"underline",textUnderlineOffset:"2px"},emphasis:{fontStyle:"italic",color:i},strong:{fontWeight:"bold",color:b},strikethrough:{color:r,textDecoration:"line-through"},invalid:{color:o,textDecoration:"underline wavy",borderBottom:`1px wavy ${r}`},inserted:{color:d},deleted:{color:r},changed:{color:n}}}),I=B.extension,N=B.mergeStyles});M();export{O as applyMergeRevertStyles,I as forest,N as forestMergeStyles};
