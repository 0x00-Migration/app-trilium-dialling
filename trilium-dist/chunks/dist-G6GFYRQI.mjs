import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{a as k,b as $}from"./chunk-3ZJ47CJ2.mjs";import"./chunk-BTCNBGMY.mjs";import"./chunk-JKUTL7D2.mjs";import{b as S}from"./chunk-T5P4TFY7.mjs";function I(i){let g=document.createElement("style");g.id="cm-merge-revert-styles",g.textContent=`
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
  `;let p=document.getElementById("cm-merge-revert-styles");p&&p.remove(),document.head.appendChild(g)}var b,o,m,e,u,n,f,r,a,x,B,w,l,h,d,c,t,C,W,v,F,D,s,H,M,E,y,T,P,L=S(()=>{$();b="#0d1117",o="#c9d1d9",m="#264F78",e="#8d96a0",u="#ffffff",n="#7ee787",f="#d2a8ff",r="#79c0ff",a="#ff7b72",x="#a5d6ff",B="#2c333a",w="#3c444d",l="#ffab70",h="#161b22",d="#30363d",c="#21262d",t="#f97583",C="#2d333b1a",W="#3a587a75",v="#4d90fe",F="#d29922",D="#3a587a55",s="#58a6ff",H="#bc8cff",M="#2ea04350",E="#f8514940",y=k({name:"GitHub Dark",dark:!0,ui:{background:b,foreground:o,border:"none",cursor:u,cursorWidth:"2px",cursorShadow:"none",fatCursor:{background:`${u}99`,border:"none"},selection:"#032f56",selectionInactive:"#032f56",selectionForeground:null,selectionOutline:"none",activeLine:C,activeLineBorder:{left:"none",right:"none"},ghostText:e,ghostTextOpacity:"0.5",specialChar:t,focusRing:`0 0 0 2px ${b}, 0 0 0 4px ${s}`,outlineWidth:"1px",searchMatch:{background:"#3a587a",outline:r,foreground:o,shadow:"none",selectedBackground:v,selectedForeground:u,selectedOutline:`1px solid ${r}`,selectedShadow:"none"},selectionMatch:{background:D,outline:`${m}50`},matchingBracket:{background:W,outline:v,shadow:"none"},nonMatchingBracket:{background:`${t}40`,outline:t},panel:{background:c,foreground:o,border:d,borderWidth:"1px",outline:"none",shadow:"none",buttonBackground:c,buttonForeground:o,buttonBorder:"none",buttonHoverBackground:B,buttonHoverForeground:o,buttonHoverBorder:"none",buttonHoverShadow:"none",inputBackground:b,inputBorder:`1px solid ${d}`},gutter:{background:h,foreground:e,border:d,activeBackground:c,activeForeground:o,activeFontWeight:"500",activeBorder:"none",foldHover:o},foldPlaceholder:{background:c,foreground:e,border:`${d}70`,borderStyle:"dotted"},tooltip:{background:c,foreground:o,border:d,shadow:"0 2px 8px rgba(0, 0, 0, 0.3)",listBackground:c,listBorder:"none",hoverBackground:"transparent",selectedBackground:m,selectedForeground:u,selectedBorder:"none",icon:e,detail:e},diff:{insertedBackground:M,insertedForeground:n,insertedBorder:`1px solid ${n}40`,deletedBackground:E,deletedForeground:a,deletedBorder:`1px solid ${a}40`},diagnostic:{error:t,warning:F,info:s,hint:s,errorBackground:"transparent",warningBackground:"transparent",infoBackground:"transparent",borderWidth:"3px",underlineWidth:"2px"},scrollbar:{track:h,trackBorder:"none",thumb:d,thumbBorder:`3px solid ${h}`,thumbHover:w,thumbHoverShadow:"none"},merge:{backgroundColor:c,borderColor:d,buttonColor:o,buttonHoverColor:B}},syntax:{keyword:{color:a,fontWeight:"bold"},definitionKeyword:{color:a},modifier:{color:l,fontStyle:"italic"},functionDefinition:{color:r},operator:{color:o},punctuation:{color:e},name:{color:r},function:{color:n},self:{color:l},label:{color:n},property:{color:f,fontStyle:"normal"},type:{color:a},typeDefinition:{color:a,fontWeight:"bold"},className:{color:f,fontStyle:"italic"},namespace:{color:r,fontStyle:"italic"},tag:{color:n},attribute:{color:f},content:{color:o},string:{color:x},number:{color:l},constant:{color:l},comment:{fontStyle:"italic",color:e},meta:{color:e},processingInstruction:{color:n},annotation:{color:t,fontStyle:"italic"},heading:{fontWeight:"bold",color:r},headingLevel:{color:r},quote:{color:e},monospace:{color:o},contentSeparator:{color:r},link:{color:H,fontWeight:"500",textDecoration:"underline",textUnderlinePosition:"under"},url:{color:s,textDecoration:"underline",textUnderlineOffset:"2px"},emphasis:{fontStyle:"italic",color:x},strong:{fontWeight:"bold",color:r},strikethrough:{color:t,textDecoration:"line-through"},invalid:{color:o,textDecoration:"underline wavy",borderBottom:`1px wavy ${t}`},inserted:{color:n},deleted:{color:t},changed:{color:l}}}),T=y.extension,P=y.mergeStyles});L();export{I as applyMergeRevertStyles,T as githubDark,P as githubDarkMergeStyles};
