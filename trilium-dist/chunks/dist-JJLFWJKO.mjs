import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{a as m,b as S}from"./chunk-3ZJ47CJ2.mjs";import"./chunk-BTCNBGMY.mjs";import"./chunk-JKUTL7D2.mjs";import{b as y}from"./chunk-T5P4TFY7.mjs";function A(c){let f=document.createElement("style");f.id="cm-merge-revert-styles",f.textContent=`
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
  `;let p=document.getElementById("cm-merge-revert-styles");p&&p.remove(),document.head.appendChild(f)}var d,l,i,o,k,r,x,u,e,h,$,a,s,t,n,g,b,w,B,C,W,D,F,H,M,v,I,L,E=y(()=>{S();d="#212121",l="#505d64",i="#606f7a",o="#96a4b2",k="#a0a4ae",r="#bdbdbd",x="#e0e0e0",u="#202325",e="#fc7c6e",h="#fb7e57",$="#fb789a",a="#facf4e",s="#ffad42",t="#56c8d8",n="#889dfa",g="#de7cee",b="#6abf69",w="#99d066",B="#4ebaaa",C="#2d333b30",W="#ffffff1f",D="#4A707A80",F="#39496650",H="#1e3d2780",M="#4e282880",v=m({name:"Material Dark",dark:!0,ui:{background:d,foreground:r,border:"none",cursor:k,cursorWidth:"2px",cursorShadow:"none",fatCursor:{background:`${k}99`,border:"none"},selection:"#ffffff1c",selectionInactive:"#ffffff1c",selectionForeground:null,selectionOutline:"none",activeLine:C,activeLineBorder:{left:"none",right:"none"},ghostText:o,ghostTextOpacity:"0.5",specialChar:e,focusRing:`0 0 0 2px ${d}, 0 0 0 4px ${t}`,outlineWidth:"1px",searchMatch:{background:"#394966cc",outline:t,foreground:x,shadow:"none",selectedBackground:t,selectedForeground:d,selectedOutline:`1px solid ${t}`,selectedShadow:"none"},selectionMatch:{background:D,outline:`${i}50`},matchingBracket:{background:F,outline:t,shadow:"none"},nonMatchingBracket:{background:`${e}40`,outline:e},panel:{background:d,foreground:r,border:o,borderWidth:"1px",outline:"none",shadow:"none",buttonBackground:l,buttonForeground:r,buttonBorder:"none",buttonHoverBackground:i,buttonHoverForeground:r,buttonHoverBorder:"none",buttonHoverShadow:"none",inputBackground:d,inputBorder:`1px solid ${o}`},gutter:{background:u,foreground:o,border:l,activeBackground:"#252a2c",activeForeground:r,activeFontWeight:"500",activeBorder:"none",foldHover:r},foldPlaceholder:{background:l,foreground:o,border:`${o}70`,borderStyle:"dotted"},tooltip:{background:l,foreground:r,border:o,shadow:"0 2px 8px rgba(0, 0, 0, 0.3)",listBackground:l,listBorder:"none",hoverBackground:"transparent",selectedBackground:W,selectedForeground:x,selectedBorder:"none",icon:o,detail:o},diff:{insertedBackground:H,insertedForeground:b,insertedBorder:`1px solid ${b}40`,deletedBackground:M,deletedForeground:e,deletedBorder:`1px solid ${e}40`},diagnostic:{error:e,warning:s,info:t,hint:t,errorBackground:"transparent",warningBackground:"transparent",infoBackground:"transparent",borderWidth:"3px",underlineWidth:"2px"},scrollbar:{track:u,trackBorder:"none",thumb:i,thumbBorder:`3px solid ${u}`,thumbHover:o,thumbHoverShadow:"none"},merge:{backgroundColor:u,borderColor:o,buttonColor:r,buttonHoverColor:i}},syntax:{keyword:{color:e,fontWeight:"bold"},definitionKeyword:{color:e},modifier:{color:h,fontStyle:"italic"},operator:{color:r},punctuation:{color:o},name:{color:n},variable:{color:w},localVariable:{color:n},variableDefinition:{color:n},function:{color:t},self:{color:h},label:{color:t,fontStyle:"italic"},property:{color:g,fontStyle:"normal"},type:{color:e},typeDefinition:{color:e,fontWeight:"bold"},className:{color:a,fontStyle:"italic"},namespace:{color:n,fontStyle:"italic"},tag:{color:g},attribute:{color:a},content:{color:r},string:{color:s},regexp:{color:$},null:{color:a},number:{color:a},constant:{color:h},comment:{fontStyle:"italic",color:o},meta:{color:o},processingInstruction:{color:b},annotation:{color:e,fontStyle:"italic"},heading:{fontWeight:"bold",color:B},headingLevel:{color:a},heading2:{color:s},heading3:{color:t},heading4:{color:n},heading5:{color:g},heading6:{color:e},list:{color:B},quote:{color:o},monospace:{color:r},contentSeparator:{color:n},link:{color:g,fontWeight:"500",textDecoration:"underline",textUnderlinePosition:"under"},url:{color:t,textDecoration:"underline",textUnderlineOffset:"2px"},emphasis:{fontStyle:"italic",color:s},strong:{fontWeight:"bold",color:n},strikethrough:{color:e,textDecoration:"line-through"},invalid:{color:r,textDecoration:"underline wavy",borderBottom:`1px wavy ${e}`},inserted:{color:b},deleted:{color:e},changed:{color:a}}}),I=v.extension,L=v.mergeStyles});E();export{A as applyMergeRevertStyles,I as materialDark,L as materialDarkMergeStyles};
