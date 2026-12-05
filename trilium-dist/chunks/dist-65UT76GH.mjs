import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{a as p,b as v}from"./chunk-3ZJ47CJ2.mjs";import"./chunk-BTCNBGMY.mjs";import"./chunk-JKUTL7D2.mjs";import{b as x}from"./chunk-T5P4TFY7.mjs";function F(i){let b=document.createElement("style");b.id="cm-merge-revert-styles",b.textContent=`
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
  `;let f=document.getElementById("cm-merge-revert-styles");f&&f.remove(),document.head.appendChild(b)}var s,t,g,c,B,n,m,o,e,a,r,d,l,h,u,y,S,w,C,$,k,H,M,W=x(()=>{v();s="#282828",t="#3c3836",g="#504945",c="#665c54",B="#7c6f64",n="#b6a797",m="#fbf1c7",o="#ebdbb2",e="#fb8a77",a="#b8bb26",r="#fabd2f",d="#8eb1a3",l="#e193a8",h="#8ec07c",u="#fa8d44",y="#3c383660",S="#665c5480",w="#504945cc",C="#32361a80",$="#3c1f1e80",k=p({name:"Gruvbox Dark",dark:!0,ui:{background:s,foreground:o,border:"none",cursor:u,cursorWidth:"2px",cursorShadow:"none",fatCursor:{background:`${u}99`,border:"none"},selection:"#443d39",selectionInactive:"#443d39",selectionForeground:null,selectionOutline:"none",activeLine:y,activeLineBorder:{left:"none",right:"none"},ghostText:n,ghostTextOpacity:"0.5",specialChar:e,focusRing:`0 0 0 2px ${s}, 0 0 0 4px ${u}`,outlineWidth:"1px",searchMatch:{background:"#b57614cc",outline:r,foreground:m,shadow:"none",selectedBackground:u,selectedForeground:s,selectedOutline:`1px solid ${r}`,selectedShadow:"none"},selectionMatch:{background:S,outline:c},matchingBracket:{background:w,outline:r,shadow:"none"},nonMatchingBracket:{background:"#cc241d55",outline:e},panel:{background:t,foreground:o,border:c,borderWidth:"1px",outline:"none",shadow:"none",buttonBackground:t,buttonForeground:o,buttonBorder:"none",buttonHoverBackground:g,buttonHoverForeground:o,buttonHoverBorder:"none",buttonHoverShadow:"none",inputBackground:s,inputBorder:`1px solid ${c}`},gutter:{background:t,foreground:n,border:g,activeBackground:t,activeForeground:o,activeFontWeight:"500",activeBorder:"none",foldHover:o},foldPlaceholder:{background:t,foreground:n,border:c,borderStyle:"dotted"},tooltip:{background:t,foreground:o,border:c,shadow:"0 2px 8px rgba(0, 0, 0, 0.3)",listBackground:t,listBorder:"none",hoverBackground:"transparent",selectedBackground:g,selectedForeground:m,selectedBorder:"none",icon:n,detail:n},diff:{insertedBackground:C,insertedForeground:a,insertedBorder:`1px solid ${a}40`,deletedBackground:$,deletedForeground:e,deletedBorder:`1px solid ${e}40`},diagnostic:{error:e,warning:r,info:d,hint:d,errorBackground:"transparent",warningBackground:"transparent",infoBackground:"transparent",borderWidth:"3px",underlineWidth:"2px"},scrollbar:{track:t,trackBorder:"none",thumb:c,thumbBorder:`3px solid ${t}`,thumbHover:B,thumbHoverShadow:"none"},merge:{backgroundColor:t,borderColor:c,buttonColor:o,buttonHoverColor:g}},syntax:{keyword:{color:e,fontWeight:"bold"},definitionKeyword:{color:e},modifier:{color:l,fontStyle:"italic"},functionDefinition:{color:d},operator:{color:o},punctuation:{color:n},name:{color:d},function:{color:r},self:{color:l},label:{color:r},property:{color:h,fontStyle:"normal"},type:{color:h},typeDefinition:{color:h,fontWeight:"bold"},className:{color:r,fontStyle:"italic"},namespace:{color:d,fontStyle:"italic"},tag:{color:e},attribute:{color:r},content:{color:o},string:{color:a},number:{color:l},constant:{color:u},comment:{fontStyle:"italic",color:n},meta:{color:n},processingInstruction:{color:a},null:{color:l},annotation:{color:e,fontStyle:"italic"},heading:{fontWeight:"bold",color:r},headingLevel:{color:r},list:{color:r},quote:{color:n},monospace:{color:o},contentSeparator:{color:d},link:{color:l,fontWeight:"500",textDecoration:"underline",textUnderlinePosition:"under"},url:{color:d,textDecoration:"underline",textUnderlineOffset:"2px"},emphasis:{fontStyle:"italic",color:a},strong:{fontWeight:"bold",color:r},strikethrough:{color:e,textDecoration:"line-through"},invalid:{color:o,textDecoration:"underline wavy",borderBottom:`1px wavy ${e}`},inserted:{color:a},deleted:{color:e},changed:{color:l}}}),H=k.extension,M=k.mergeStyles});W();export{F as applyMergeRevertStyles,H as gruvboxDark,M as gruvboxDarkMergeStyles};
