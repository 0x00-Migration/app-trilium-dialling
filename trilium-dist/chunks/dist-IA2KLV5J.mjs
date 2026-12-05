import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{a as k,b as y}from"./chunk-3ZJ47CJ2.mjs";import"./chunk-BTCNBGMY.mjs";import"./chunk-JKUTL7D2.mjs";import{b as v}from"./chunk-T5P4TFY7.mjs";function M(d){let h=document.createElement("style");h.id="cm-merge-revert-styles",h.textContent=`
    .cm-merge-revert {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-start;
      padding: 4px;
      background-color: ${d.backgroundColor};
      border-left: 1px solid ${d.borderColor};
      border-right: 1px solid ${d.borderColor};
      width: 32px;
    }
    
    .cm-merge-revert button {
      width: 100%;
      height: auto;
      background-color: transparent;
      border: none;
      color: ${d.buttonColor};
      cursor: pointer;
      margin: 0 auto;
      font-size: 20px;
    }
    
    .cm-merge-revert button:hover {
      background-color: ${d.buttonHoverColor};
    }
  `;let m=document.getElementById("cm-merge-revert-styles");m&&m.remove(),document.head.appendChild(h)}var p,i,a,e,o,x,c,u,t,f,r,s,l,g,n,S,b,$,w,C,W,F,B,E,O,H=v(()=>{y();p="#2e3440",i="#3b4252",a="#434c5e",e="#acb8cf",o="#d8dee9",x="#eceff4",c="#92c0be",u="#88c0d0",t="#9abbdc",f="#96bbe9",r="#fb9ea4",s="#f1a58d",l="#ebcb8b",g="#a5c08e",n="#d3accc",S="#d30102",b="#252a33",$="#3b425277",w="#4c566a80",C="#4c566a55",W="#3b4a3880",F="#4a393a80",B=k({name:"Nord",dark:!0,ui:{background:p,foreground:o,border:"none",cursor:o,cursorWidth:"2px",cursorShadow:"none",fatCursor:{background:`${o}99`,border:"none"},selection:"#40495b",selectionInactive:"#40495b",selectionForeground:null,selectionOutline:"none",activeLine:$,activeLineBorder:{left:"none",right:"none"},ghostText:e,ghostTextOpacity:"0.5",specialChar:r,focusRing:`0 0 0 2px ${p}, 0 0 0 4px ${u}`,outlineWidth:"1px",searchMatch:{background:`${f}80`,outline:c,foreground:o,shadow:"none",selectedBackground:t,selectedForeground:x,selectedOutline:`1px solid ${c}`,selectedShadow:"none"},selectionMatch:{background:w,outline:`${a}50`},matchingBracket:{background:C,outline:u,shadow:"none"},nonMatchingBracket:{background:`${r}40`,outline:S},panel:{background:b,foreground:o,border:e,borderWidth:"1px",outline:"none",shadow:"none",buttonBackground:i,buttonForeground:o,buttonBorder:"none",buttonHoverBackground:a,buttonHoverForeground:o,buttonHoverBorder:"none",buttonHoverShadow:"none",inputBackground:p,inputBorder:`1px solid ${e}`},gutter:{background:b,foreground:e,border:a,activeBackground:i,activeForeground:o,activeFontWeight:"500",activeBorder:"none",foldHover:o},foldPlaceholder:{background:i,foreground:e,border:`${e}70`,borderStyle:"dotted"},tooltip:{background:i,foreground:o,border:e,shadow:"0 2px 8px rgba(0, 0, 0, 0.3)",listBackground:i,listBorder:"none",hoverBackground:"transparent",selectedBackground:a,selectedForeground:x,selectedBorder:"none",icon:e,detail:e},diff:{insertedBackground:W,insertedForeground:g,insertedBorder:`1px solid ${g}40`,deletedBackground:F,deletedForeground:r,deletedBorder:`1px solid ${r}40`},diagnostic:{error:r,warning:l,info:t,hint:t,errorBackground:"transparent",warningBackground:"transparent",infoBackground:"transparent",borderWidth:"3px",underlineWidth:"2px"},scrollbar:{track:b,trackBorder:"none",thumb:a,thumbBorder:`3px solid ${b}`,thumbHover:e,thumbHoverShadow:"none"},merge:{backgroundColor:b,borderColor:e,buttonColor:o,buttonHoverColor:a}},syntax:{keyword:{color:f,fontWeight:"bold"},definitionKeyword:{color:f},modifier:{color:n,fontStyle:"italic"},separator:{color:g},angleBracket:{color:s},squareBracket:{color:r},brace:{color:c},operator:{color:n},punctuation:{color:o},name:{color:u},variable:{color:o},localVariable:{color:s},variableDefinition:{color:s},nameDefinition:{color:g},function:{color:c},self:{color:n},label:{color:c},property:{color:u,fontStyle:"normal"},type:{color:l},typeDefinition:{color:l,fontWeight:"bold"},className:{color:l,fontStyle:"italic"},namespace:{color:t,fontStyle:"italic"},tag:{color:r},attribute:{color:l},content:{color:o},string:{color:g},regexp:{color:n},atom:{color:n},specialVariable:{color:n},number:{color:s},constant:{color:s},comment:{fontStyle:"italic",color:e},meta:{color:e},processingInstruction:{color:c},annotation:{color:r,fontStyle:"italic"},heading:{fontWeight:"bold",color:t},headingLevel:{color:t},list:{color:t},quote:{color:n},monospace:{color:o,fontStyle:"italic"},contentSeparator:{color:t},link:{color:n,fontWeight:"500",textDecoration:"underline",textUnderlinePosition:"under"},url:{color:t,textDecoration:"underline",textUnderlineOffset:"2px"},emphasis:{fontStyle:"italic",color:l},strong:{fontWeight:"bold",color:u},strikethrough:{color:r,textDecoration:"line-through"},invalid:{color:o,textDecoration:"underline wavy",borderBottom:`1px wavy ${r}`},inserted:{color:c},deleted:{color:r},changed:{color:n}}}),E=B.extension,O=B.mergeStyles});H();export{M as applyMergeRevertStyles,E as nord,O as nordMergeStyles};
