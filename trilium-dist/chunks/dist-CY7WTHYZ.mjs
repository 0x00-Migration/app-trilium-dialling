import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{a as k,b as v}from"./chunk-3ZJ47CJ2.mjs";import"./chunk-BTCNBGMY.mjs";import"./chunk-JKUTL7D2.mjs";import{b as x}from"./chunk-T5P4TFY7.mjs";function W(d){let b=document.createElement("style");b.id="cm-merge-revert-styles",b.textContent=`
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
  `;let m=document.getElementById("cm-merge-revert-styles");m&&m.remove(),document.head.appendChild(b)}var u,o,l,t,h,c,e,s,a,n,p,r,f,y,i,C,g,$,F,S,w,B,H,E,D=x(()=>{v();u="#292D3E",o="#adb4d5",l="#444267",t="#9ca5ce",h="#BFC7D5",c="#C3E88D",e="#82AAFF",s="#C792EA",a="#F78C6C",n="#FFCB6B",p="#89DDFF",r="#fe7f8d",f="#cf93c7",y="#80CBC4",i="#202331",C="#2e324817",g="#343A50",$="#444267AA",F="#2E3248",S="#2c3c2e80",w="#3e2e3180",B=k({name:"Palenight",dark:!0,ui:{background:u,foreground:o,border:"none",cursor:h,cursorWidth:"2px",cursorShadow:"none",fatCursor:{background:`${h}99`,border:"none"},selection:"#3b385d",selectionInactive:"#3b385d",selectionForeground:null,selectionOutline:"none",activeLine:C,activeLineBorder:{left:"none",right:"none"},ghostText:t,ghostTextOpacity:"0.5",specialChar:r,focusRing:`0 0 0 2px ${u}, 0 0 0 4px ${e}`,outlineWidth:"1px",searchMatch:{background:`${l}CC`,outline:e,foreground:o,shadow:"none",selectedBackground:e,selectedForeground:u,selectedOutline:`1px solid ${e}`,selectedShadow:"none"},selectionMatch:{background:$,outline:`${t}50`},matchingBracket:{background:F,outline:e,shadow:"none"},nonMatchingBracket:{background:`${r}40`,outline:r},panel:{background:i,foreground:o,border:l,borderWidth:"1px",outline:"none",shadow:"none",buttonBackground:g,buttonForeground:o,buttonBorder:"none",buttonHoverBackground:"#3A4058",buttonHoverForeground:o,buttonHoverBorder:"none",buttonHoverShadow:"none",inputBackground:u,inputBorder:`1px solid ${l}`},gutter:{background:i,foreground:t,border:"#3A405880",activeBackground:"#2A2D40",activeForeground:o,activeFontWeight:"500",activeBorder:"none",foldHover:o},foldPlaceholder:{background:g,foreground:t,border:`${t}70`,borderStyle:"dotted"},tooltip:{background:g,foreground:o,border:"#3A4058",shadow:"0 2px 8px rgba(0, 0, 0, 0.4)",listBackground:g,listBorder:"none",hoverBackground:"transparent",selectedBackground:l,selectedForeground:h,selectedBorder:"none",icon:t,detail:t},diff:{insertedBackground:S,insertedForeground:c,insertedBorder:`1px solid ${c}40`,deletedBackground:w,deletedForeground:r,deletedBorder:`1px solid ${r}40`},diagnostic:{error:r,warning:n,info:e,hint:e,errorBackground:"transparent",warningBackground:"transparent",infoBackground:"transparent",borderWidth:"3px",underlineWidth:"2px"},scrollbar:{track:i,trackBorder:"none",thumb:l,thumbBorder:`3px solid ${i}`,thumbHover:"#515580",thumbHoverShadow:"none"},merge:{backgroundColor:i,borderColor:"#3A4058",buttonColor:o,buttonHoverColor:"#3A4058"}},syntax:{keyword:{color:e,fontWeight:"bold"},definitionKeyword:{color:e},modifier:{color:f,fontStyle:"italic"},operator:{color:p},punctuation:{color:p},name:{color:o},localVariable:{color:a},variableDefinition:{color:a},nameDefinition:{color:p},function:{color:e},self:{color:s},label:{color:e},property:{color:y,fontStyle:"normal"},type:{color:s},typeDefinition:{color:s,fontWeight:"bold"},className:{color:n,fontStyle:"italic"},namespace:{color:n,fontStyle:"italic"},tag:{color:r},attribute:{color:n},content:{color:o},string:{color:c},number:{color:a},constant:{color:a},comment:{fontStyle:"italic",color:t},meta:{color:t},processingInstruction:{color:c},atom:{color:f},specialVariable:{color:f},annotation:{color:r,fontStyle:"italic"},heading:{fontWeight:"bold",color:n},headingLevel:{color:n},list:{color:n},quote:{color:t},monospace:{color:o},contentSeparator:{color:n},link:{color:s,fontWeight:"500",textDecoration:"underline",textUnderlinePosition:"under"},url:{color:e,textDecoration:"underline",textUnderlineOffset:"2px"},emphasis:{fontStyle:"italic",color:c},strong:{fontWeight:"bold",color:n},strikethrough:{color:r,textDecoration:"line-through"},invalid:{color:o,textDecoration:"underline wavy",borderBottom:`1px wavy ${r}`},inserted:{color:c},deleted:{color:r},changed:{color:a}}}),H=B.extension,E=B.mergeStyles});D();export{W as applyMergeRevertStyles,H as palenight,E as palenightMergeStyles};
