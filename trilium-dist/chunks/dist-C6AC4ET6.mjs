import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{a as p,b as B}from"./chunk-3ZJ47CJ2.mjs";import"./chunk-BTCNBGMY.mjs";import"./chunk-JKUTL7D2.mjs";import{b as x}from"./chunk-T5P4TFY7.mjs";function F(i){let g=document.createElement("style");g.id="cm-merge-revert-styles",g.textContent=`
    .cm-merge-revert {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-start;
      padding: 4px;
      background-color: ${i.backgroundColor};
      border-left: 1px solid ${i.borderColor};
      border-right: 1px solid ${i.borderColor};
      width: 32px;
    }
    
    .cm-merge-revert button {
      width: 100%;
      height: auto;
      background-color: transparent;
      border: none;
      color: ${i.buttonColor};
      cursor: pointer;
      margin: 0 auto;
      font-size: 20px;
    }
    
    .cm-merge-revert button:hover {
      background-color: ${i.buttonHoverColor};
    }
  `;let h=document.getElementById("cm-merge-revert-styles");h&&h.remove(),document.head.appendChild(g)}var s,b,e,o,n,c,t,d,m,u,a,r,l,v,f,y,S,$,w,k,H,D,C=x(()=>{B();s="#24283b",b="#414868",e="#96a1cf",o="#c0caf5",n="#282e44",c="#1f2335",t="#fb7991",d="#ff9e64",m="#e0af68",u="#9ece6a",a="#2ac3de",r="#7aa2f7",l="#bb9af7",v="#292e427a",f="#6f7bb630",y="#6f7bb650",S="#3d59a150",$="#3b4a3880",w="#4a393a80",k=p({name:"Tokyo Night Storm",dark:!0,ui:{background:s,foreground:o,border:"none",cursor:o,cursorWidth:"2px",cursorShadow:"none",fatCursor:{background:`${o}99`,border:"none"},selection:f,selectionInactive:f,selectionForeground:null,selectionOutline:"none",activeLine:v,activeLineBorder:{left:"none",right:"none"},ghostText:e,ghostTextOpacity:"0.5",specialChar:t,focusRing:`0 0 0 2px ${s}, 0 0 0 4px ${r}`,outlineWidth:"1px",searchMatch:{background:`${r}40`,outline:r,foreground:o,shadow:"none",selectedBackground:r,selectedForeground:s,selectedOutline:`1px solid ${r}`,selectedShadow:"none"},selectionMatch:{background:y,outline:`${b}50`},matchingBracket:{background:S,outline:r,shadow:"none"},nonMatchingBracket:{background:`${t}20`,outline:t},panel:{background:n,foreground:o,border:e,borderWidth:"1px",outline:"none",shadow:"none",buttonBackground:n,buttonForeground:o,buttonBorder:"none",buttonHoverBackground:c,buttonHoverForeground:o,buttonHoverBorder:"none",buttonHoverShadow:"none",inputBackground:s,inputBorder:`1px solid ${e}`},gutter:{background:c,foreground:e,border:c,activeBackground:c,activeForeground:o,activeFontWeight:"500",activeBorder:"none",foldHover:o},foldPlaceholder:{background:n,foreground:e,border:`${e}70`,borderStyle:"dotted"},tooltip:{background:n,foreground:o,border:e,shadow:"0 2px 8px rgba(0, 0, 0, 0.3)",listBackground:n,listBorder:"none",hoverBackground:"transparent",selectedBackground:f,selectedForeground:o,selectedBorder:"none",icon:e,detail:e},diff:{insertedBackground:$,insertedForeground:u,insertedBorder:`1px solid ${u}40`,deletedBackground:w,deletedForeground:t,deletedBorder:`1px solid ${t}40`},diagnostic:{error:t,warning:d,info:a,hint:a,errorBackground:"transparent",warningBackground:"transparent",infoBackground:"transparent",borderWidth:"3px",underlineWidth:"2px"},scrollbar:{track:c,trackBorder:"none",thumb:b,thumbBorder:`3px solid ${c}`,thumbHover:e,thumbHoverShadow:"none"},merge:{backgroundColor:n,borderColor:e,buttonColor:o,buttonHoverColor:b}},syntax:{keyword:{color:l,fontWeight:"bold"},definitionKeyword:{color:l},modifier:{color:d,fontStyle:"italic"},separator:{color:o},operator:{color:l},punctuation:{color:e},name:{color:o},function:{color:r},self:{color:d},label:{color:r,fontStyle:"italic"},property:{color:r,fontStyle:"normal"},type:{color:a},typeDefinition:{color:a,fontWeight:"bold"},className:{color:m,fontStyle:"italic"},namespace:{color:r,fontStyle:"italic"},tag:{color:l},attribute:{color:m},content:{color:o},string:{color:u},regexp:{color:"#b4f9f8"},standardName:{color:l},number:{color:d},constant:{color:d},comment:{fontStyle:"italic",color:e},meta:{color:e},processingInstruction:{color:u},annotation:{color:t,fontStyle:"italic"},heading:{fontWeight:"bold",color:"#89ddff"},headingLevel:{color:"#89ddff"},heading1:{color:"#89ddff",fontWeight:"bold"},list:{color:"#89ddff"},quote:{color:e},monospace:{color:o},contentSeparator:{color:r},link:{color:l,fontWeight:"500",textDecoration:"underline",textUnderlinePosition:"under"},url:{color:a,textDecoration:"underline",textUnderlineOffset:"2px"},emphasis:{fontStyle:"italic",color:a},strong:{fontWeight:"bold",color:o},strikethrough:{color:t,textDecoration:"line-through"},invalid:{color:o,textDecoration:"underline wavy",borderBottom:`1px wavy ${t}`},inserted:{color:u},deleted:{color:t},changed:{color:d}}}),H=k.extension,D=k.mergeStyles});C();export{F as applyMergeRevertStyles,H as tokyoNightStorm,D as tokyoNightStormMergeStyles};
