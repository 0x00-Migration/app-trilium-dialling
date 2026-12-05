import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{a as p,b as S}from"./chunk-3ZJ47CJ2.mjs";import"./chunk-BTCNBGMY.mjs";import"./chunk-JKUTL7D2.mjs";import{b as $}from"./chunk-T5P4TFY7.mjs";function O(d){let g=document.createElement("style");g.id="cm-merge-revert-styles",g.textContent=`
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
  `;let h=document.getElementById("cm-merge-revert-styles");h&&h.remove(),document.head.appendChild(g)}var b,o,t,k,m,i,l,w,e,a,n,u,s,r,f,C,c,W,F,x,D,H,M,B,v,y,I,L,T=$(()=>{S();b="#1e2124",o="#e2e2e2",t="#5c88da",k="#b8b8b8",m="#ffffff",i="#e4e4e4",l="#a2a2a2",w="#000000",e="#f47e86",a="#f39c12",n="#ffcb6b",u="#98c379",s="#56b6c2",r="#61afef",f="#d284e9",C="#f48073",c="#252529",W="#3a5991aa",F="#3a3d4166",x="#2a2c31",D="#3a599140",H="#1e462c50",M="#5c1e2340",B="#73c991",v="#f07178",y=p({name:"Basic Dark",dark:!0,ui:{background:b,foreground:o,border:"none",cursor:m,cursorWidth:"2px",cursorShadow:"none",fatCursor:{background:`${m}99`,border:"none"},selection:"#3a59916f",selectionInactive:"#3a59916f",selectionForeground:o,selectionOutline:"none",activeLine:"#3a3d415f",activeLineBorder:{left:"none",right:"none"},ghostText:k,ghostTextOpacity:"0.5",specialChar:e,focusRing:`0 0 0 2px ${b}, 0 0 0 4px ${t}`,outlineWidth:"1px",searchMatch:{background:"#4a74c480",outline:t,foreground:o,shadow:"none",selectedBackground:`${t}90`,selectedForeground:o,selectedOutline:`1px solid ${t}`,selectedShadow:"none"},selectionMatch:{background:"#4a74c440",outline:`${t}50`},matchingBracket:{background:D,outline:`${f}a0`,shadow:"none"},nonMatchingBracket:{background:`${e}40`,outline:e},panel:{background:c,foreground:i,border:"#3a3a3a",borderWidth:"1px",outline:"none",shadow:"none",buttonBackground:c,buttonForeground:i,buttonBorder:"none",buttonHoverBackground:"#35373d",buttonHoverForeground:i,buttonHoverBorder:"none",buttonHoverShadow:"none",inputBackground:b,inputBorder:"1px solid #3a3a3a"},gutter:{background:c,foreground:l,border:"#35383d",activeBackground:F,activeForeground:k,activeFontWeight:"500",activeBorder:"none",foldHover:o},foldPlaceholder:{background:"transparent",foreground:t,border:`${t}70`,borderStyle:"dotted"},tooltip:{background:x,foreground:o,border:"#3a3a3a",shadow:"0 2px 8px rgba(0, 0, 0, 0.3)",listBackground:x,listBorder:"none",hoverBackground:"transparent",selectedBackground:W,selectedForeground:o,selectedBorder:"none",icon:l,detail:l},diff:{insertedBackground:H,insertedForeground:B,insertedBorder:`1px solid ${B}40`,deletedBackground:M,deletedForeground:v,deletedBorder:`1px solid ${v}40`},diagnostic:{error:e,warning:n,info:r,hint:r,errorBackground:"transparent",warningBackground:"transparent",infoBackground:"transparent",borderWidth:"3px",underlineWidth:"2px"},scrollbar:{track:c,trackBorder:"none",thumb:"#444448",thumbBorder:`3px solid ${c}`,thumbHover:"#55555a",thumbHoverShadow:"none"},merge:{backgroundColor:c,borderColor:"#3a3a3a",buttonColor:i,buttonHoverColor:"#35373d"}},syntax:{keyword:{color:n,fontWeight:"bold"},definitionKeyword:{color:n},modifier:{color:a,fontStyle:"italic"},operator:{color:f},punctuation:{color:f},name:{color:r},function:{color:r},self:{color:a},property:{color:s,fontStyle:"normal"},type:{color:s},typeDefinition:{color:s,fontWeight:"bold"},className:{color:s,fontStyle:"italic"},namespace:{color:r,fontStyle:"italic"},tag:{color:n},attribute:{color:r},content:{color:o},string:{color:u},number:{color:a},constant:{color:a},comment:{fontStyle:"italic",color:l},meta:{color:e},processingInstruction:{color:u},annotation:{color:e,fontStyle:"italic"},heading:{fontWeight:"bold",color:n},headingLevel:{color:n},list:{color:n},quote:{color:l},monospace:{color:o},contentSeparator:{color:r},link:{color:C,fontWeight:"500",textDecoration:"underline",textUnderlinePosition:"under"},url:{color:u,textDecoration:"underline",textUnderlineOffset:"2px"},emphasis:{fontStyle:"italic",color:r},strong:{fontWeight:"bold",color:a,textShadow:`0 0 2px ${w}`},strikethrough:{color:e,textDecoration:"line-through"},invalid:{color:o,textDecoration:"underline wavy",borderBottom:`1px wavy ${e}`},inserted:{color:u},deleted:{color:e},changed:{color:a}}}),I=y.extension,L=y.mergeStyles});T();export{O as applyMergeRevertStyles,I as basicDark,L as basicDarkMergeStyles};
