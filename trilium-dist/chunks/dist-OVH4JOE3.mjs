import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{a as f,b as S}from"./chunk-3ZJ47CJ2.mjs";import"./chunk-BTCNBGMY.mjs";import"./chunk-JKUTL7D2.mjs";import{b as w}from"./chunk-T5P4TFY7.mjs";function I(d){let i=document.createElement("style");i.id="cm-merge-revert-styles",i.textContent=`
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
  `;let b=document.getElementById("cm-merge-revert-styles");b&&b.remove(),document.head.appendChild(i)}var g,o,p,C,h,$,u,m,r,k,a,t,n,W,e,s,F,O,l,c,B,x,H,D,M,v,y,L,A,E=w(()=>{S();g="#000c18",o="#a3c9e9",p="#032d4a",C="#b4a2f7",h="#e6d4a3",$="#0066ff20",u="#ffffff",m="#47c1ff",r="#5caeff",k="#7599c2",a="#4ce660",t="#c3a2f7",n="#ff9eea",W="#ffd47b",e="#8eb8ff",s="#59d6ff",F="#ff50c8",O="#66ecd4",l="#ff5370",c="#0a1422",B="#0055ff15",x="#05101d",H="#0a5999b0",D="#0e4e1d50",M="#78112240",v="#ff6b7d",y=f({name:"Abyss",dark:!0,ui:{background:g,foreground:o,border:"none",cursor:h,cursorWidth:"2px",cursorShadow:"none",fatCursor:{background:`${h}99`,border:"none"},selection:p,selectionInactive:p,selectionForeground:null,selectionOutline:"none",activeLine:B,activeLineBorder:{left:"none",right:"none"},ghostText:u,ghostTextOpacity:"0.5",specialChar:l,focusRing:`0 0 0 2px ${$}, 0 0 0 4px ${r}`,outlineWidth:"1px",searchMatch:{background:"#155ab380",outline:r,foreground:u,shadow:"none",selectedBackground:"#2a6ac080",selectedForeground:u,selectedOutline:`1px solid ${r}`,selectedShadow:"none"},selectionMatch:{background:"#155ab340",outline:r},matchingBracket:{background:H,outline:s,shadow:"none"},nonMatchingBracket:{background:"#780e1e80",outline:l},panel:{background:c,foreground:o,border:"#0a3555",borderWidth:"2px",outline:"none",shadow:"none",buttonBackground:c,buttonForeground:o,buttonBorder:"none",buttonHoverBackground:"#0a3555",buttonHoverForeground:o,buttonHoverBorder:"none",buttonHoverShadow:"none",inputBackground:g,inputBorder:"1px solid #0a3555"},gutter:{background:c,foreground:"#62829b",activeBackground:B,activeForeground:o,activeFontWeight:"500",activeBorder:"none",foldHover:o,border:"#0a3555"},foldPlaceholder:{background:"transparent",foreground:"#62829b",border:s,borderStyle:"dotted"},tooltip:{background:x,foreground:o,border:"#084671",shadow:"0 2px 8px rgba(0, 0, 0, 0.5)",selectedBackground:"#084671",selectedForeground:"#e0edff",selectedBorder:"none",icon:"#62829b",detail:"#62829b",listBackground:x,listBorder:"none",hoverBackground:"transparent"},diff:{insertedBackground:D,insertedForeground:a,insertedBorder:`1px solid ${a}40`,deletedBackground:M,deletedForeground:v,deletedBorder:`1px solid ${v}40`},diagnostic:{error:l,warning:a,info:t,hint:t,errorBackground:"transparent",warningBackground:"transparent",infoBackground:"transparent",borderWidth:"3px",underlineWidth:"2px"},scrollbar:{track:c,trackBorder:"none",thumb:"#62829b",thumbBorder:`3px solid ${c}`,thumbHover:"#4cc9ff",thumbHoverShadow:"none"},merge:{backgroundColor:c,borderColor:"#084671",buttonColor:o,buttonHoverColor:"#0a3555"}},syntax:{keyword:{color:m,fontWeight:"bold"},definitionKeyword:{color:m},operatorKeyword:{color:"#78b6ff"},modifier:{color:n,fontStyle:"italic"},arithmeticOperator:{color:e},logicOperator:{color:e},compareOperator:{color:e},bitwiseOperator:{color:e},updateOperator:{color:e},derefOperator:{color:e},operator:{color:"#78b6ff"},punctuation:{color:"#8da0bf"},bracket:{color:"#8da0bf"},paren:{color:o},squareBracket:{color:o},angleBracket:{color:o},name:{color:r},variable:{color:"#7ab2ff"},localVariable:{color:t},variableDefinition:{color:t},nameDefinition:{color:r},function:{color:t},self:{color:n},label:{color:t},property:{color:e,fontStyle:"normal"},type:{color:C},typeDefinition:{color:t,fontWeight:"bold"},className:{color:W,fontStyle:"italic"},namespace:{color:n,fontStyle:"italic"},tag:{color:s},attribute:{color:"#ffd580"},content:{color:o},string:{color:a},number:{color:n},constant:{color:n},comment:{fontStyle:"italic",color:k},meta:{color:k},processingInstruction:{color:a},atom:{color:"#ff9e64"},specialVariable:{color:"#ff9e64"},annotation:{color:n,fontStyle:"italic"},heading:{fontWeight:"bold",color:e},headingLevel:{color:e},list:{color:e},monospace:{color:e},contentSeparator:{color:e},link:{color:F,fontWeight:"500"},url:{color:O,textDecoration:"underline",textUnderlineOffset:"2px"},emphasis:{fontStyle:"italic"},strong:{fontWeight:"bold"},strikethrough:{color:l,textDecoration:"line-through"},invalid:{color:l,textDecoration:"underline wavy"},inserted:{color:a},deleted:{color:r},changed:{color:n}}}),L=y.extension,A=y.mergeStyles});E();export{L as abyss,A as abyssMergeStyles,I as applyMergeRevertStyles};
