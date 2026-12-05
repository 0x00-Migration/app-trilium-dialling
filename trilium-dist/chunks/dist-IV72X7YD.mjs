import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{a as m,b as $}from"./chunk-3ZJ47CJ2.mjs";import"./chunk-BTCNBGMY.mjs";import"./chunk-JKUTL7D2.mjs";import{b as y}from"./chunk-T5P4TFY7.mjs";function C(a){let b=document.createElement("style");b.id="cm-merge-revert-styles",b.textContent=`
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
  `;let f=document.getElementById("cm-merge-revert-styles");f&&f.remove(),document.head.appendChild(b)}var i,e,p,c,u,r,d,l,o,g,t,s,k,n,x,B,h,v,D,F,w=y(()=>{$();i="#282c34",e="#abb2bf",p="#9fa6b5",c="#9fa6b5",u="#56b6c2",r="#61afef",d="#d688ee",l="#98c379",o="#f9828a",g="#d29b67",t="#e5c07b",s="#21252b",k="#528bff",n="#363c49",x="#2c313c",B="#8b93a6",h="#353b45",v=m({name:"One Dark",dark:!0,ui:{background:i,foreground:e,border:"none",cursor:k,cursorWidth:"2px",cursorShadow:"none",fatCursor:{background:`${k}99`,border:"none"},selection:n,selectionInactive:n,selectionForeground:null,selectionOutline:"none",activeLine:x,activeLineBorder:{left:"none",right:"none"},ghostText:c,ghostTextOpacity:"0.6",specialChar:o,focusRing:`0 0 0 2px ${i}, 0 0 0 4px ${r}`,outlineWidth:"1px",searchMatch:{background:`${r}33`,outline:r,foreground:e,shadow:"none",selectedBackground:`${r}66`,selectedForeground:e,selectedOutline:`1px solid ${r}`,selectedShadow:"none"},selectionMatch:{background:"#aafe661a",outline:`${c}80`},matchingBracket:{background:"#bad0f847",outline:e,shadow:"none"},nonMatchingBracket:{background:`${o}40`,outline:o},panel:{background:s,foreground:e,border:"#181a1f",borderWidth:"1px",outline:"none",shadow:"none",buttonBackground:h,buttonForeground:e,buttonBorder:"none",buttonHoverBackground:n,buttonHoverForeground:e,buttonHoverBorder:"none",buttonHoverShadow:"none",inputBackground:i,inputBorder:`1px solid ${n}`},gutter:{background:i,foreground:B,border:"transparent",activeBackground:x,activeForeground:e,activeFontWeight:"500",activeBorder:"none",foldHover:e},foldPlaceholder:{background:"transparent",foreground:p,border:`${c}70`,borderStyle:"dotted"},tooltip:{background:h,foreground:e,border:"#181a1f",shadow:"0 2px 8px rgba(0, 0, 0, 0.4)",listBackground:h,listBorder:"none",hoverBackground:n,selectedBackground:n,selectedForeground:e,selectedBorder:"none",icon:r,detail:p},diff:{insertedBackground:`${l}26`,insertedForeground:l,insertedBorder:`1px solid ${l}40`,deletedBackground:`${o}26`,deletedForeground:o,deletedBorder:`1px solid ${o}40`},diagnostic:{error:o,warning:t,info:r,hint:u,errorBackground:"transparent",warningBackground:"transparent",infoBackground:"transparent",borderWidth:"3px",underlineWidth:"2px"},scrollbar:{track:s,trackBorder:"none",thumb:n,thumbBorder:`3px solid ${s}`,thumbHover:B,thumbHoverShadow:"none"},merge:{backgroundColor:s,borderColor:n,buttonColor:e,buttonHoverColor:n}},syntax:{keyword:{color:d},definitionKeyword:{color:d},modifier:{color:d},separator:{color:e},angleBracket:{color:e},squareBracket:{color:e},brace:{color:e},operator:{color:u},punctuation:{color:e},name:{color:o},localVariable:{color:o},variableDefinition:{color:o},nameDefinition:{color:o},function:{color:r},self:{color:o,fontStyle:"italic"},label:{color:o},property:{color:o},type:{color:t},typeDefinition:{color:t},className:{color:t},namespace:{color:t},tag:{color:o},attribute:{color:g},content:{color:e},string:{color:l},regexp:{color:u},number:{color:g},constant:{color:g},comment:{color:c,fontStyle:"italic"},meta:{color:p},processingInstruction:{color:d},annotation:{color:t},heading:{color:o,fontWeight:"bold"},headingLevel:{color:o},list:{color:o},quote:{color:c,fontStyle:"italic"},monospace:{color:l},contentSeparator:{color:c},link:{color:r,textDecoration:"underline",textUnderlinePosition:"under"},url:{color:u,textDecoration:"underline",textUnderlineOffset:"2px"},emphasis:{color:d,fontStyle:"italic"},strong:{color:g,fontWeight:"bold"},strikethrough:{textDecoration:"line-through"},invalid:{color:o,textDecoration:"underline wavy",borderBottom:`1px wavy ${o}`},inserted:{color:l},deleted:{color:o},changed:{color:t}}}),D=v.extension,F=v.mergeStyles});w();export{C as applyMergeRevertStyles,D as oneDark,F as oneDarkMergeStyles};
