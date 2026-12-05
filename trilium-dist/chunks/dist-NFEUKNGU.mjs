import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{a as p,b as B}from"./chunk-3ZJ47CJ2.mjs";import"./chunk-BTCNBGMY.mjs";import"./chunk-JKUTL7D2.mjs";import{b as x}from"./chunk-T5P4TFY7.mjs";function W(i){let b=document.createElement("style");b.id="cm-merge-revert-styles",b.textContent=`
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
  `;let h=document.getElementById("cm-merge-revert-styles");h&&h.remove(),document.head.appendChild(b)}var g,o,e,k,n,c,t,f,l,r,d,u,v,s,a,y,S,$,w,m,E,H,C=x(()=>{B();g="#272822",o="#f8f8f2",e="#b3af99",k="#f8f8f0",n="#ff809d",c="#FD971F",t="#66D9EF",f="#E6DB74",l="#b897fc",r="#A6E22E",d="#fd867e",u="#414339",v="#3e3d3257",s="#34352f",a="#49483E",y="#75715e70",S="#75715E55",$="#3d4d3880",w="#4d393980",m=p({name:"Monokai",dark:!0,ui:{background:g,foreground:o,border:"none",cursor:k,cursorWidth:"2px",cursorShadow:"none",fatCursor:{background:`${k}99`,border:"none"},selection:"#3f3e35",selectionInactive:"#3f3e35",selectionForeground:null,selectionOutline:"none",activeLine:v,activeLineBorder:{left:"none",right:"none"},ghostText:e,ghostTextOpacity:"0.5",specialChar:d,focusRing:`0 0 0 2px ${g}, 0 0 0 4px ${t}`,outlineWidth:"1px",searchMatch:{background:`${a}99`,outline:f,foreground:o,shadow:"none",selectedBackground:n,selectedForeground:g,selectedOutline:`1px solid ${f}`,selectedShadow:"none"},selectionMatch:{background:y,outline:`${e}50`},matchingBracket:{background:S,outline:t,shadow:"none"},nonMatchingBracket:{background:"#f9267240",outline:d},panel:{background:u,foreground:o,border:`${e}80`,borderWidth:"1px",outline:"none",shadow:"none",buttonBackground:s,buttonForeground:o,buttonBorder:"none",buttonHoverBackground:a,buttonHoverForeground:o,buttonHoverBorder:"none",buttonHoverShadow:"none",inputBackground:g,inputBorder:`1px solid ${e}80`},gutter:{background:u,foreground:e,border:"#3e3d32",activeBackground:"#35352c",activeForeground:o,activeFontWeight:"500",activeBorder:"none",foldHover:o},foldPlaceholder:{background:s,foreground:e,border:`${e}70`,borderStyle:"dotted"},tooltip:{background:s,foreground:o,border:a,shadow:"0 2px 8px rgba(0, 0, 0, 0.4)",listBackground:s,listBorder:"none",hoverBackground:"transparent",selectedBackground:a,selectedForeground:o,selectedBorder:"none",icon:e,detail:e},diff:{insertedBackground:$,insertedForeground:r,insertedBorder:`1px solid ${r}40`,deletedBackground:w,deletedForeground:n,deletedBorder:`1px solid ${n}40`},diagnostic:{error:d,warning:c,info:t,hint:t,errorBackground:"transparent",warningBackground:"transparent",infoBackground:"transparent",borderWidth:"3px",underlineWidth:"2px"},scrollbar:{track:u,trackBorder:"none",thumb:a,thumbBorder:`3px solid ${u}`,thumbHover:"#5a594d",thumbHoverShadow:"none"},merge:{backgroundColor:u,borderColor:e,buttonColor:o,buttonHoverColor:a}},syntax:{keyword:{color:n,fontWeight:"bold"},definitionKeyword:{color:n},modifier:{color:l,fontStyle:"italic"},operator:{color:n},punctuation:{color:o},name:{color:c},function:{color:t},self:{color:l},label:{color:t},property:{color:r,fontStyle:"normal"},type:{color:t,fontStyle:"italic"},typeDefinition:{color:t,fontWeight:"bold"},className:{color:r,fontStyle:"italic"},namespace:{color:c,fontStyle:"italic"},tag:{color:n},attribute:{color:r},content:{color:o},string:{color:f},number:{color:l},constant:{color:l},comment:{fontStyle:"italic",color:e},meta:{color:e},processingInstruction:{color:r},annotation:{color:d,fontStyle:"italic"},heading:{fontWeight:"bold",color:r},headingLevel:{color:r},list:{color:r},quote:{color:e},monospace:{color:o},contentSeparator:{color:c},link:{color:l,fontWeight:"500",textDecoration:"underline",textUnderlinePosition:"under"},url:{color:t,textDecoration:"underline",textUnderlineOffset:"2px"},emphasis:{fontStyle:"italic",color:c},strong:{fontWeight:"bold",color:c},strikethrough:{color:d,textDecoration:"line-through"},invalid:{color:o,textDecoration:"underline wavy",borderBottom:`1px wavy ${d}`},inserted:{color:r},deleted:{color:d},changed:{color:l}}}),E=m.extension,H=m.mergeStyles});C();export{W as applyMergeRevertStyles,E as monokai,H as monokaiMergeStyles};
