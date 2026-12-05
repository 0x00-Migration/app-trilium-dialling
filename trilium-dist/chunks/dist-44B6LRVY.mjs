import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{a as p,b as m}from"./chunk-3ZJ47CJ2.mjs";import"./chunk-BTCNBGMY.mjs";import"./chunk-JKUTL7D2.mjs";import{b as x}from"./chunk-T5P4TFY7.mjs";function W(d){let g=document.createElement("style");g.id="cm-merge-revert-styles",g.textContent=`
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
  `;let b=document.getElementById("cm-merge-revert-styles");b&&b.remove(),document.head.appendChild(g)}var l,f,i,h,e,o,n,a,t,c,r,u,B,s,v,y,$,S,k,H,F,w=x(()=>{m();l="#ffffff",f="#e0e0e0",i="#4f4f4f",h="#505050",e="#000000",o="#0000ff",n="#095959",a="#0e5d0c",t="#a40000",c="#800080",r="#8e3003",u="#6600cc",B="#7c3400",s="#f0f0f0",v="#0078d4",y="#0078d480",$="#00800040",S="#c8000040",k=p({name:"High Contrast Light",dark:!1,ui:{background:l,foreground:e,border:`2px solid ${e}`,cursor:o,cursorWidth:"3px",cursorShadow:"none",fatCursor:{background:o,border:`2px solid ${e}`},selection:"#9fc3fe",selectionInactive:"#9fc3fe",selectionForeground:null,selectionOutline:`2px solid ${o}`,activeLine:"#ffffccba",activeLineBorder:{left:`3px solid ${o}`,right:`1px solid ${i}`},ghostText:i,ghostTextOpacity:"0.7",specialChar:t,searchMatch:{background:"#ffff00",outline:r,foreground:e,shadow:"none",selectedBackground:r,selectedForeground:l,selectedOutline:`2px solid ${e}`,selectedShadow:"none"},selectionMatch:{background:y,outline:`${o}50`},matchingBracket:{background:f,outline:n,shadow:"none"},nonMatchingBracket:{background:"#ff000030",outline:t},panel:{background:l,foreground:e,border:e,borderWidth:"2px",outline:`2px solid ${e}`,shadow:"none",buttonBackground:s,buttonForeground:o,buttonBorder:`2px solid ${e}`,buttonHoverBackground:f,buttonHoverForeground:o,buttonHoverBorder:`2px solid ${o}`,buttonHoverShadow:"none",inputBackground:l,inputBorder:`2px solid ${e}`},gutter:{background:l,foreground:h,border:e,activeBackground:f,activeForeground:o,activeFontWeight:"bold",activeBorder:`1px solid ${i}`,foldHover:n},foldPlaceholder:{background:s,foreground:o,border:o,borderStyle:"solid"},tooltip:{background:s,foreground:e,border:o,listBackground:s,listBorder:`2px solid ${e}`,hoverBackground:"transparent",selectedBackground:v,selectedForeground:l,selectedBorder:`2px solid ${o}`,icon:n,detail:r,shadow:"none"},diff:{insertedBackground:$,insertedForeground:a,insertedBorder:`2px solid ${a}`,deletedBackground:S,deletedForeground:t,deletedBorder:`2px solid ${t}`},diagnostic:{error:t,warning:r,info:o,hint:o,errorBackground:"#ff000020",warningBackground:"#ff990020",infoBackground:`${o}20`,borderWidth:"4px",underlineWidth:"3px"},scrollbar:{track:l,trackBorder:`2px solid ${e}`,thumb:h,thumbBorder:`2px solid ${e}`,thumbHover:o,thumbHoverShadow:"none"},focusRing:`0 0 0 2px ${l}, 0 0 0 5px ${o}`,outlineWidth:"2px",merge:{backgroundColor:l,borderColor:o,buttonColor:o,buttonHoverColor:r}},syntax:{keyword:{color:c,fontWeight:"bold"},definitionKeyword:{color:c},modifier:{color:u,fontStyle:"italic"},separator:{color:o},operator:{color:n},punctuation:{color:e},bracket:{color:B},angleBracket:{color:n},brace:{color:n},name:{color:e},localVariable:{color:r},variableDefinition:{color:r},nameDefinition:{color:o},function:{color:o},self:{color:t},label:{color:o},property:{color:o,fontStyle:"normal"},type:{color:n},typeDefinition:{color:n,fontWeight:"bold"},className:{color:n,fontStyle:"italic"},namespace:{color:r,fontStyle:"italic"},tag:{color:c},attribute:{color:n},content:{color:e},string:{color:a},regexp:{color:c},number:{color:r},constant:{color:r},comment:{fontStyle:"italic",color:i},meta:{color:i},processingInstruction:{color:a},annotation:{color:t,fontStyle:"italic"},heading:{fontWeight:"bold",color:c},headingLevel:{color:c},list:{color:c},quote:{color:u},monospace:{color:o,fontStyle:"italic"},contentSeparator:{color:u},link:{color:u,fontWeight:"500",textDecoration:"underline",textUnderlinePosition:"under"},url:{color:o,textDecoration:"underline",textUnderlineOffset:"2px"},emphasis:{fontStyle:"italic",color:c},strong:{fontWeight:"bold",color:r},strikethrough:{color:t,textDecoration:"line-through"},invalid:{color:t,textDecoration:"underline wavy",borderBottom:`2px wavy ${t}`},inserted:{color:a},deleted:{color:t},changed:{color:r}}}),H=k.extension,F=k.mergeStyles});w();export{W as applyMergeRevertStyles,H as highContrastLight,F as highContrastLightMergeStyles};
