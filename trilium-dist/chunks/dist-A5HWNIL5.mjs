import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{a as p,b as x}from"./chunk-3ZJ47CJ2.mjs";import"./chunk-BTCNBGMY.mjs";import"./chunk-JKUTL7D2.mjs";import{b as k}from"./chunk-T5P4TFY7.mjs";function S(u){let s=document.createElement("style");s.id="cm-merge-revert-styles",s.textContent=`
    .cm-merge-revert {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-start;
      padding: 4px;
      background-color: ${u.backgroundColor};
      border-left: 1px solid ${u.borderColor};
      border-right: 1px solid ${u.borderColor};
      width: 32px;
    }
    
    .cm-merge-revert button {
      width: 100%;
      height: auto;
      background-color: transparent;
      border: none;
      color: ${u.buttonColor};
      cursor: pointer;
      margin: 0 auto;
      font-size: 20px;
    }
    
    .cm-merge-revert button:hover {
      background-color: ${u.buttonHoverColor};
    }
  `;let f=document.getElementById("cm-merge-revert-styles");f&&f.remove(),document.head.appendChild(s)}var g,e,o,t,c,n,d,a,l,r,b,i,h,B,v,m,w,C,y=k(()=>{x();g="#282a36",e="#44475a",o="#f8f8f2",t="#92a4d9",c="#8be9fd",n="#50fa7b",d="#ffb86c",a="#ff79c6",l="#bd93f9",r="#ff7d77",b="#f1fa8c",i="#21222c",h=`${e}8c`,B=`${e}26`,v="#7f90c4",m=p({name:"Dracula",dark:!0,ui:{background:g,foreground:o,border:"none",cursor:o,cursorWidth:"2px",cursorShadow:"none",fatCursor:{background:`${o}99`,border:"none"},selection:h,selectionInactive:h,selectionForeground:null,selectionOutline:"none",activeLine:B,activeLineBorder:{left:"none",right:"none"},ghostText:t,ghostTextOpacity:"0.6",specialChar:r,focusRing:`0 0 0 2px ${g}, 0 0 0 4px ${l}`,outlineWidth:"1px",searchMatch:{background:`${d}40`,outline:d,foreground:o,shadow:"none",selectedBackground:d,selectedForeground:g,selectedOutline:`1px solid ${d}`,selectedShadow:"none"},selectionMatch:{background:`${e}80`,outline:`${t}80`},matchingBracket:{background:`${e}80`,outline:n,shadow:"none"},nonMatchingBracket:{background:`${r}40`,outline:r},panel:{background:i,foreground:o,border:e,borderWidth:"1px",outline:"none",shadow:"none",buttonBackground:e,buttonForeground:o,buttonBorder:"none",buttonHoverBackground:t,buttonHoverForeground:o,buttonHoverBorder:"none",buttonHoverShadow:"none",inputBackground:g,inputBorder:`1px solid ${e}`},gutter:{background:g,foreground:v,border:e,activeBackground:e,activeForeground:o,activeFontWeight:"500",activeBorder:"none",foldHover:o},foldPlaceholder:{background:e,foreground:t,border:`${t}70`,borderStyle:"dotted"},tooltip:{background:i,foreground:o,border:e,shadow:"0 2px 8px rgba(0, 0, 0, 0.4)",listBackground:i,listBorder:"none",hoverBackground:e,selectedBackground:e,selectedForeground:o,selectedBorder:"none",icon:l,detail:t},diff:{insertedBackground:`${n}26`,insertedForeground:n,insertedBorder:`1px solid ${n}40`,deletedBackground:`${r}26`,deletedForeground:r,deletedBorder:`1px solid ${r}40`},diagnostic:{error:r,warning:d,info:c,hint:l,errorBackground:"transparent",warningBackground:"transparent",infoBackground:"transparent",borderWidth:"3px",underlineWidth:"2px"},scrollbar:{track:i,trackBorder:"none",thumb:e,thumbBorder:`3px solid ${i}`,thumbHover:t,thumbHoverShadow:"none"},merge:{backgroundColor:i,borderColor:e,buttonColor:o,buttonHoverColor:e}},syntax:{keyword:{color:a},definitionKeyword:{color:a},modifier:{color:a},separator:{color:o},angleBracket:{color:o},squareBracket:{color:o},brace:{color:o},operator:{color:a},punctuation:{color:o},name:{color:o},localVariable:{color:o},variableDefinition:{color:o},nameDefinition:{color:n},function:{color:n},self:{color:l,fontStyle:"italic"},label:{color:c},property:{color:o},type:{color:c,fontStyle:"italic"},typeDefinition:{color:c,fontStyle:"italic"},className:{color:c},namespace:{color:c},tag:{color:a},attribute:{color:n,fontStyle:"italic"},content:{color:o},string:{color:b},regexp:{color:r},number:{color:l},constant:{color:l},comment:{color:t,fontStyle:"italic"},meta:{color:t},processingInstruction:{color:a},annotation:{color:n,fontStyle:"italic"},heading:{color:l,fontWeight:"bold"},headingLevel:{color:l},list:{color:c},quote:{color:b,fontStyle:"italic"},monospace:{color:n},contentSeparator:{color:t},link:{color:c,textDecoration:"underline",textUnderlinePosition:"under"},url:{color:c,textDecoration:"underline",textUnderlineOffset:"2px"},emphasis:{color:b,fontStyle:"italic"},strong:{color:d,fontWeight:"bold"},strikethrough:{textDecoration:"line-through"},invalid:{color:r,textDecoration:"underline wavy",borderBottom:`1px wavy ${r}`},inserted:{color:n},deleted:{color:r},changed:{color:d}}}),w=m.extension,C=m.mergeStyles});y();export{S as applyMergeRevertStyles,w as dracula,C as draculaMergeStyles};
