import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{a as k,b as F}from"./chunk-3ZJ47CJ2.mjs";import"./chunk-BTCNBGMY.mjs";import"./chunk-JKUTL7D2.mjs";import{b as y}from"./chunk-T5P4TFY7.mjs";function H(l){let p=document.createElement("style");p.id="cm-merge-revert-styles",p.textContent=`
    .cm-merge-revert {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-start;
      padding: 4px;
      background-color: ${l.backgroundColor};
      border-left: 1px solid ${l.borderColor};
      border-right: 1px solid ${l.borderColor};
      width: 32px;
    }
    
    .cm-merge-revert button {
      width: 100%;
      height: auto;
      background-color: transparent;
      border: none;
      color: ${l.buttonColor};
      cursor: pointer;
      margin: 0 auto;
      font-size: 20px;
    }
    
    .cm-merge-revert button:hover {
      background-color: ${l.buttonHoverColor};
    }
  `;let m=document.getElementById("cm-merge-revert-styles");m&&m.remove(),document.head.appendChild(p)}var c,d,u,o,B,r,s,t,i,g,f,b,n,e,h,x,a,C,S,w,$,D,v,M,O,W=y(()=>{F();c="#0F111A",d="#151825",u="rgba(113, 124, 180, 0.2)",o="#868ca0",B="#FFCC00",r="#9599a8",s="#EEFFFF",t="#C792EA",i="#89DDFF",g="#FFCB6B",f="#C3E88D",b="#F78C6C",n="#82AAFF",e="#FF5370",h="#DECB6B",x="#f07178",a="#80CBC4",C="rgba(0, 0, 0, 0.5)",S="rgba(128, 203, 196, 0.2)",w="#39496650",$="#13343a80",D="#3b1c2480",v=k({name:"Material Ocean",dark:!0,ui:{background:c,foreground:r,border:"none",cursor:B,cursorWidth:"2px",cursorShadow:"none",fatCursor:{background:`${B}75`,border:"none"},selection:"#717cb430",selectionInactive:"#717cb430",selectionForeground:null,selectionOutline:"none",activeLine:C,activeLineBorder:{left:"none",right:"none"},ghostText:o,ghostTextOpacity:"0.5",specialChar:e,focusRing:`0 0 0 2px ${c}, 0 0 0 4px ${i}`,outlineWidth:"1px",searchMatch:{background:"#394966cc",outline:i,foreground:s,shadow:"none",selectedBackground:i,selectedForeground:c,selectedOutline:`1px solid ${i}`,selectedShadow:"none"},selectionMatch:{background:S,outline:u},matchingBracket:{background:w,outline:n,shadow:"none"},nonMatchingBracket:{background:"#ff537055",outline:e},panel:{background:c,foreground:r,border:o,borderWidth:"1px",outline:"none",shadow:"none",buttonBackground:d,buttonForeground:r,buttonBorder:"none",buttonHoverBackground:u,buttonHoverForeground:r,buttonHoverBorder:"none",buttonHoverShadow:"none",inputBackground:c,inputBorder:`1px solid ${o}`},gutter:{background:c,foreground:o,border:o,activeBackground:"#151823",activeForeground:r,activeFontWeight:"500",activeBorder:"none",foldHover:r},foldPlaceholder:{background:d,foreground:o,border:`${o}70`,borderStyle:"dotted"},tooltip:{background:d,foreground:r,border:o,shadow:"0 2px 8px rgba(0, 0, 0, 0.3)",listBackground:d,listBorder:"none",hoverBackground:"transparent",selectedBackground:u,selectedForeground:s,selectedBorder:"none",icon:o,detail:o},diff:{insertedBackground:$,insertedForeground:a,insertedBorder:`1px solid ${a}40`,deletedBackground:D,deletedForeground:e,deletedBorder:`1px solid ${e}40`},diagnostic:{error:e,warning:g,info:n,hint:n,errorBackground:"transparent",warningBackground:"transparent",infoBackground:"transparent",borderWidth:"3px",underlineWidth:"2px"},scrollbar:{track:c,trackBorder:"none",thumb:o,thumbBorder:`3px solid ${c}`,thumbHover:r,thumbHoverShadow:"none"},merge:{backgroundColor:d,borderColor:o,buttonColor:s,buttonHoverColor:u}},syntax:{keyword:{color:t,fontWeight:"bold"},definitionKeyword:{color:t},modifier:{color:g,fontStyle:"italic"},operator:{color:i},punctuation:{color:o},name:{color:x},localVariable:{color:n},variableDefinition:{color:n},nameDefinition:{color:x},function:{color:n},self:{color:b},label:{color:n,fontStyle:"italic"},property:{color:t,fontStyle:"normal"},type:{color:h},typeDefinition:{color:h,fontWeight:"bold"},className:{color:h,fontStyle:"italic"},namespace:{color:t,fontStyle:"italic"},tag:{color:e},attribute:{color:t},content:{color:r},string:{color:f},regexp:{color:b},constantName:{color:g},standardName:{color:g},null:{color:e},number:{color:e},constant:{color:b},comment:{fontStyle:"italic",color:o},meta:{color:o},processingInstruction:{color:a},annotation:{color:e,fontStyle:"italic"},heading:{fontWeight:"bold",color:a},headingLevel:{color:f},heading4:{color:e},heading2:{color:b},heading3:{color:n},heading5:{color:h},heading6:{color:t},list:{color:a},quote:{color:o},monospace:{color:r},contentSeparator:{color:t},link:{color:t,fontWeight:"500",textDecoration:"underline",textUnderlinePosition:"under"},url:{color:n,textDecoration:"underline",textUnderlineOffset:"2px"},emphasis:{fontStyle:"italic",color:f},strong:{fontWeight:"bold",color:t},strikethrough:{color:e,textDecoration:"line-through"},invalid:{color:s,textDecoration:"underline wavy",borderBottom:`1px wavy ${e}`},inserted:{color:a},deleted:{color:e},changed:{color:e}}}),M=v.extension,O=v.mergeStyles});W();export{H as applyMergeRevertStyles,M as materialOcean,O as materialOceanMergeStyles};
