import vt from"./SimpleLineIcons-dabcdd07.js";import gt from"./GlyphIcons-fb95b955.js";import ht from"./FontAwesomeIcons-88ac90b4.js";import mt from"./Tabs-4c2d7d9c.js";import"./RadioGroup-c39c75fb.js";import"./FormTheme-11875c6e.js";import{r as xt,a as yt,d as Ct,e as o,g as v,f as P,h as k,i as St,u as wt,j as Te}from"./light-75a6df3b.js";import{t as Pt,u as _t,a as Rt,b as ye,c as U}from"./use-css-vars-class-c9f799a3.js";import{dH as Tt,ay as zt,e as V,r as R,v as c,ak as ze,i as q,bt as Lt,O as J,an as te,a7 as ae,ao as $t,am as I,al as Bt,aI as At,aJ as kt,dN as Wt,aX as It,o as j,j as E,l as Y,w as K,m as W,k as $,Q as re,n as ne,t as oe,D as jt}from"./index-68beeb37.js";import{N as Et}from"./Icon-74ad7fef.js";import{A as Ft}from"./Add-3a957896.js";import{r as Mt}from"./render-ee62307b.js";import{N as Ht}from"./Close-a0a5b730.js";import{o as Ot}from"./omit-b0e7e098.js";import{u as Ce}from"./use-compitable-e87779eb.js";import{f as ie}from"./flatten-e20c14f6.js";import{c as Vt,a as Se,o as Dt}from"./cssr-3e6d6fe1.js";import{c as B}from"./create-key-bf4384d6.js";import{V as we}from"./VResizeObserver-6624e859.js";var Nt="Expected a function";function se(e,r,n){var b=!0,l=!0;if(typeof e!="function")throw new TypeError(Nt);return Tt(n)&&(b="leading"in n?!!n.leading:b,l="trailing"in n?!!n.trailing:l),zt(e,r,{leading:b,maxWait:r,trailing:l})}const Gt=Se(".v-x-scroll",{overflow:"auto",scrollbarWidth:"none"},[Se("&::-webkit-scrollbar",{width:0,height:0})]),Xt=V({name:"XScroll",props:{disabled:Boolean,onScroll:Function},setup(){const e=R(null);function r(l){!(l.currentTarget.offsetWidth<l.currentTarget.scrollWidth)||l.deltaY===0||(l.currentTarget.scrollLeft+=l.deltaY+l.deltaX,l.preventDefault())}const n=xt();return Gt.mount({id:"vueuc/x-scroll",head:!0,anchorMetaName:Vt,ssr:n}),Object.assign({selfRef:e,handleWheel:r},{scrollTo(...l){var d;(d=e.value)===null||d===void 0||d.scrollTo(...l)}})},render(){return c("div",{ref:"selfRef",onScroll:this.onScroll,onWheel:this.disabled?void 0:this.handleWheel,class:"v-x-scroll"},this.$slots)}}),Ut={tabFontSizeSmall:"14px",tabFontSizeMedium:"14px",tabFontSizeLarge:"16px",tabGapSmallLine:"36px",tabGapMediumLine:"36px",tabGapLargeLine:"36px",tabPaddingSmallLine:"6px 0",tabPaddingMediumLine:"10px 0",tabPaddingLargeLine:"14px 0",tabPaddingVerticalSmallLine:"0 6px",tabPaddingVerticalMediumLine:"0 10px",tabPaddingVerticalLargeLine:"0 14px",tabGapSmallBar:"36px",tabGapMediumBar:"36px",tabGapLargeBar:"36px",tabPaddingSmallBar:"4px 0",tabPaddingMediumBar:"6px 0",tabPaddingLargeBar:"10px 0",tabPaddingVerticalSmallBar:"0 4px",tabPaddingVerticalMediumBar:"0 6px ",tabPaddingVerticalLargeBar:"0 10px ",tabGapSmallCard:"4px",tabGapMediumCard:"4px",tabGapLargeCard:"4px",tabPaddingSmallCard:"6px 10px",tabPaddingMediumCard:"8px 12px",tabPaddingLargeCard:"8px 16px",tabPaddingSmallSegment:"4px 0",tabPaddingMediumSegment:"6px 0",tabPaddingLargeSegment:"8px 0",tabPaddingVerticalLargeSegment:"0 8px",tabPaddingVerticalSmallCard:"10px 6px",tabPaddingVerticalMediumCard:"12px 8px",tabPaddingVerticalLargeCard:"16px 8px",tabPaddingVerticalSmallSegment:"0 4px",tabPaddingVerticalMediumSegment:"0 6px",tabGapSmallSegment:"0",tabGapMediumSegment:"0",tabGapLargeSegment:"0",panePaddingSmall:"8px 0 0 0",panePaddingMedium:"12px 0 0 0",panePaddingLarge:"16px 0 0 0",closeSize:"18px",closeIconSize:"14px"},Yt=e=>{const{textColor2:r,primaryColor:n,textColorDisabled:b,closeIconColor:l,closeIconColorHover:d,closeIconColorPressed:f,closeColorHover:S,closeColorPressed:y,tabColor:C,baseColor:w,dividerColor:h,fontWeight:u,textColor1:g,borderRadius:m,fontSize:z,fontWeightStrong:_}=e;return Object.assign(Object.assign({},Ut),{colorSegment:C,tabFontSizeCard:z,tabTextColorLine:g,tabTextColorActiveLine:n,tabTextColorHoverLine:n,tabTextColorDisabledLine:b,tabTextColorSegment:g,tabTextColorActiveSegment:r,tabTextColorHoverSegment:r,tabTextColorDisabledSegment:b,tabTextColorBar:g,tabTextColorActiveBar:n,tabTextColorHoverBar:n,tabTextColorDisabledBar:b,tabTextColorCard:g,tabTextColorHoverCard:g,tabTextColorActiveCard:n,tabTextColorDisabledCard:b,barColor:n,closeIconColor:l,closeIconColorHover:d,closeIconColorPressed:f,closeColorHover:S,closeColorPressed:y,closeBorderRadius:m,tabColor:C,tabColorSegment:w,tabBorderColor:h,tabFontWeightActive:u,tabFontWeight:u,tabBorderRadius:m,paneTextColor:r,fontWeightStrong:_})},Kt={name:"Tabs",common:yt,self:Yt},qt=Kt,be=Ct("n-tabs"),Le={tab:[String,Number,Object,Function],name:{type:[String,Number],required:!0},disabled:Boolean,displayDirective:{type:String,default:"if"},closable:{type:Boolean,default:void 0},tabProps:Object,label:[String,Number,Object,Function]},le=V({__TAB_PANE__:!0,name:"TabPane",alias:["TabPanel"],props:Le,setup(e){const r=ze(be,null);return r||Pt("tab-pane","`n-tab-pane` must be placed inside `n-tabs`."),{style:r.paneStyleRef,class:r.paneClassRef,mergedClsPrefix:r.mergedClsPrefixRef}},render(){return c("div",{class:[`${this.mergedClsPrefix}-tab-pane`,this.class],style:this.style},this.$slots)}}),Jt=Object.assign({internalLeftPadded:Boolean,internalAddable:Boolean,internalCreatedByPane:Boolean},Ot(Le,["displayDirective"])),ce=V({__TAB__:!0,inheritAttrs:!1,name:"Tab",props:Jt,setup(e){const{mergedClsPrefixRef:r,valueRef:n,typeRef:b,closableRef:l,tabStyleRef:d,tabChangeIdRef:f,onBeforeLeaveRef:S,triggerRef:y,handleAdd:C,activateTab:w,handleClose:h}=ze(be);return{trigger:y,mergedClosable:q(()=>{if(e.internalAddable)return!1;const{closable:u}=e;return u===void 0?l.value:u}),style:d,clsPrefix:r,value:n,type:b,handleClose(u){u.stopPropagation(),!e.disabled&&h(e.name)},activateTab(){if(e.disabled)return;if(e.internalAddable){C();return}const{name:u}=e,g=++f.id;if(u!==n.value){const{value:m}=S;m?Promise.resolve(m(e.name,n.value)).then(z=>{z&&f.id===g&&w(u)}):w(u)}}}},render(){const{internalAddable:e,clsPrefix:r,name:n,disabled:b,label:l,tab:d,value:f,mergedClosable:S,style:y,trigger:C,$slots:{default:w}}=this,h=l!=null?l:d;return c("div",{class:`${r}-tabs-tab-wrapper`},this.internalLeftPadded?c("div",{class:`${r}-tabs-tab-pad`}):null,c("div",Object.assign({key:n,"data-name":n,"data-disabled":b?!0:void 0},Lt({class:[`${r}-tabs-tab`,f===n&&`${r}-tabs-tab--active`,b&&`${r}-tabs-tab--disabled`,S&&`${r}-tabs-tab--closable`,e&&`${r}-tabs-tab--addable`],onClick:C==="click"?this.activateTab:void 0,onMouseenter:C==="hover"?this.activateTab:void 0,style:e?void 0:y},this.internalCreatedByPane?this.tabProps||{}:this.$attrs)),c("span",{class:`${r}-tabs-tab__label`},e?c(J,null,c("div",{class:`${r}-tabs-tab__height-placeholder`}," "),c(Et,{clsPrefix:r},{default:()=>c(Ft,null)})):w?w():typeof h=="object"?h:Mt(h!=null?h:n)),S&&this.type==="card"?c(Ht,{clsPrefix:r,class:`${r}-tabs-tab__close`,onClick:this.handleClose,disabled:b}):null))}}),Qt=o("tabs",`
 box-sizing: border-box;
 width: 100%;
 display: flex;
 flex-direction: column;
 transition:
 background-color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
`,[v("segment-type",[o("tabs-rail",[P("&.transition-disabled","color: red;",[o("tabs-tab",`
 transition: none;
 `)])])]),v("left, right",`
 flex-direction: row;
 `,[o("tabs-bar",`
 width: 2px;
 right: 0;
 transition:
 top .2s var(--n-bezier),
 max-height .2s var(--n-bezier),
 background-color .3s var(--n-bezier);
 `),o("tabs-tab",`
 padding: var(--n-tab-padding-vertical); 
 `)]),v("right",`
 flex-direction: row-reverse;
 `,[o("tabs-bar",`
 left: 0;
 `)]),v("bottom",`
 flex-direction: column-reverse;
 justify-content: flex-end;
 `,[o("tabs-bar",`
 top: 0;
 `)]),o("tabs-rail",`
 padding: 3px;
 border-radius: var(--n-tab-border-radius);
 width: 100%;
 background-color: var(--n-color-segment);
 transition: background-color .3s var(--n-bezier);
 display: flex;
 align-items: center;
 `,[o("tabs-tab-wrapper",`
 flex-basis: 0;
 flex-grow: 1;
 display: flex;
 align-items: center;
 justify-content: center;
 `,[o("tabs-tab",`
 overflow: hidden;
 border-radius: var(--n-tab-border-radius);
 width: 100%;
 display: flex;
 align-items: center;
 justify-content: center;
 `,[v("active",`
 font-weight: var(--n-font-weight-strong);
 color: var(--n-tab-text-color-active);
 background-color: var(--n-tab-color-segment);
 box-shadow: 0 1px 3px 0 rgba(0, 0, 0, .08);
 `),P("&:hover",`
 color: var(--n-tab-text-color-hover);
 `)])])]),v("flex",[o("tabs-nav",{width:"100%"},[o("tabs-wrapper",{width:"100%"},[o("tabs-tab",{marginRight:0})])])]),o("tabs-nav",`
 box-sizing: border-box;
 line-height: 1.5;
 display: flex;
 transition: border-color .3s var(--n-bezier);
 `,[k("prefix, suffix",`
 display: flex;
 align-items: center;
 `),k("prefix","padding-right: 16px;"),k("suffix","padding-left: 16px;")]),o("tabs-nav-scroll-wrapper",`
 flex: 1;
 position: relative;
 overflow: hidden;
 `,[v("shadow-before",[P("&::before",`
 box-shadow: inset 10px 0 8px -8px rgba(0, 0, 0, .12);
 `)]),v("shadow-after",[P("&::after",`
 box-shadow: inset -10px 0 8px -8px rgba(0, 0, 0, .12);
 `)]),o("tabs-nav-y-scroll",`
 height: 100%;
 width: 100%;
 overflow-y: auto; 
 scrollbar-width: none;
 `,[P("&::-webkit-scrollbar",`
 width: 0;
 height: 0;
 `)]),P("&::before, &::after",`
 transition: box-shadow .3s var(--n-bezier);
 pointer-events: none;
 content: "";
 position: absolute;
 top: 0;
 bottom: 0;
 width: 20px;
 z-index: 1;
 `),P("&::before",`
 left: 0;
 `),P("&::after",`
 right: 0;
 `)]),o("tabs-nav-scroll-content",`
 display: flex;
 position: relative;
 min-width: 100%;
 width: fit-content;
 `),o("tabs-wrapper",`
 display: inline-flex;
 flex-wrap: nowrap;
 position: relative;
 `),o("tabs-tab-wrapper",`
 display: flex;
 flex-wrap: nowrap;
 flex-shrink: 0;
 flex-grow: 0;
 `),o("tabs-tab",`
 cursor: pointer;
 white-space: nowrap;
 flex-wrap: nowrap;
 display: inline-flex;
 align-items: center;
 color: var(--n-tab-text-color);
 font-size: var(--n-tab-font-size);
 background-clip: padding-box;
 padding: var(--n-tab-padding);
 transition:
 box-shadow .3s var(--n-bezier),
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 `,[v("disabled",{cursor:"not-allowed"}),k("close",`
 margin-left: 6px;
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 `),k("label",`
 display: flex;
 align-items: center;
 `)]),o("tabs-bar",`
 position: absolute;
 bottom: 0;
 height: 2px;
 border-radius: 1px;
 background-color: var(--n-bar-color);
 transition:
 left .2s var(--n-bezier),
 max-width .2s var(--n-bezier),
 background-color .3s var(--n-bezier);
 `,[P("&.transition-disabled",`
 transition: none;
 `),v("disabled",`
 background-color: var(--n-tab-text-color-disabled)
 `)]),o("tabs-pane-wrapper",`
 position: relative;
 overflow: hidden;
 transition: max-height .2s var(--n-bezier);
 `),o("tab-pane",`
 color: var(--n-pane-text-color);
 width: 100%;
 padding: var(--n-pane-padding);
 transition:
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 opacity .2s var(--n-bezier);
 left: 0;
 right: 0;
 top: 0;
 `,[P("&.next-transition-leave-active, &.prev-transition-leave-active, &.next-transition-enter-active, &.prev-transition-enter-active",`
 transition:
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 transform .2s var(--n-bezier),
 opacity .2s var(--n-bezier);
 `),P("&.next-transition-leave-active, &.prev-transition-leave-active",`
 position: absolute;
 `),P("&.next-transition-enter-from, &.prev-transition-leave-to",`
 transform: translateX(32px);
 opacity: 0;
 `),P("&.next-transition-leave-to, &.prev-transition-enter-from",`
 transform: translateX(-32px);
 opacity: 0;
 `),P("&.next-transition-leave-from, &.next-transition-enter-to, &.prev-transition-leave-from, &.prev-transition-enter-to",`
 transform: translateX(0);
 opacity: 1;
 `)]),o("tabs-tab-pad",`
 width: var(--n-tab-gap);
 flex-grow: 0;
 flex-shrink: 0;
 `),v("line-type, bar-type",[o("tabs-tab",`
 font-weight: var(--n-tab-font-weight);
 box-sizing: border-box;
 vertical-align: bottom;
 `,[P("&:hover",{color:"var(--n-tab-text-color-hover)"}),v("active",`
 color: var(--n-tab-text-color-active);
 font-weight: var(--n-tab-font-weight-active);
 `),v("disabled",{color:"var(--n-tab-text-color-disabled)"})])]),o("tabs-nav",[v("line-type",[k("prefix, suffix",`
 transition: border-color .3s var(--n-bezier);
 border-bottom: 1px solid var(--n-tab-border-color);
 `),o("tabs-nav-scroll-content",`
 transition: border-color .3s var(--n-bezier);
 border-bottom: 1px solid var(--n-tab-border-color);
 `),o("tabs-bar",`
 border-radius: 0;
 bottom: -1px;
 `)]),v("card-type",[k("prefix, suffix",`
 transition: border-color .3s var(--n-bezier);
 border-bottom: 1px solid var(--n-tab-border-color);
 `),o("tabs-pad",`
 flex-grow: 1;
 transition: border-color .3s var(--n-bezier);
 border-bottom: 1px solid var(--n-tab-border-color);
 `),o("tabs-tab-pad",`
 transition: border-color .3s var(--n-bezier);
 border-bottom: 1px solid var(--n-tab-border-color);
 `),o("tabs-tab",`
 font-weight: var(--n-tab-font-weight);
 border: 1px solid var(--n-tab-border-color);
 border-top-left-radius: var(--n-tab-border-radius);
 border-top-right-radius: var(--n-tab-border-radius);
 background-color: var(--n-tab-color);
 box-sizing: border-box;
 position: relative;
 vertical-align: bottom;
 display: flex;
 justify-content: space-between;
 font-size: var(--n-tab-font-size);
 color: var(--n-tab-text-color);
 `,[v("addable",`
 padding-left: 8px;
 padding-right: 8px;
 font-size: 16px;
 `,[k("height-placeholder",`
 width: 0;
 font-size: var(--n-tab-font-size);
 `),St("disabled",[P("&:hover",`
 color: var(--n-tab-text-color-hover);
 `)])]),v("closable","padding-right: 6px;"),v("active",`
 border-bottom: 1px solid #0000;
 background-color: #0000;
 font-weight: var(--n-tab-font-weight-active);
 color: var(--n-tab-text-color-active);
 `),v("disabled","color: var(--n-tab-text-color-disabled);")]),o("tabs-scroll-padding","border-bottom: 1px solid var(--n-tab-border-color);")]),v("left, right",[o("tabs-wrapper",`
 flex-direction: column;
 `,[o("tabs-tab-wrapper",`
 flex-direction: column;
 `,[o("tabs-tab-pad",`
 height: var(--n-tab-gap);
 width: 100%;
 `)])]),o("tabs-nav-scroll-content",`
 border-bottom: none;
 `)]),v("left",[o("tabs-nav-scroll-content",`
 box-sizing: border-box;
 border-right: 1px solid var(--n-tab-border-color);
 `)]),v("right",[o("tabs-nav-scroll-content",`
 border-left: 1px solid var(--n-tab-border-color);
 `)]),v("bottom",[o("tabs-nav-scroll-content",`
 border-top: 1px solid var(--n-tab-border-color);
 border-bottom: none;
 `)])])]),Zt=Object.assign(Object.assign({},Te.props),{value:[String,Number],defaultValue:[String,Number],trigger:{type:String,default:"click"},type:{type:String,default:"bar"},closable:Boolean,justifyContent:String,size:{type:String,default:"medium"},placement:{type:String,default:"top"},tabStyle:[String,Object],barWidth:Number,paneClass:String,paneStyle:[String,Object],addable:[Boolean,Object],tabsPadding:{type:Number,default:0},animated:Boolean,onBeforeLeave:Function,onAdd:Function,"onUpdate:value":[Function,Array],onUpdateValue:[Function,Array],onClose:[Function,Array],labelSize:String,activeName:[String,Number],onActiveNameChange:[Function,Array]}),ea=V({name:"Tabs",props:Zt,setup(e,{slots:r}){var n,b,l,d;const{mergedClsPrefixRef:f,inlineThemeDisabled:S}=wt(e),y=Te("Tabs","-tabs",Qt,qt,e,f),C=R(null),w=R(null),h=R(null),u=R(null),g=R(null),m=R(!0),z=R(!0),_=Ce(e,["labelSize","size"]),O=Ce(e,["activeName","value"]),p=R((b=(n=O.value)!==null&&n!==void 0?n:e.defaultValue)!==null&&b!==void 0?b:r.default?(d=(l=ie(r.default())[0])===null||l===void 0?void 0:l.props)===null||d===void 0?void 0:d.name:null),x=_t(O,p),F={id:0},$e=q(()=>{if(!(!e.justifyContent||e.type==="card"))return{display:"flex",justifyContent:e.justifyContent}});te(x,()=>{F.id=0,D(),pe()});function Q(){var t;const{value:a}=x;return a===null?null:(t=C.value)===null||t===void 0?void 0:t.querySelector(`[data-name="${a}"]`)}function Be(t){if(e.type==="card")return;const{value:a}=w;if(a&&t){const i=`${f.value}-tabs-bar--disabled`,{barWidth:s,placement:L}=e;if(t.dataset.disabled==="true"?a.classList.add(i):a.classList.remove(i),["top","bottom"].includes(L)){if(fe(["top","maxHeight","height"]),typeof s=="number"&&t.offsetWidth>=s){const T=Math.floor((t.offsetWidth-s)/2)+t.offsetLeft;a.style.left=`${T}px`,a.style.maxWidth=`${s}px`}else a.style.left=`${t.offsetLeft}px`,a.style.maxWidth=`${t.offsetWidth}px`;a.style.width="8192px",a.offsetWidth}else{if(fe(["left","maxWidth","width"]),typeof s=="number"&&t.offsetHeight>=s){const T=Math.floor((t.offsetHeight-s)/2)+t.offsetTop;a.style.top=`${T}px`,a.style.maxHeight=`${s}px`}else a.style.top=`${t.offsetTop}px`,a.style.maxHeight=`${t.offsetHeight}px`;a.style.height="8192px",a.offsetHeight}}}function fe(t){const{value:a}=w;if(a)for(const i of t)a.style[i]=""}function D(){if(e.type==="card")return;const t=Q();t&&Be(t)}function pe(t){var a;const i=(a=g.value)===null||a===void 0?void 0:a.$el;if(!i)return;const s=Q();if(!s)return;const{scrollLeft:L,offsetWidth:T}=i,{offsetLeft:H,offsetWidth:X}=s;L>H?i.scrollTo({top:0,left:H,behavior:"smooth"}):H+X>L+T&&i.scrollTo({top:0,left:H+X-T,behavior:"smooth"})}const N=R(null);let Z=0,A=null;function Ae(t){const a=N.value;if(a){Z=t.getBoundingClientRect().height;const i=`${Z}px`,s=()=>{a.style.height=i,a.style.maxHeight=i};A?(s(),A(),A=null):A=s}}function ke(t){const a=N.value;if(a){const i=t.getBoundingClientRect().height,s=()=>{document.body.offsetHeight,a.style.maxHeight=`${i}px`,a.style.height=`${Math.max(Z,i)}px`};A?(A(),A=null,s()):A=s}}function We(){const t=N.value;t&&(t.style.maxHeight="",t.style.height="")}const ue={value:[]},ve=R("next");function Ie(t){const a=x.value;let i="next";for(const s of ue.value){if(s===a)break;if(s===t){i="prev";break}}ve.value=i,je(t)}function je(t){const{onActiveNameChange:a,onUpdateValue:i,"onUpdate:value":s}=e;a&&U(a,t),i&&U(i,t),s&&U(s,t),p.value=t}function Ee(t){const{onClose:a}=e;a&&U(a,t)}function ge(){const{value:t}=w;if(!t)return;const a="transition-disabled";t.classList.add(a),D(),t.classList.remove(a)}let he=0;function Fe(t){var a;if(t.contentRect.width===0&&t.contentRect.height===0||he===t.contentRect.width)return;he=t.contentRect.width;const{type:i}=e;(i==="line"||i==="bar")&&ge(),i!=="segment"&&ee((a=g.value)===null||a===void 0?void 0:a.$el)}const Me=se(Fe,64);te([()=>e.justifyContent,()=>e.size],()=>{ae(()=>{const{type:t}=e;(t==="line"||t==="bar")&&ge()})});const G=R(!1);function He(t){var a;const{target:i,contentRect:{width:s}}=t,L=i.parentElement.offsetWidth;if(!G.value)L<s&&(G.value=!0);else{const{value:T}=u;if(!T)return;L-s>T.$el.offsetWidth&&(G.value=!1)}ee((a=g.value)===null||a===void 0?void 0:a.$el)}const Oe=se(He,64);function Ve(){const{onAdd:t}=e;t&&t(),ae(()=>{const a=Q(),{value:i}=g;!a||!i||i.scrollTo({left:a.offsetLeft,top:0,behavior:"smooth"})})}function ee(t){if(!t)return;const{scrollLeft:a,scrollWidth:i,offsetWidth:s}=t;m.value=a<=0,z.value=a+s>=i}const De=se(t=>{ee(t.target)},64);$t(be,{triggerRef:I(e,"trigger"),tabStyleRef:I(e,"tabStyle"),paneClassRef:I(e,"paneClass"),paneStyleRef:I(e,"paneStyle"),mergedClsPrefixRef:f,typeRef:I(e,"type"),closableRef:I(e,"closable"),valueRef:x,tabChangeIdRef:F,onBeforeLeaveRef:I(e,"onBeforeLeave"),activateTab:Ie,handleClose:Ee,handleAdd:Ve}),Dt(()=>{D(),pe()}),Bt(()=>{const{value:t}=h;if(!t||["left","right"].includes(e.placement))return;const{value:a}=f,i=`${a}-tabs-nav-scroll-wrapper--shadow-before`,s=`${a}-tabs-nav-scroll-wrapper--shadow-after`;m.value?t.classList.remove(i):t.classList.add(i),z.value?t.classList.remove(s):t.classList.add(s)});const me=R(null);te(x,()=>{if(e.type==="segment"){const t=me.value;t&&ae(()=>{t.classList.add("transition-disabled"),t.offsetWidth,t.classList.remove("transition-disabled")})}});const Ne={syncBarPosition:()=>{D()}},xe=q(()=>{const{value:t}=_,{type:a}=e,i={card:"Card",bar:"Bar",line:"Line",segment:"Segment"}[a],s=`${t}${i}`,{self:{barColor:L,closeIconColor:T,closeIconColorHover:H,closeIconColorPressed:X,tabColor:Ge,tabBorderColor:Xe,paneTextColor:Ue,tabFontWeight:Ye,tabBorderRadius:Ke,tabFontWeightActive:qe,colorSegment:Je,fontWeightStrong:Qe,tabColorSegment:Ze,closeSize:et,closeIconSize:tt,closeColorHover:at,closeColorPressed:rt,closeBorderRadius:nt,[B("panePadding",t)]:ot,[B("tabPadding",s)]:it,[B("tabPaddingVertical",s)]:st,[B("tabGap",s)]:lt,[B("tabTextColor",a)]:dt,[B("tabTextColorActive",a)]:ct,[B("tabTextColorHover",a)]:bt,[B("tabTextColorDisabled",a)]:ft,[B("tabFontSize",t)]:pt},common:{cubicBezierEaseInOut:ut}}=y.value;return{"--n-bezier":ut,"--n-color-segment":Je,"--n-bar-color":L,"--n-tab-font-size":pt,"--n-tab-text-color":dt,"--n-tab-text-color-active":ct,"--n-tab-text-color-disabled":ft,"--n-tab-text-color-hover":bt,"--n-pane-text-color":Ue,"--n-tab-border-color":Xe,"--n-tab-border-radius":Ke,"--n-close-size":et,"--n-close-icon-size":tt,"--n-close-color-hover":at,"--n-close-color-pressed":rt,"--n-close-border-radius":nt,"--n-close-icon-color":T,"--n-close-icon-color-hover":H,"--n-close-icon-color-pressed":X,"--n-tab-color":Ge,"--n-tab-font-weight":Ye,"--n-tab-font-weight-active":qe,"--n-tab-padding":it,"--n-tab-padding-vertical":st,"--n-tab-gap":lt,"--n-pane-padding":ot,"--n-font-weight-strong":Qe,"--n-tab-color-segment":Ze}}),M=S?Rt("tabs",q(()=>`${_.value[0]}${e.type[0]}`),xe,e):void 0;return Object.assign({mergedClsPrefix:f,mergedValue:x,renderedNames:new Set,tabsRailElRef:me,tabsPaneWrapperRef:N,tabsElRef:C,barElRef:w,addTabInstRef:u,xScrollInstRef:g,scrollWrapperElRef:h,addTabFixed:G,tabWrapperStyle:$e,handleNavResize:Me,mergedSize:_,handleScroll:De,handleTabsResize:Oe,cssVars:S?void 0:xe,themeClass:M==null?void 0:M.themeClass,animationDirection:ve,renderNameListRef:ue,onAnimationBeforeLeave:Ae,onAnimationEnter:ke,onAnimationAfterEnter:We,onRender:M==null?void 0:M.onRender},Ne)},render(){const{mergedClsPrefix:e,type:r,placement:n,addTabFixed:b,addable:l,mergedSize:d,renderNameListRef:f,onRender:S,$slots:{default:y,prefix:C,suffix:w}}=this;S==null||S();const h=y?ie(y()).filter(p=>p.type.__TAB_PANE__===!0):[],u=y?ie(y()).filter(p=>p.type.__TAB__===!0):[],g=!u.length,m=r==="card",z=r==="segment",_=!m&&!z&&this.justifyContent;f.value=[];const O=()=>{const p=c("div",{style:this.tabWrapperStyle,class:[`${e}-tabs-wrapper`]},_?null:c("div",{class:`${e}-tabs-scroll-padding`,style:{width:`${this.tabsPadding}px`}}),g?h.map((x,F)=>(f.value.push(x.props.name),de(c(ce,Object.assign({},x.props,{internalCreatedByPane:!0,internalLeftPadded:F!==0&&(!_||_==="center"||_==="start"||_==="end")}),x.children?{default:x.children.tab}:void 0)))):u.map((x,F)=>(f.value.push(x.props.name),de(F!==0&&!_?Re(x):x))),!b&&l&&m?_e(l,(g?h.length:u.length)!==0):null,_?null:c("div",{class:`${e}-tabs-scroll-padding`,style:{width:`${this.tabsPadding}px`}}));return c("div",{ref:"tabsElRef",class:`${e}-tabs-nav-scroll-content`},m&&l?c(we,{onResize:this.handleTabsResize},{default:()=>p}):p,m?c("div",{class:`${e}-tabs-pad`}):null,m?null:c("div",{ref:"barElRef",class:`${e}-tabs-bar`}))};return c("div",{class:[`${e}-tabs`,this.themeClass,`${e}-tabs--${r}-type`,`${e}-tabs--${d}-size`,_&&`${e}-tabs--flex`,`${e}-tabs--${n}`],style:this.cssVars},c("div",{class:[`${e}-tabs-nav--${r}-type`,`${e}-tabs-nav--${n}`,`${e}-tabs-nav`]},ye(C,p=>p&&c("div",{class:`${e}-tabs-nav__prefix`},p)),z?c("div",{class:`${e}-tabs-rail`,ref:"tabsRailElRef"},g?h.map((p,x)=>(f.value.push(p.props.name),c(ce,Object.assign({},p.props,{internalCreatedByPane:!0,internalLeftPadded:x!==0}),p.children?{default:p.children.tab}:void 0))):u.map((p,x)=>(f.value.push(p.props.name),x===0?p:Re(p)))):c(we,{onResize:this.handleNavResize},{default:()=>c("div",{class:`${e}-tabs-nav-scroll-wrapper`,ref:"scrollWrapperElRef"},["top","bottom"].includes(n)?c(Xt,{ref:"xScrollInstRef",onScroll:this.handleScroll},{default:O}):c("div",{class:`${e}-tabs-nav-y-scroll`},O()))}),b&&l&&m?_e(l,!0):null,ye(w,p=>p&&c("div",{class:`${e}-tabs-nav__suffix`},p))),g&&(this.animated?c("div",{ref:"tabsPaneWrapperRef",class:`${e}-tabs-pane-wrapper`},Pe(h,this.mergedValue,this.renderedNames,this.onAnimationBeforeLeave,this.onAnimationEnter,this.onAnimationAfterEnter,this.animationDirection)):Pe(h,this.mergedValue,this.renderedNames)))}});function Pe(e,r,n,b,l,d,f){const S=[];return e.forEach(y=>{const{name:C,displayDirective:w,"display-directive":h}=y.props,u=m=>w===m||h===m,g=r===C;if(y.key!==void 0&&(y.key=C),g||u("show")||u("show:lazy")&&n.has(C)){n.has(C)||n.add(C);const m=!u("if");S.push(m?At(y,[[kt,g]]):y)}}),f?c(Wt,{name:`${f}-transition`,onBeforeLeave:b,onEnter:l,onAfterEnter:d},{default:()=>S}):S}function _e(e,r){return c(ce,{ref:"addTabInstRef",key:"__addable",name:"__addable",internalCreatedByPane:!0,internalAddable:!0,internalLeftPadded:r,disabled:typeof e=="object"&&e.disabled})}function Re(e){const r=It(e);return r.props?r.props.internalLeftPadded=!0:r.props={internalLeftPadded:!0},r}function de(e){return Array.isArray(e.dynamicProps)?e.dynamicProps.includes("internalLeftPadded")||e.dynamicProps.push("internalLeftPadded"):e.dynamicProps=["internalLeftPadded"],e}const ta={class:"picker"},aa={class:"icons-wrapper"},ra=["onClick"],na={class:"item-name"},oa={class:"icons-wrapper"},ia=["onClick"],sa={class:"item-name"},la={class:"icons-wrapper"},da=["onClick"],ca={class:"item-name"},ba=V({__name:"IconPicker",emits:["pickIcon"],setup(e,{emit:r}){const n=b=>{r("pickIcon",b)};return(b,l)=>(j(),E("div",ta,[Y(W(ea),{type:"line","theme-overrides":W(mt)},{default:K(()=>[Y(W(le),{name:"sli",tab:"Simple-Line-Icons"},{default:K(()=>[$("div",aa,[(j(!0),E(J,null,re(W(vt),d=>(j(),E("div",{class:"normal icon-item",key:d,onClick:f=>n(d)},[$("i",{class:ne(d)},null,2),$("span",na,oe(d),1)],8,ra))),128))])]),_:1}),Y(W(le),{name:"fai",tab:"Font-Awesome-Icons"},{default:K(()=>[$("div",oa,[(j(!0),E(J,null,re(W(ht),d=>(j(),E("div",{class:"normal icon-item",key:d,onClick:f=>n(d)},[$("i",{class:ne(d)},null,2),$("span",sa,oe(d),1)],8,ia))),128))])]),_:1}),Y(W(le),{name:"gi",tab:"Glyph-Icons"},{default:K(()=>[$("div",la,[(j(!0),E(J,null,re(W(gt),d=>(j(),E("div",{class:"large icon-item",key:d,onClick:f=>n(d)},[$("i",{class:ne(d)},null,2),$("span",ca,oe(d),1)],8,da))),128))])]),_:1})]),_:1},8,["theme-overrides"])]))}});const fa=jt(ba,[["__scopeId","data-v-374bc22a"]]),Aa=Object.freeze(Object.defineProperty({__proto__:null,default:fa},Symbol.toStringTag,{value:"Module"}));export{fa as I,ea as N,le as a,Aa as b};
