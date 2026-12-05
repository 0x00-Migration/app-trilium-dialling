import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{a as k,b as w}from"./chunk-3ZJ47CJ2.mjs";import"./chunk-BTCNBGMY.mjs";import"./chunk-JKUTL7D2.mjs";import{b as S}from"./chunk-T5P4TFY7.mjs";function I(c){let g=document.createElement("style");g.id="cm-merge-revert-styles",g.textContent=`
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
  `;let m=document.getElementById("cm-merge-revert-styles");m&&m.remove(),document.head.appendChild(g)}var d,o,f,i,B,C,a,b,e,n,x,u,l,F,r,h,t,W,H,p,D,v,s,L,M,E,y,$,P,R,O=S(()=>{w();d="#ffffff",o="#24292e",f="#BBDFFF",i="#6a737d",B="#f6f8fa",C="#116329",a="#58616b",b="#6f42c1",e="#005cc5",n="#c10722",x="#032f62",u="#0e6f2a",l="#953800",F="#f1f8ff",r="#e1e4e8",h="#f8f9fa",t="#bf1127",W="#BBDFFF20",H="#e8f0fe",p="#0366d6",D="#b08800",v="#79b8ff40",s="#035cc3",L="#743fcd",M="#e6ffec80",E="#ffebe980",y="#0f6d31",$=k({name:"GitHub Light",dark:!1,ui:{background:d,foreground:o,border:"none",cursor:o,cursorWidth:"2px",cursorShadow:"none",fatCursor:{background:`${o}99`,border:"none"},selection:f,selectionInactive:f,selectionForeground:o,selectionOutline:"none",activeLine:W,activeLineBorder:{left:"none",right:"none"},ghostText:"#959da5",ghostTextOpacity:"0.5",specialChar:t,focusRing:`0 0 0 2px ${d}, 0 0 0 4px ${s}`,outlineWidth:"1px",searchMatch:{background:"#daebff",outline:e,foreground:o,shadow:"none",selectedBackground:"#79b8ff",selectedForeground:d,selectedOutline:`1px solid ${e}`,selectedShadow:"none"},selectionMatch:{background:v,outline:`${f}50`},matchingBracket:{background:H,outline:`${p}b0`,shadow:"none"},nonMatchingBracket:{background:"#ffeef080",outline:t},panel:{background:B,foreground:i,border:r,borderWidth:"1px",outline:"none",shadow:"none",buttonBackground:d,buttonForeground:o,buttonBorder:"none",buttonHoverBackground:"#f5f5f5",buttonHoverForeground:o,buttonHoverBorder:"none",buttonHoverShadow:"none",inputBackground:d,inputBorder:`1px solid ${r}`},gutter:{background:B,foreground:i,border:r,activeBackground:F,activeForeground:o,activeFontWeight:"500",activeBorder:"none",foldHover:o},foldPlaceholder:{background:v,foreground:i,border:`${r}70`,borderStyle:"dotted"},tooltip:{background:h,foreground:o,border:r,shadow:"0 1px 5px rgba(0, 0, 0, 0.1)",listBackground:h,listBorder:"none",hoverBackground:`${p}15`,selectedBackground:`${p}30`,selectedForeground:o,selectedBorder:"none",icon:i,detail:i},diff:{insertedBackground:M,insertedForeground:y,insertedBorder:`1px solid ${y}30`,deletedBackground:E,deletedForeground:n,deletedBorder:`1px solid ${n}30`},diagnostic:{error:t,warning:D,info:s,hint:s,errorBackground:"transparent",warningBackground:"transparent",infoBackground:"transparent",borderWidth:"3px",underlineWidth:"2px"},scrollbar:{track:r,trackBorder:"none",thumb:o,thumbBorder:`3px solid ${r}`,thumbHover:a,thumbHoverShadow:"none"},merge:{backgroundColor:h,borderColor:r,buttonColor:o,buttonHoverColor:"#f5f5f5"}},syntax:{keyword:{color:n,fontWeight:"bold"},definitionKeyword:{color:n},modifier:{color:l,fontStyle:"italic"},functionDefinition:{color:e},operator:{color:o},punctuation:{color:a},name:{color:e},function:{color:u},self:{color:l},label:{color:u},property:{color:b,fontStyle:"normal"},type:{color:n},typeDefinition:{color:n,fontWeight:"bold"},className:{color:b,fontStyle:"italic"},namespace:{color:e,fontStyle:"italic"},tag:{color:C},attribute:{color:b},content:{color:o},string:{color:x},number:{color:l},constant:{color:l},comment:{fontStyle:"italic",color:a},meta:{color:a},processingInstruction:{color:u},annotation:{color:t,fontStyle:"italic"},heading:{fontWeight:"bold",color:e},headingLevel:{color:e},quote:{color:a},monospace:{color:o},contentSeparator:{color:e},link:{color:L,fontWeight:"500",textDecoration:"underline",textUnderlinePosition:"under"},url:{color:s,textDecoration:"underline",textUnderlineOffset:"2px"},emphasis:{fontStyle:"italic",color:x},strong:{fontWeight:"bold",color:e},strikethrough:{color:t,textDecoration:"line-through"},invalid:{color:o,textDecoration:"underline wavy",borderBottom:`1px wavy ${t}`},inserted:{color:u},deleted:{color:t},changed:{color:l}}}),P=$.extension,R=$.mergeStyles});O();export{I as applyMergeRevertStyles,P as githubLight,R as githubLightMergeStyles};
