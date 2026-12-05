import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{a as p,b as C}from"./chunk-3ZJ47CJ2.mjs";import"./chunk-BTCNBGMY.mjs";import"./chunk-JKUTL7D2.mjs";import{b as $}from"./chunk-T5P4TFY7.mjs";function O(i){let g=document.createElement("style");g.id="cm-merge-revert-styles",g.textContent=`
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
  `;let h=document.getElementById("cm-merge-revert-styles");h&&h.remove(),document.head.appendChild(g)}var r,b,u,n,W,m,c,a,o,e,d,k,s,l,F,H,t,D,f,x,B,v,M,L,y,S,w,I,N,T=$(()=>{C();r="#1c2434",b="#2d3748",u="#4a5568",n="#57657a",W="#edf2f750",m="#f7fafc",c="#f0f4f8",a="#0e6d86",o="#0369a1",e="#2566aa",d="#1a365d",k="#be282a",s="#a24b11",l="#845d06",F="#167249",H="#734bc5",t="#c61724",D="#ebf4ff40",f="#ffffff",x="#90cdf480",B="#63b3ed40",v="#0c779220",M="#e6ffec60",L="#ffebe9a0",y="#24783b",S="#cf222e",w=p({name:"Basic Light",dark:!1,ui:{background:f,foreground:r,border:"none",cursor:b,cursorWidth:"2px",cursorShadow:"none",fatCursor:{background:`${b}99`,border:"none"},selection:x,selectionInactive:x,selectionForeground:d,selectionOutline:"none",activeLine:D,activeLineBorder:{left:"none",right:"none"},ghostText:n,ghostTextOpacity:"0.5",specialChar:t,focusRing:`0 0 0 2px ${f}, 0 0 0 4px ${e}`,outlineWidth:"1px",searchMatch:{background:B,outline:e,foreground:r,shadow:"none",selectedBackground:"#63b3ed70",selectedForeground:r,selectedOutline:`1px solid ${e}`,selectedShadow:"none"},selectionMatch:{background:B,outline:`${e}30`},matchingBracket:{background:v,outline:e,shadow:"none"},nonMatchingBracket:{background:`${t}20`,outline:t},panel:{background:c,foreground:n,border:"#e2e8f0",borderWidth:"1px",outline:"none",shadow:"none",buttonBackground:c,buttonForeground:u,buttonBorder:"none",buttonHoverBackground:"#e2e8f0",buttonHoverForeground:u,buttonHoverBorder:"none",buttonHoverShadow:"none",inputBackground:f,inputBorder:"1px solid #e2e8f0"},gutter:{background:c,foreground:u,border:"#e2e8f0",activeBackground:W,activeForeground:r,activeFontWeight:"500",activeBorder:"none",foldHover:r},foldPlaceholder:{background:"transparent",foreground:n,border:`${e}50`,borderStyle:"dotted"},tooltip:{background:m,foreground:r,border:"#e2e8f0",shadow:"0 2px 8px rgba(0, 0, 0, 0.1)",listBackground:m,listBorder:"none",hoverBackground:"transparent",selectedBackground:v,selectedForeground:r,selectedBorder:"none",icon:n,detail:n},diff:{insertedBackground:M,insertedForeground:y,insertedBorder:`1px solid ${y}30`,deletedBackground:L,deletedForeground:S,deletedBorder:`1px solid ${S}30`},diagnostic:{error:t,warning:l,info:a,hint:a,errorBackground:"transparent",warningBackground:"transparent",infoBackground:"transparent",borderWidth:"3px",underlineWidth:"2px"},scrollbar:{track:c,trackBorder:"none",thumb:"#cbd5e0",thumbBorder:`3px solid ${c}`,thumbHover:"#a0aec0",thumbHoverShadow:"none"},merge:{backgroundColor:c,borderColor:"#e2e8f0",buttonColor:u,buttonHoverColor:"#e2e8f0"}},syntax:{keyword:{color:d,fontWeight:"bold"},definitionKeyword:{color:d},modifier:{color:o,fontStyle:"italic"},angleBracket:{color:s},squareBracket:{color:k},functionDefinition:{color:e},operator:{color:F},punctuation:{color:a},name:{color:e},function:{color:o},self:{color:o},label:{color:o},property:{color:e,fontStyle:"normal"},type:{color:l},typeDefinition:{color:l,fontWeight:"bold"},className:{color:l,fontStyle:"italic"},namespace:{color:e,fontStyle:"italic"},tag:{color:H},attribute:{color:l},content:{color:r},string:{color:s},regexp:{color:k},constantName:{color:d},standardName:{color:d},null:{color:o},heading5:{color:o},heading6:{color:o},number:{color:o},constant:{color:s},comment:{fontStyle:"italic",color:n},meta:{color:o},processingInstruction:{color:a},annotation:{color:t,fontStyle:"italic"},heading:{fontWeight:"bold",color:o},list:{color:o},quote:{color:b},monospace:{color:r},contentSeparator:{color:l},link:{color:a,fontWeight:"500",textDecoration:"underline",textUnderlinePosition:"under"},url:{color:s,textDecoration:"underline",textUnderlineOffset:"2px"},emphasis:{fontStyle:"italic",color:d},strong:{fontWeight:"bold",color:e},strikethrough:{color:t,textDecoration:"line-through"},invalid:{color:r,textDecoration:"underline wavy",borderBottom:`1px wavy ${t}`},inserted:{color:a},deleted:{color:t},changed:{color:o}}}),I=w.extension,N=w.mergeStyles});T();export{O as applyMergeRevertStyles,I as basicLight,N as basicLightMergeStyles};
