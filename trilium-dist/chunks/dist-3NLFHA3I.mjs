import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{a as x,b as B}from"./chunk-3ZJ47CJ2.mjs";import"./chunk-BTCNBGMY.mjs";import"./chunk-JKUTL7D2.mjs";import{b as k}from"./chunk-T5P4TFY7.mjs";function D(a){let g=document.createElement("style");g.id="cm-merge-revert-styles",g.textContent=`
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
  `;let p=document.getElementById("cm-merge-revert-styles");p&&p.remove(),document.head.appendChild(g)}var c,v,b,u,r,n,e,o,i,t,l,f,d,h,s,y,$,S,w,m,H,F,C=k(()=>{B();c="#000000",v="#0a0a0a",b="#1f1f1f",u="#a1a1a1",r="#b0b0b0",n="#ffffff",e="#ffff00",o="#00ffff",i="#00ff00",t="#ff7967",l="#fe5dfb",f="#42a6ff",d="#ff9900",h="#cf81f9",s="#1a1a1a",y="#264f78",$="#264f7880",S="#00550060",w="#55000060",m=x({name:"High Contrast Dark",dark:!0,ui:{background:c,foreground:n,border:`1px solid ${r}`,cursor:e,cursorWidth:"3px",cursorShadow:"none",fatCursor:{background:e,border:`2px solid ${n}`},selection:"#1a3865",selectionInactive:"#1a3865",selectionForeground:null,selectionOutline:`2px solid ${o}`,activeLine:"#2a2a2a82",activeLineBorder:{left:`3px solid ${o}`,right:`1px solid ${r}`},ghostText:u,ghostTextOpacity:"0.7",specialChar:t,searchMatch:{background:"#006400",outline:i,foreground:n,shadow:"none",selectedBackground:i,selectedForeground:c,selectedOutline:`2px solid ${n}`,selectedShadow:"none"},selectionMatch:{background:$,outline:`${o}50`},matchingBracket:{background:b,outline:o,shadow:"none"},nonMatchingBracket:{background:"#33000050",outline:t},panel:{background:c,foreground:n,border:r,borderWidth:"2px",outline:`1px solid ${r}`,shadow:"none",buttonBackground:s,buttonForeground:o,buttonBorder:`1px solid ${r}`,buttonHoverBackground:b,buttonHoverForeground:o,buttonHoverBorder:`1px solid ${o}`,buttonHoverShadow:"none",inputBackground:v,inputBorder:`1px solid ${r}`},gutter:{background:c,foreground:r,border:r,activeBackground:b,activeForeground:e,activeFontWeight:"bold",activeBorder:`1px solid ${u}`,foldHover:o},foldPlaceholder:{background:s,foreground:o,border:o,borderStyle:"solid"},tooltip:{background:s,foreground:n,border:o,listBackground:s,listBorder:`1px solid ${r}`,hoverBackground:"transparent",selectedBackground:y,selectedForeground:e,selectedBorder:`1px solid ${o}`,icon:o,detail:e,shadow:"none"},diff:{insertedBackground:S,insertedForeground:i,insertedBorder:`1px solid ${i}`,deletedBackground:w,deletedForeground:t,deletedBorder:`1px solid ${t}`},diagnostic:{error:t,warning:e,info:o,hint:o,errorBackground:"#33000020",warningBackground:"#33330020",infoBackground:"#00333320",borderWidth:"4px",underlineWidth:"3px"},scrollbar:{track:c,trackBorder:`1px solid ${r}`,thumb:r,thumbBorder:`2px solid ${n}`,thumbHover:o,thumbHoverShadow:"none"},focusRing:`0 0 0 2px ${c}, 0 0 0 5px ${o}`,outlineWidth:"2px",merge:{backgroundColor:c,borderColor:o,buttonColor:o,buttonHoverColor:e}},syntax:{keyword:{color:l,fontWeight:"bold"},definitionKeyword:{color:l},modifier:{color:h,fontStyle:"italic"},separator:{color:o},operator:{color:o},punctuation:{color:n},bracket:{color:e},angleBracket:{color:o},brace:{color:o},name:{color:n},localVariable:{color:d},variableDefinition:{color:d},nameDefinition:{color:o},function:{color:f},self:{color:t},label:{color:f},property:{color:o,fontStyle:"normal"},type:{color:e},typeDefinition:{color:e,fontWeight:"bold"},className:{color:e,fontStyle:"italic"},namespace:{color:d,fontStyle:"italic"},tag:{color:l},attribute:{color:e},content:{color:n},string:{color:i},regexp:{color:l},number:{color:d},constant:{color:d},comment:{fontStyle:"italic",color:u},meta:{color:u},processingInstruction:{color:i},annotation:{color:t,fontStyle:"italic"},heading:{fontWeight:"bold",color:l},headingLevel:{color:l},list:{color:l},quote:{color:h},monospace:{color:f,fontStyle:"italic"},contentSeparator:{color:h},link:{color:l,fontWeight:"500",textDecoration:"underline",textUnderlinePosition:"under"},url:{color:o,textDecoration:"underline",textUnderlineOffset:"2px"},emphasis:{fontStyle:"italic",color:l},strong:{fontWeight:"bold",color:d},strikethrough:{color:t,textDecoration:"line-through"},invalid:{color:t,textDecoration:"underline wavy",borderBottom:`2px wavy ${t}`},inserted:{color:i},deleted:{color:t},changed:{color:e}}}),H=m.extension,F=m.mergeStyles});C();export{D as applyMergeRevertStyles,H as highContrastDark,F as highContrastDarkMergeStyles};
