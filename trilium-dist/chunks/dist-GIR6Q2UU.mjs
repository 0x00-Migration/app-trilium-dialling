import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{a as x,b as $}from"./chunk-3ZJ47CJ2.mjs";import"./chunk-BTCNBGMY.mjs";import"./chunk-JKUTL7D2.mjs";import{b as S}from"./chunk-T5P4TFY7.mjs";function z(i){let b=document.createElement("style");b.id="cm-merge-revert-styles",b.textContent=`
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
  `;let k=document.getElementById("cm-merge-revert-styles");k&&k.remove(),document.head.appendChild(b)}var e,o,f,B,r,s,h,p,w,t,m,a,c,l,n,C,d,u,g,W,F,v,H,D,y,E,O,L=S(()=>{$();e="#50656d",o="#4d6269",f="#073642",B="#002b36",r="#dfd9c8",s="#93a1a1",h="#cceeff7a",p="#fdf6e3",w="#eee8d5",t="#c40e18",m="#af3a03",a="#7c5d05",c="#5a6804",l="#0c6e68",n="#0a66a1",C="#565aaa",d="#ba166e",u="#c50f0a",g="#f0e9d7",W="#ffd07a",F="#e1dbca90",v="#93a1a140",H="#85990020",D="#dc322f20",y=x({name:"Solarized Light",dark:!1,ui:{background:p,foreground:e,border:"none",cursor:o,cursorWidth:"2px",cursorShadow:"none",fatCursor:{background:`${o}99`,border:"none"},selection:"#fed996",selectionInactive:"#fed996",selectionForeground:null,selectionOutline:"none",activeLine:h,activeLineBorder:{left:"none",right:"none"},ghostText:o,ghostTextOpacity:"0.5",specialChar:t,focusRing:`0 0 0 2px ${p}, 0 0 0 4px ${n}`,outlineWidth:"1px",searchMatch:{background:`${s}80`,outline:n,foreground:o,shadow:"none",selectedBackground:n,selectedForeground:w,selectedOutline:`1px solid ${n}`,selectedShadow:"none"},selectionMatch:{background:F,outline:`${s}50`},matchingBracket:{background:v,outline:n,shadow:"none"},nonMatchingBracket:{background:`${t}40`,outline:u},panel:{background:r,foreground:e,border:r,borderWidth:"1px",outline:"none",shadow:"none",buttonBackground:g,buttonForeground:e,buttonBorder:"none",buttonHoverBackground:h,buttonHoverForeground:e,buttonHoverBorder:"none",buttonHoverShadow:"none",inputBackground:p,inputBorder:`1px solid ${r}`},gutter:{background:r,foreground:o,border:r,activeBackground:h,activeForeground:e,activeFontWeight:"500",activeBorder:"none",foldHover:e},foldPlaceholder:{background:g,foreground:B,border:`${s}70`,borderStyle:"dotted"},tooltip:{background:g,foreground:e,border:o,shadow:"0 2px 8px rgba(0, 0, 0, 0.15)",listBackground:g,listBorder:"none",hoverBackground:"transparent",selectedBackground:W,selectedForeground:o,selectedBorder:"none",icon:o,detail:o},diff:{insertedBackground:H,insertedForeground:c,insertedBorder:`1px solid ${c}40`,deletedBackground:D,deletedForeground:t,deletedBorder:`1px solid ${t}40`},diagnostic:{error:t,warning:a,info:n,hint:n,errorBackground:"transparent",warningBackground:"transparent",infoBackground:"transparent",borderWidth:"3px",underlineWidth:"2px"},scrollbar:{track:r,trackBorder:"none",thumb:r,thumbBorder:`3px solid ${r}`,thumbHover:s,thumbHoverShadow:"none"},merge:{backgroundColor:r,borderColor:f,buttonColor:l,buttonHoverColor:v}},syntax:{keyword:{color:c,fontWeight:"bold"},definitionKeyword:{color:c},modifier:{color:d,fontStyle:"italic"},separator:{color:l},operator:{color:C},punctuation:{color:o},bracket:{color:d},angleBracket:{color:o},squareBracket:{color:t},name:{color:l},variable:{color:e},localVariable:{color:l},variableDefinition:{color:l},function:{color:n},self:{color:d},label:{color:d},property:{color:l,fontStyle:"normal"},type:{color:m},typeDefinition:{color:m,fontWeight:"bold"},className:{color:m,fontStyle:"italic"},namespace:{color:d,fontStyle:"italic"},tag:{color:n},attribute:{color:e},content:{color:e},string:{color:a},regexp:{color:u},constantName:{color:a},standardName:{color:a},number:{color:d},constant:{color:d},comment:{fontStyle:"italic",color:o},meta:{color:t},processingInstruction:{color:c},annotation:{color:u,fontStyle:"italic"},heading:{fontWeight:"bold",color:a},headingLevel:{color:f},heading1:{color:B},list:{color:a},quote:{color:c},monospace:{color:e},contentSeparator:{color:a},link:{color:l,fontWeight:"500",textDecoration:"underline",textUnderlinePosition:"under"},url:{color:a,textDecoration:"underline",textUnderlineOffset:"2px"},emphasis:{fontStyle:"italic",color:c},strong:{fontWeight:"bold",color:f},strikethrough:{color:u,textDecoration:"line-through"},invalid:{color:o,textDecoration:"underline wavy",borderBottom:`1px dotted ${t}`},inserted:{color:c},deleted:{color:t},changed:{color:d}}}),E=y.extension,O=y.mergeStyles});L();export{z as applyMergeRevertStyles,E as solarizedLight,O as solarizedLightMergeStyles};
