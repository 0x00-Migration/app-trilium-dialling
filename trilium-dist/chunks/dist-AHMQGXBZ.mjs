import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{a as x,b as S}from"./chunk-3ZJ47CJ2.mjs";import"./chunk-BTCNBGMY.mjs";import"./chunk-JKUTL7D2.mjs";import{b as y}from"./chunk-T5P4TFY7.mjs";function E(i){let h=document.createElement("style");h.id="cm-merge-revert-styles",h.textContent=`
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
  `;let m=document.getElementById("cm-merge-revert-styles");m&&m.remove(),document.head.appendChild(h)}var p,o,e,g,u,r,b,B,t,k,a,c,l,n,$,d,f,s,w,C,F,W,D,H,v,O,I,M=y(()=>{S();p="#002b36",o="#073642",e="#8ba2aa",g="#657b83",u="#91a2a4",r="#a0afaf",b="#eee8d5",B="#fdf6e3",t="#fb7569",k="#fb7748",a="#c49823",c="#93a823",l="#3cafa5",n="#45a5ee",$="#9097ed",d="#fd6baa",f="#fb7565",s="#00252f",w="#99eeff0f",C="#02B8FF3F",F="#586e7580",W="#586e7540",D="#2aa19820",H="#dc322f20",v=x({name:"Solarized Dark",dark:!0,ui:{background:p,foreground:r,border:"none",cursor:u,cursorWidth:"2px",cursorShadow:"none",fatCursor:{background:`${u}99`,border:"none"},selection:"#02b8ff1d",selectionInactive:"#02b8ff1d",selectionForeground:null,selectionOutline:"none",activeLine:"#99eeff07",activeLineBorder:{left:"none",right:"none"},ghostText:g,ghostTextOpacity:"0.5",specialChar:t,focusRing:`0 0 0 2px ${p}, 0 0 0 4px ${n}`,outlineWidth:"1px",searchMatch:{background:`${e}99`,outline:n,foreground:b,shadow:"none",selectedBackground:n,selectedForeground:B,selectedOutline:`1px solid ${n}`,selectedShadow:"none"},selectionMatch:{background:F,outline:`${e}50`},matchingBracket:{background:W,outline:n,shadow:"none"},nonMatchingBracket:{background:`${t}40`,outline:f},panel:{background:s,foreground:u,border:o,borderWidth:"1px",outline:"none",shadow:"none",buttonBackground:o,buttonForeground:r,buttonBorder:"none",buttonHoverBackground:w,buttonHoverForeground:r,buttonHoverBorder:"none",buttonHoverShadow:"none",inputBackground:p,inputBorder:`1px solid ${o}`},gutter:{background:s,foreground:e,border:o,activeBackground:o,activeForeground:r,activeFontWeight:"500",activeBorder:"none",foldHover:u},foldPlaceholder:{background:o,foreground:g,border:`${e}70`,borderStyle:"dotted"},tooltip:{background:o,foreground:r,border:e,shadow:"0 2px 8px rgba(0, 0, 0, 0.3)",listBackground:o,listBorder:"none",hoverBackground:"transparent",selectedBackground:C,selectedForeground:b,selectedBorder:"none",icon:g,detail:g},diff:{insertedBackground:D,insertedForeground:c,insertedBorder:`1px solid ${c}40`,deletedBackground:H,deletedForeground:t,deletedBorder:`1px solid ${t}40`},diagnostic:{error:t,warning:a,info:n,hint:n,errorBackground:"transparent",warningBackground:"transparent",infoBackground:"transparent",borderWidth:"3px",underlineWidth:"2px"},scrollbar:{track:s,trackBorder:"none",thumb:o,thumbBorder:`3px solid ${s}`,thumbHover:e,thumbHoverShadow:"none"},merge:{backgroundColor:s,borderColor:e,buttonColor:r,buttonHoverColor:o}},syntax:{keyword:{color:c,fontWeight:"bold"},definitionKeyword:{color:c},modifier:{color:d,fontStyle:"italic"},separator:{color:l},operator:{color:$},punctuation:{color:u},bracket:{color:d},angleBracket:{color:e},squareBracket:{color:t},name:{color:l},variable:{color:r},localVariable:{color:l},variableDefinition:{color:l},function:{color:n},self:{color:d},label:{color:d},property:{color:l,fontStyle:"normal"},type:{color:k},typeDefinition:{color:k,fontWeight:"bold"},className:{color:k,fontStyle:"italic"},namespace:{color:d,fontStyle:"italic"},tag:{color:n},attribute:{color:r},content:{color:r},string:{color:a},regexp:{color:f},constantName:{color:a},standardName:{color:a},number:{color:d},constant:{color:d},comment:{fontStyle:"italic",color:e},meta:{color:t},processingInstruction:{color:c},annotation:{color:f,fontStyle:"italic"},heading:{fontWeight:"bold",color:a},headingLevel:{color:b},heading1:{color:B},list:{color:a},quote:{color:c},monospace:{color:r},contentSeparator:{color:a},link:{color:l,fontWeight:"500",textDecoration:"underline",textUnderlinePosition:"under"},url:{color:a,textDecoration:"underline",textUnderlineOffset:"2px"},emphasis:{fontStyle:"italic",color:c},strong:{fontWeight:"bold",color:b},strikethrough:{color:f,textDecoration:"line-through"},invalid:{color:e,textDecoration:"underline wavy",borderBottom:`1px dotted ${t}`},inserted:{color:c},deleted:{color:t},changed:{color:d}}}),O=v.extension,I=v.mergeStyles});M();export{E as applyMergeRevertStyles,O as solarizedDark,I as solarizedDarkMergeStyles};
