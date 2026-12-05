import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{a as m,b as v}from"./chunk-3ZJ47CJ2.mjs";import"./chunk-BTCNBGMY.mjs";import"./chunk-JKUTL7D2.mjs";import{b as x}from"./chunk-T5P4TFY7.mjs";function L(i){let g=document.createElement("style");g.id="cm-merge-revert-styles",g.textContent=`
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
  `;let p=document.getElementById("cm-merge-revert-styles");p&&p.remove(),document.head.appendChild(g)}var o,B,y,b,u,c,s,f,n,S,e,a,t,d,l,h,r,w,$,C,W,F,k,M,E,H=x(()=>{v();o="#3c3836",B="#504945",y="#665c54",b="#6b5e54",u="#6a5c4e",c="#fbf1c7",s="#ebdbb2",f="#d5c4a1",n="#bdae93",S="#a89984",e="#9d0006",a="#65600d",t="#845408",d="#076678",l="#8f3f71",h="#306947",r="#a63b0f",w="#ffc42e25",$="#ffc42e40",C="#d5c4a180",W="#d8e5bc80",F="#f7cfcf80",k=m({name:"Gruvbox Light",dark:!1,ui:{background:c,foreground:o,border:"none",cursor:r,cursorWidth:"2px",cursorShadow:"none",fatCursor:{background:`${r}99`,border:"none"},selection:"#e7d7ae",selectionInactive:"#e7d7ae",selectionForeground:o,selectionOutline:"none",activeLine:w,activeLineBorder:{left:"none",right:"none"},ghostText:u,ghostTextOpacity:"0.5",specialChar:e,focusRing:`0 0 0 2px ${c}, 0 0 0 4px ${r}`,outlineWidth:"1px",searchMatch:{background:"#ffc42e80",outline:r,foreground:o,shadow:"none",selectedBackground:r,selectedForeground:c,selectedOutline:`1px solid ${r}`,selectedShadow:"none"},selectionMatch:{background:$,outline:n},matchingBracket:{background:C,outline:r,shadow:"none"},nonMatchingBracket:{background:"#fb492740",outline:e},panel:{background:s,foreground:B,border:n,borderWidth:"1px",outline:"none",shadow:"none",buttonBackground:c,buttonForeground:o,buttonBorder:"none",buttonHoverBackground:f,buttonHoverForeground:o,buttonHoverBorder:"none",buttonHoverShadow:"none",inputBackground:c,inputBorder:`1px solid ${n}`},gutter:{background:s,foreground:b,border:n,activeBackground:f,activeForeground:o,activeFontWeight:"500",activeBorder:"none",foldHover:o},foldPlaceholder:{background:"transparent",foreground:y,border:n,borderStyle:"dotted"},tooltip:{background:s,foreground:o,border:n,shadow:"0 1px 5px rgba(0, 0, 0, 0.1)",listBackground:s,listBorder:"none",hoverBackground:`${r}15`,selectedBackground:`${r}30`,selectedForeground:o,selectedBorder:"none",icon:b,detail:b},diff:{insertedBackground:W,insertedForeground:a,insertedBorder:`1px solid ${a}40`,deletedBackground:F,deletedForeground:e,deletedBorder:`1px solid ${e}40`},diagnostic:{error:e,warning:t,info:d,hint:d,errorBackground:"transparent",warningBackground:"transparent",infoBackground:"transparent",borderWidth:"3px",underlineWidth:"2px"},scrollbar:{track:c,trackBorder:"none",thumb:n,thumbBorder:`3px solid ${c}`,thumbHover:S,thumbHoverShadow:"none"},merge:{backgroundColor:s,borderColor:n,buttonColor:o,buttonHoverColor:f}},syntax:{keyword:{color:e,fontWeight:"bold"},definitionKeyword:{color:e},modifier:{color:l,fontStyle:"italic"},functionDefinition:{color:d},operator:{color:o},punctuation:{color:u},name:{color:d},function:{color:t},self:{color:l},label:{color:t},property:{color:h,fontStyle:"normal"},type:{color:h},typeDefinition:{color:h,fontWeight:"bold"},className:{color:t,fontStyle:"italic"},namespace:{color:d,fontStyle:"italic"},tag:{color:e},attribute:{color:t},content:{color:o},string:{color:a},number:{color:l},constant:{color:r},comment:{fontStyle:"italic",color:u},meta:{color:u},processingInstruction:{color:a},null:{color:l},annotation:{color:e,fontStyle:"italic"},heading:{fontWeight:"bold",color:t},headingLevel:{color:t},list:{color:t},quote:{color:u},monospace:{color:o},contentSeparator:{color:d},link:{color:l,fontWeight:"500",textDecoration:"underline",textUnderlinePosition:"under"},url:{color:d,textDecoration:"underline",textUnderlineOffset:"2px"},emphasis:{fontStyle:"italic",color:a},strong:{fontWeight:"bold",color:t},strikethrough:{color:e,textDecoration:"line-through"},invalid:{color:o,textDecoration:"underline wavy",borderBottom:`1px wavy ${e}`},inserted:{color:a},deleted:{color:e},changed:{color:l}}}),M=k.extension,E=k.mergeStyles});H();export{L as applyMergeRevertStyles,M as gruvboxLight,E as gruvboxLightMergeStyles};
