import{e as de,r as $,ai as Ve,a7 as ro,v as l,bv as Go,bd as bo,ak as lo,i as _,a0 as mo,am as J,an as Fe,ao as oo,al as Zo,O as Jo,aI as Yo,aJ as Qo}from"./index-68beeb37.js";import{r as Xo,a as Ie,e as T,h as P,f as Q,u as io,j as ce,o as en,c as ao,g as K,i as Se,b as B,d as on}from"./light-75a6df3b.js";import{f as Co}from"./fade-in-scale-up.cssr-25467e66.js";import{a as $e,b as no,r as nn,c as ie,u as co}from"./use-css-vars-class-c9f799a3.js";import{a as tn,c as rn}from"./create-b75cc1a9.js";import{u as xo,a as ln}from"./browser-e13d163b.js";import{u as an}from"./use-compitable-e87779eb.js";import{u as sn}from"./use-form-item-65ead4e1.js";import{i as cn}from"./use-is-mounted-59b73c73.js";import{p as dn,N as un}from"./Popover-72892634.js";import{r as Oe}from"./render-ee62307b.js";import{c as V}from"./create-key-bf4384d6.js";import{a as hn}from"./Suffix-698ec0da.js";import{s as fn,N as vn,W as gn,g as pn}from"./Scrollbar-6a26a06f.js";import{u as Je,a as bn}from"./use-rtl-88cca0b6.js";import{c as uo}from"./color-to-class-b0332f36.js";import{N as mn}from"./Close-a0a5b730.js";import{c as Cn,a as xn}from"./cssr-3e6d6fe1.js";import{r as ho}from"./VResizeObserver-6624e859.js";import{i as so,a as yn,u as to,V as wn,c as Sn,d as zn,e as fo}from"./Follower-8a9a758a.js";import{V as kn,F as On,m as Fn}from"./FocusDetector-5a641604.js";import{N as yo}from"./Icon-74ad7fef.js";import{d as Rn,g as Ye}from"./index-714b5119.js";import{h as Ne}from"./happens-in-d88e25de.js";function Pn(e){switch(typeof e){case"string":return e||void 0;case"number":return String(e);default:return}}function Qe(e){const t=e.filter(n=>n!==void 0);if(t.length!==0)return t.length===1?t[0]:n=>{e.forEach(c=>{c&&c(n)})}}const we="v-hidden",Mn=xn("[v-hidden]",{display:"none!important"}),vo=de({name:"Overflow",props:{getCounter:Function,getTail:Function,updateCounter:Function,onUpdateOverflow:Function},setup(e,{slots:t}){const n=$(null),c=$(null);function i(){const{value:d}=n,{getCounter:r,getTail:m}=e;let y;if(r!==void 0?y=r():y=c.value,!d||!y)return;y.hasAttribute(we)&&y.removeAttribute(we);const{children:g}=d,C=d.offsetWidth,S=[],b=t.tail?m==null?void 0:m():null;let u=b?b.offsetWidth:0,z=!1;const O=d.children.length-(t.tail?1:0);for(let w=0;w<O-1;++w){if(w<0)continue;const A=g[w];if(z){A.hasAttribute(we)||A.setAttribute(we,"");continue}else A.hasAttribute(we)&&A.removeAttribute(we);const W=A.offsetWidth;if(u+=W,S[w]=W,u>C){const{updateCounter:j}=e;for(let E=w;E>=0;--E){const H=O-1-E;j!==void 0?j(H):y.textContent=`${H}`;const U=y.offsetWidth;if(u-=S[E],u+U<=C||E===0){z=!0,w=E-1,b&&(w===-1?(b.style.maxWidth=`${C-U}px`,b.style.boxSizing="border-box"):b.style.maxWidth="");break}}}}const{onUpdateOverflow:x}=e;z?x!==void 0&&x(!0):(x!==void 0&&x(!1),y.setAttribute(we,""))}const f=Xo();return Mn.mount({id:"vueuc/overflow",head:!0,anchorMetaName:Cn,ssr:f}),Ve(i),{selfRef:n,counterRef:c,sync:i}},render(){const{$slots:e}=this;return ro(this.sync),l("div",{class:"v-overflow",ref:"selfRef"},[Go(e,"default"),e.counter?e.counter():l("span",{style:{display:"inline-block"},ref:"counterRef"}),e.tail?e.tail():null])}});function wo(e,t){t&&(Ve(()=>{const{value:n}=e;n&&ho.registerHandler(n,t)}),bo(()=>{const{value:n}=e;n&&ho.unregisterHandler(n)}))}const Tn=de({name:"Checkmark",render(){return l("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 16 16"},l("g",{fill:"none"},l("path",{d:"M14.046 3.486a.75.75 0 0 1-.032 1.06l-7.93 7.474a.85.85 0 0 1-1.188-.022l-2.68-2.72a.75.75 0 1 1 1.068-1.053l2.234 2.267l7.468-7.038a.75.75 0 0 1 1.06.032z",fill:"currentColor"})))}}),In=de({name:"Empty",render(){return l("svg",{viewBox:"0 0 28 28",fill:"none",xmlns:"http://www.w3.org/2000/svg"},l("path",{d:"M26 7.5C26 11.0899 23.0899 14 19.5 14C15.9101 14 13 11.0899 13 7.5C13 3.91015 15.9101 1 19.5 1C23.0899 1 26 3.91015 26 7.5ZM16.8536 4.14645C16.6583 3.95118 16.3417 3.95118 16.1464 4.14645C15.9512 4.34171 15.9512 4.65829 16.1464 4.85355L18.7929 7.5L16.1464 10.1464C15.9512 10.3417 15.9512 10.6583 16.1464 10.8536C16.3417 11.0488 16.6583 11.0488 16.8536 10.8536L19.5 8.20711L22.1464 10.8536C22.3417 11.0488 22.6583 11.0488 22.8536 10.8536C23.0488 10.6583 23.0488 10.3417 22.8536 10.1464L20.2071 7.5L22.8536 4.85355C23.0488 4.65829 23.0488 4.34171 22.8536 4.14645C22.6583 3.95118 22.3417 3.95118 22.1464 4.14645L19.5 6.79289L16.8536 4.14645Z",fill:"currentColor"}),l("path",{d:"M25 22.75V12.5991C24.5572 13.0765 24.053 13.4961 23.5 13.8454V16H17.5L17.3982 16.0068C17.0322 16.0565 16.75 16.3703 16.75 16.75C16.75 18.2688 15.5188 19.5 14 19.5C12.4812 19.5 11.25 18.2688 11.25 16.75L11.2432 16.6482C11.1935 16.2822 10.8797 16 10.5 16H4.5V7.25C4.5 6.2835 5.2835 5.5 6.25 5.5H12.2696C12.4146 4.97463 12.6153 4.47237 12.865 4H6.25C4.45507 4 3 5.45507 3 7.25V22.75C3 24.5449 4.45507 26 6.25 26H21.75C23.5449 26 25 24.5449 25 22.75ZM4.5 22.75V17.5H9.81597L9.85751 17.7041C10.2905 19.5919 11.9808 21 14 21L14.215 20.9947C16.2095 20.8953 17.842 19.4209 18.184 17.5H23.5V22.75C23.5 23.7165 22.7165 24.5 21.75 24.5H6.25C5.2835 24.5 4.5 23.7165 4.5 22.75Z",fill:"currentColor"}))}}),$n={iconSizeSmall:"34px",iconSizeMedium:"40px",iconSizeLarge:"46px",iconSizeHuge:"52px"},Bn=e=>{const{textColorDisabled:t,iconColor:n,textColor2:c,fontSizeSmall:i,fontSizeMedium:f,fontSizeLarge:d,fontSizeHuge:r}=e;return Object.assign(Object.assign({},$n),{fontSizeSmall:i,fontSizeMedium:f,fontSizeLarge:d,fontSizeHuge:r,textColor:t,iconColor:n,extraTextColor:c})},_n={name:"Empty",common:Ie,self:Bn},So=_n,En=T("empty",`
 display: flex;
 flex-direction: column;
 align-items: center;
 font-size: var(--n-font-size);
`,[P("icon",`
 width: var(--n-icon-size);
 height: var(--n-icon-size);
 font-size: var(--n-icon-size);
 line-height: var(--n-icon-size);
 color: var(--n-icon-color);
 transition:
 color .3s var(--n-bezier);
 `,[Q("+",[P("description",`
 margin-top: 8px;
 `)])]),P("description",`
 transition: color .3s var(--n-bezier);
 color: var(--n-text-color);
 `),P("extra",`
 text-align: center;
 transition: color .3s var(--n-bezier);
 margin-top: 12px;
 color: var(--n-extra-text-color);
 `)]),An=Object.assign(Object.assign({},ce.props),{description:String,showDescription:{type:Boolean,default:!0},showIcon:{type:Boolean,default:!0},size:{type:String,default:"medium"},renderIcon:Function}),Ln=de({name:"Empty",props:An,setup(e){const{mergedClsPrefixRef:t,inlineThemeDisabled:n}=io(e),c=ce("Empty","-empty",En,So,e,t),{localeRef:i}=xo("Empty"),f=lo(en,null),d=_(()=>{var g,C,S;return(g=e.description)!==null&&g!==void 0?g:(S=(C=f==null?void 0:f.mergedComponentPropsRef.value)===null||C===void 0?void 0:C.Empty)===null||S===void 0?void 0:S.description}),r=_(()=>{var g,C;return((C=(g=f==null?void 0:f.mergedComponentPropsRef.value)===null||g===void 0?void 0:g.Empty)===null||C===void 0?void 0:C.renderIcon)||(()=>l(In,null))}),m=_(()=>{const{size:g}=e,{common:{cubicBezierEaseInOut:C},self:{[V("iconSize",g)]:S,[V("fontSize",g)]:b,textColor:u,iconColor:z,extraTextColor:O}}=c.value;return{"--n-icon-size":S,"--n-font-size":b,"--n-bezier":C,"--n-text-color":u,"--n-icon-color":z,"--n-extra-text-color":O}}),y=n?$e("empty",_(()=>{let g="";const{size:C}=e;return g+=C[0],g}),m,e):void 0;return{mergedClsPrefix:t,mergedRenderIcon:r,localizedDescription:_(()=>d.value||i.value.description),cssVars:n?void 0:m,themeClass:y==null?void 0:y.themeClass,onRender:y==null?void 0:y.onRender}},render(){const{$slots:e,mergedClsPrefix:t,onRender:n}=this;return n==null||n(),l("div",{class:[`${t}-empty`,this.themeClass],style:this.cssVars},this.showIcon?l("div",{class:`${t}-empty__icon`},e.icon?e.icon():l(yo,{clsPrefix:t},{default:this.mergedRenderIcon})):null,this.showDescription?l("div",{class:`${t}-empty__description`},e.default?e.default():this.localizedDescription):null,e.extra?l("div",{class:`${t}-empty__extra`},e.extra()):null)}}),Hn={height:"calc(var(--n-option-height) * 7.6)",paddingSmall:"4px 0",paddingMedium:"4px 0",paddingLarge:"4px 0",paddingHuge:"4px 0",optionPaddingSmall:"0 12px",optionPaddingMedium:"0 12px",optionPaddingLarge:"0 12px",optionPaddingHuge:"0 12px",loadingSize:"18px"},Nn=e=>{const{borderRadius:t,popoverColor:n,textColor3:c,dividerColor:i,textColor2:f,primaryColorPressed:d,textColorDisabled:r,primaryColor:m,opacityDisabled:y,hoverColor:g,fontSizeSmall:C,fontSizeMedium:S,fontSizeLarge:b,fontSizeHuge:u,heightSmall:z,heightMedium:O,heightLarge:x,heightHuge:w}=e;return Object.assign(Object.assign({},Hn),{optionFontSizeSmall:C,optionFontSizeMedium:S,optionFontSizeLarge:b,optionFontSizeHuge:u,optionHeightSmall:z,optionHeightMedium:O,optionHeightLarge:x,optionHeightHuge:w,borderRadius:t,color:n,groupHeaderTextColor:c,actionDividerColor:i,optionTextColor:f,optionTextColorPressed:d,optionTextColorDisabled:r,optionTextColorActive:m,optionOpacityDisabled:y,optionCheckColor:m,optionColorPending:g,optionColorActive:"rgba(0, 0, 0, 0)",optionColorActivePending:g,actionTextColor:f,loadingColor:m})},Dn=ao({name:"InternalSelectMenu",common:Ie,peers:{Scrollbar:fn,Empty:So},self:Nn}),zo=Dn;function Vn(e,t){return l(mo,{name:"fade-in-scale-up-transition"},{default:()=>e?l(yo,{clsPrefix:t,class:`${t}-base-select-option__check`},{default:()=>l(Tn)}):null})}const go=de({name:"NBaseSelectOption",props:{clsPrefix:{type:String,required:!0},tmNode:{type:Object,required:!0}},setup(e){const{valueRef:t,pendingTmNodeRef:n,multipleRef:c,valueSetRef:i,renderLabelRef:f,renderOptionRef:d,labelFieldRef:r,valueFieldRef:m,showCheckmarkRef:y,nodePropsRef:g,handleOptionClick:C,handleOptionMouseEnter:S}=lo(so),b=Je(()=>{const{value:x}=n;return x?e.tmNode.key===x.key:!1});function u(x){const{tmNode:w}=e;w.disabled||C(x,w)}function z(x){const{tmNode:w}=e;w.disabled||S(x,w)}function O(x){const{tmNode:w}=e,{value:A}=b;w.disabled||A||S(x,w)}return{multiple:c,isGrouped:Je(()=>{const{tmNode:x}=e,{parent:w}=x;return w&&w.rawNode.type==="group"}),showCheckmark:y,nodeProps:g,isPending:b,isSelected:Je(()=>{const{value:x}=t,{value:w}=c;if(x===null)return!1;const A=e.tmNode.rawNode[m.value];if(w){const{value:W}=i;return W.has(A)}else return x===A}),labelField:r,renderLabel:f,renderOption:d,handleMouseMove:O,handleMouseEnter:z,handleClick:u}},render(){const{clsPrefix:e,tmNode:{rawNode:t},isSelected:n,isPending:c,isGrouped:i,showCheckmark:f,nodeProps:d,renderOption:r,renderLabel:m,handleClick:y,handleMouseEnter:g,handleMouseMove:C}=this,S=Vn(n,e),b=m?[m(t,n),f&&S]:[Oe(t[this.labelField],t,n),f&&S],u=d==null?void 0:d(t),z=l("div",Object.assign({},u,{class:[`${e}-base-select-option`,t.class,u==null?void 0:u.class,{[`${e}-base-select-option--disabled`]:t.disabled,[`${e}-base-select-option--selected`]:n,[`${e}-base-select-option--grouped`]:i,[`${e}-base-select-option--pending`]:c,[`${e}-base-select-option--show-checkmark`]:f}],style:[(u==null?void 0:u.style)||"",t.style||""],onClick:Qe([y,u==null?void 0:u.onClick]),onMouseenter:Qe([g,u==null?void 0:u.onMouseenter]),onMousemove:Qe([C,u==null?void 0:u.onMousemove])}),l("div",{class:`${e}-base-select-option__content`},b));return t.render?t.render({node:z,option:t,selected:n}):r?r({node:z,option:t,selected:n}):z}}),po=de({name:"NBaseSelectGroupHeader",props:{clsPrefix:{type:String,required:!0},tmNode:{type:Object,required:!0}},setup(){const{renderLabelRef:e,renderOptionRef:t,labelFieldRef:n,nodePropsRef:c}=lo(so);return{labelField:n,nodeProps:c,renderLabel:e,renderOption:t}},render(){const{clsPrefix:e,renderLabel:t,renderOption:n,nodeProps:c,tmNode:{rawNode:i}}=this,f=c==null?void 0:c(i),d=t?t(i,!1):Oe(i[this.labelField],i,!1),r=l("div",Object.assign({},f,{class:[`${e}-base-select-group-header`,f==null?void 0:f.class]}),d);return i.render?i.render({node:r,option:i}):n?n({node:r,option:i,selected:!1}):r}}),Wn=T("base-select-menu",`
 line-height: 1.5;
 outline: none;
 z-index: 0;
 position: relative;
 border-radius: var(--n-border-radius);
 transition:
 background-color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier);
 background-color: var(--n-color);
`,[T("scrollbar",`
 max-height: var(--n-height);
 `),T("virtual-list",`
 max-height: var(--n-height);
 `),T("base-select-option",`
 min-height: var(--n-option-height);
 font-size: var(--n-option-font-size);
 display: flex;
 align-items: center;
 `,[P("content",`
 z-index: 1;
 white-space: nowrap;
 text-overflow: ellipsis;
 overflow: hidden;
 `)]),T("base-select-group-header",`
 min-height: var(--n-option-height);
 font-size: .93em;
 display: flex;
 align-items: center;
 `),T("base-select-menu-option-wrapper",`
 position: relative;
 width: 100%;
 `),P("loading, empty",`
 display: flex;
 padding: 12px 32px;
 flex: 1;
 justify-content: center;
 `),P("loading",`
 color: var(--n-loading-color);
 font-size: var(--n-loading-size);
 `),P("action",`
 padding: 8px var(--n-option-padding-left);
 font-size: var(--n-option-font-size);
 transition: 
 color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 border-top: 1px solid var(--n-action-divider-color);
 color: var(--n-action-text-color);
 `),T("base-select-group-header",`
 position: relative;
 cursor: default;
 padding: var(--n-option-padding);
 color: var(--n-group-header-text-color);
 `),T("base-select-option",`
 cursor: pointer;
 position: relative;
 padding: var(--n-option-padding);
 transition:
 color .3s var(--n-bezier),
 opacity .3s var(--n-bezier);
 box-sizing: border-box;
 color: var(--n-option-text-color);
 opacity: 1;
 `,[K("show-checkmark",`
 padding-right: calc(var(--n-option-padding-right) + 20px);
 `),Q("&::before",`
 content: "";
 position: absolute;
 left: 4px;
 right: 4px;
 top: 0;
 bottom: 0;
 border-radius: var(--n-border-radius);
 transition: background-color .3s var(--n-bezier);
 `),Q("&:active",`
 color: var(--n-option-text-color-pressed);
 `),K("grouped",`
 padding-left: calc(var(--n-option-padding-left) * 1.5);
 `),K("pending",[Q("&::before",`
 background-color: var(--n-option-color-pending);
 `)]),K("selected",`
 color: var(--n-option-text-color-active);
 `,[Q("&::before",`
 background-color: var(--n-option-color-active);
 `),K("pending",[Q("&::before",`
 background-color: var(--n-option-color-active-pending);
 `)])]),K("disabled",`
 cursor: not-allowed;
 `,[Se("selected",`
 color: var(--n-option-text-color-disabled);
 `),K("selected",`
 opacity: var(--n-option-opacity-disabled);
 `)]),P("check",`
 font-size: 16px;
 position: absolute;
 right: calc(var(--n-option-padding-right) - 4px);
 top: calc(50% - 7px);
 color: var(--n-option-check-color);
 transition: color .3s var(--n-bezier);
 `,[Co({enterScale:"0.5"})])])]),jn=de({name:"InternalSelectMenu",props:Object.assign(Object.assign({},ce.props),{clsPrefix:{type:String,required:!0},scrollable:{type:Boolean,default:!0},treeMate:{type:Object,required:!0},multiple:Boolean,size:{type:String,default:"medium"},value:{type:[String,Number,Array],default:null},autoPending:Boolean,virtualScroll:{type:Boolean,default:!0},show:{type:Boolean,default:!0},labelField:{type:String,default:"label"},valueField:{type:String,default:"value"},loading:Boolean,focusable:Boolean,renderLabel:Function,renderOption:Function,nodeProps:Function,showCheckmark:{type:Boolean,default:!0},onMousedown:Function,onScroll:Function,onFocus:Function,onBlur:Function,onKeyup:Function,onKeydown:Function,onTabOut:Function,onMouseenter:Function,onMouseleave:Function,onResize:Function,resetMenuOnOptionsChange:{type:Boolean,default:!0},inlineThemeDisabled:Boolean,onToggle:Function}),setup(e){const t=ce("InternalSelectMenu","-internal-select-menu",Wn,zo,e,J(e,"clsPrefix")),n=$(null),c=$(null),i=$(null),f=_(()=>e.treeMate.getFlattenedNodes()),d=_(()=>tn(f.value)),r=$(null);function m(){const{treeMate:a}=e;let v=null;const{value:L}=e;L===null?v=a.getFirstAvailableNode():(e.multiple?v=a.getNode((L||[])[(L||[]).length-1]):v=a.getNode(L),(!v||v.disabled)&&(v=a.getFirstAvailableNode())),q(v||null)}function y(){const{value:a}=r;a&&!e.treeMate.getNode(a.key)&&(r.value=null)}let g;Fe(()=>e.show,a=>{a?g=Fe(()=>e.treeMate,()=>{e.resetMenuOnOptionsChange?(e.autoPending?m():y(),ro(D)):y()},{immediate:!0}):g==null||g()},{immediate:!0}),bo(()=>{g==null||g()});const C=_(()=>Rn(t.value.self[V("optionHeight",e.size)])),S=_(()=>Ye(t.value.self[V("padding",e.size)])),b=_(()=>e.multiple&&Array.isArray(e.value)?new Set(e.value):new Set),u=_(()=>{const a=f.value;return a&&a.length===0});function z(a){const{onToggle:v}=e;v&&v(a)}function O(a){const{onScroll:v}=e;v&&v(a)}function x(a){var v;(v=i.value)===null||v===void 0||v.sync(),O(a)}function w(){var a;(a=i.value)===null||a===void 0||a.sync()}function A(){const{value:a}=r;return a||null}function W(a,v){v.disabled||q(v,!1)}function j(a,v){v.disabled||z(v)}function E(a){var v;Ne(a,"action")||(v=e.onKeyup)===null||v===void 0||v.call(e,a)}function H(a){var v;Ne(a,"action")||(v=e.onKeydown)===null||v===void 0||v.call(e,a)}function U(a){var v;(v=e.onMousedown)===null||v===void 0||v.call(e,a),!e.focusable&&a.preventDefault()}function X(){const{value:a}=r;a&&q(a.getNext({loop:!0}),!0)}function Z(){const{value:a}=r;a&&q(a.getPrev({loop:!0}),!0)}function q(a,v=!1){r.value=a,v&&D()}function D(){var a,v;const L=r.value;if(!L)return;const re=d.value(L.key);re!==null&&(e.virtualScroll?(a=c.value)===null||a===void 0||a.scrollTo({index:re}):(v=i.value)===null||v===void 0||v.scrollTo({index:re,elSize:C.value}))}function ne(a){var v,L;!((v=n.value)===null||v===void 0)&&v.contains(a.target)&&((L=e.onFocus)===null||L===void 0||L.call(e,a))}function fe(a){var v,L;!((v=n.value)===null||v===void 0)&&v.contains(a.relatedTarget)||(L=e.onBlur)===null||L===void 0||L.call(e,a)}oo(so,{handleOptionMouseEnter:W,handleOptionClick:j,valueSetRef:b,pendingTmNodeRef:r,nodePropsRef:J(e,"nodeProps"),showCheckmarkRef:J(e,"showCheckmark"),multipleRef:J(e,"multiple"),valueRef:J(e,"value"),renderLabelRef:J(e,"renderLabel"),renderOptionRef:J(e,"renderOption"),labelFieldRef:J(e,"labelField"),valueFieldRef:J(e,"valueField")}),oo(yn,n),Ve(()=>{const{value:a}=i;a&&a.sync()});const ue=_(()=>{const{size:a}=e,{common:{cubicBezierEaseInOut:v},self:{height:L,borderRadius:re,color:ve,groupHeaderTextColor:me,actionDividerColor:Ce,optionTextColorPressed:ge,optionTextColor:he,optionTextColorDisabled:le,optionTextColorActive:Y,optionOpacityDisabled:pe,optionCheckColor:se,actionTextColor:Re,optionColorPending:xe,optionColorActive:ye,loadingColor:Pe,loadingSize:Me,optionColorActivePending:Te,[V("optionFontSize",a)]:ze,[V("optionHeight",a)]:ke,[V("optionPadding",a)]:oe}}=t.value;return{"--n-height":L,"--n-action-divider-color":Ce,"--n-action-text-color":Re,"--n-bezier":v,"--n-border-radius":re,"--n-color":ve,"--n-option-font-size":ze,"--n-group-header-text-color":me,"--n-option-check-color":se,"--n-option-color-pending":xe,"--n-option-color-active":ye,"--n-option-color-active-pending":Te,"--n-option-height":ke,"--n-option-opacity-disabled":pe,"--n-option-text-color":he,"--n-option-text-color-active":Y,"--n-option-text-color-disabled":le,"--n-option-text-color-pressed":ge,"--n-option-padding":oe,"--n-option-padding-left":Ye(oe,"left"),"--n-option-padding-right":Ye(oe,"right"),"--n-loading-color":Pe,"--n-loading-size":Me}}),{inlineThemeDisabled:te}=e,ee=te?$e("internal-select-menu",_(()=>e.size[0]),ue,e):void 0,ae={selfRef:n,next:X,prev:Z,getPendingTmNode:A};return wo(n,e.onResize),Object.assign({mergedTheme:t,virtualListRef:c,scrollbarRef:i,itemSize:C,padding:S,flattenedNodes:f,empty:u,virtualListContainer(){const{value:a}=c;return a==null?void 0:a.listElRef},virtualListContent(){const{value:a}=c;return a==null?void 0:a.itemsElRef},doScroll:O,handleFocusin:ne,handleFocusout:fe,handleKeyUp:E,handleKeyDown:H,handleMouseDown:U,handleVirtualListResize:w,handleVirtualListScroll:x,cssVars:te?void 0:ue,themeClass:ee==null?void 0:ee.themeClass,onRender:ee==null?void 0:ee.onRender},ae)},render(){const{$slots:e,virtualScroll:t,clsPrefix:n,mergedTheme:c,themeClass:i,onRender:f}=this;return f==null||f(),l("div",{ref:"selfRef",tabindex:this.focusable?0:-1,class:[`${n}-base-select-menu`,i,this.multiple&&`${n}-base-select-menu--multiple`],style:this.cssVars,onFocusin:this.handleFocusin,onFocusout:this.handleFocusout,onKeyup:this.handleKeyUp,onKeydown:this.handleKeyDown,onMousedown:this.handleMouseDown,onMouseenter:this.onMouseenter,onMouseleave:this.onMouseleave},this.loading?l("div",{class:`${n}-base-select-menu__loading`},l(ln,{clsPrefix:n,strokeWidth:20})):this.empty?l("div",{class:`${n}-base-select-menu__empty`,"data-empty":!0},nn(e.empty,()=>[l(Ln,{theme:c.peers.Empty,themeOverrides:c.peerOverrides.Empty})])):l(vn,{ref:"scrollbarRef",theme:c.peers.Scrollbar,themeOverrides:c.peerOverrides.Scrollbar,scrollable:this.scrollable,container:t?this.virtualListContainer:void 0,content:t?this.virtualListContent:void 0,onScroll:t?void 0:this.doScroll},{default:()=>t?l(kn,{ref:"virtualListRef",class:`${n}-virtual-list`,items:this.flattenedNodes,itemSize:this.itemSize,showScrollbar:!1,paddingTop:this.padding.top,paddingBottom:this.padding.bottom,onResize:this.handleVirtualListResize,onScroll:this.handleVirtualListScroll,itemResizable:!0},{default:({item:d})=>d.isGroup?l(po,{key:d.key,clsPrefix:n,tmNode:d}):d.ignored?null:l(go,{clsPrefix:n,key:d.key,tmNode:d})}):l("div",{class:`${n}-base-select-menu-option-wrapper`,style:{paddingTop:this.padding.top,paddingBottom:this.padding.bottom}},this.flattenedNodes.map(d=>d.isGroup?l(po,{key:d.key,clsPrefix:n,tmNode:d}):l(go,{clsPrefix:n,key:d.key,tmNode:d})))}),no(e.action,d=>d&&[l("div",{class:`${n}-base-select-menu__action`,"data-action":!0,key:"action"},d),l(On,{onFocus:this.onTabOut,key:"focus-detector"})]))}}),Kn={closeIconSizeTiny:"12px",closeIconSizeSmall:"12px",closeIconSizeMedium:"14px",closeIconSizeLarge:"14px",closeSizeTiny:"16px",closeSizeSmall:"16px",closeSizeMedium:"18px",closeSizeLarge:"18px",padding:"0 7px",closeMargin:"0 0 0 4px",closeMarginRtl:"0 4px 0 0"},Un=e=>{const{textColor2:t,primaryColorHover:n,primaryColorPressed:c,primaryColor:i,infoColor:f,successColor:d,warningColor:r,errorColor:m,baseColor:y,borderColor:g,opacityDisabled:C,tagColor:S,closeIconColor:b,closeIconColorHover:u,closeIconColorPressed:z,borderRadiusSmall:O,fontSizeMini:x,fontSizeTiny:w,fontSizeSmall:A,fontSizeMedium:W,heightMini:j,heightTiny:E,heightSmall:H,heightMedium:U,closeColorHover:X,closeColorPressed:Z,buttonColor2Hover:q,buttonColor2Pressed:D,fontWeightStrong:ne}=e;return Object.assign(Object.assign({},Kn),{closeBorderRadius:O,heightTiny:j,heightSmall:E,heightMedium:H,heightLarge:U,borderRadius:O,opacityDisabled:C,fontSizeTiny:x,fontSizeSmall:w,fontSizeMedium:A,fontSizeLarge:W,fontWeightStrong:ne,textColorCheckable:t,textColorHoverCheckable:t,textColorPressedCheckable:t,textColorChecked:y,colorCheckable:"#0000",colorHoverCheckable:q,colorPressedCheckable:D,colorChecked:i,colorCheckedHover:n,colorCheckedPressed:c,border:`1px solid ${g}`,textColor:t,color:S,colorBordered:"rgb(250, 250, 252)",closeIconColor:b,closeIconColorHover:u,closeIconColorPressed:z,closeColorHover:X,closeColorPressed:Z,borderPrimary:`1px solid ${B(i,{alpha:.3})}`,textColorPrimary:i,colorPrimary:B(i,{alpha:.12}),colorBorderedPrimary:B(i,{alpha:.1}),closeIconColorPrimary:i,closeIconColorHoverPrimary:i,closeIconColorPressedPrimary:i,closeColorHoverPrimary:B(i,{alpha:.12}),closeColorPressedPrimary:B(i,{alpha:.18}),borderInfo:`1px solid ${B(f,{alpha:.3})}`,textColorInfo:f,colorInfo:B(f,{alpha:.12}),colorBorderedInfo:B(f,{alpha:.1}),closeIconColorInfo:f,closeIconColorHoverInfo:f,closeIconColorPressedInfo:f,closeColorHoverInfo:B(f,{alpha:.12}),closeColorPressedInfo:B(f,{alpha:.18}),borderSuccess:`1px solid ${B(d,{alpha:.3})}`,textColorSuccess:d,colorSuccess:B(d,{alpha:.12}),colorBorderedSuccess:B(d,{alpha:.1}),closeIconColorSuccess:d,closeIconColorHoverSuccess:d,closeIconColorPressedSuccess:d,closeColorHoverSuccess:B(d,{alpha:.12}),closeColorPressedSuccess:B(d,{alpha:.18}),borderWarning:`1px solid ${B(r,{alpha:.35})}`,textColorWarning:r,colorWarning:B(r,{alpha:.15}),colorBorderedWarning:B(r,{alpha:.12}),closeIconColorWarning:r,closeIconColorHoverWarning:r,closeIconColorPressedWarning:r,closeColorHoverWarning:B(r,{alpha:.12}),closeColorPressedWarning:B(r,{alpha:.18}),borderError:`1px solid ${B(m,{alpha:.23})}`,textColorError:m,colorError:B(m,{alpha:.1}),colorBorderedError:B(m,{alpha:.08}),closeIconColorError:m,closeIconColorHoverError:m,closeIconColorPressedError:m,closeColorHoverError:B(m,{alpha:.12}),closeColorPressedError:B(m,{alpha:.18})})},qn={name:"Tag",common:Ie,self:Un},Gn=qn,Zn={color:Object,type:{type:String,default:"default"},round:Boolean,size:{type:String,default:"medium"},closable:Boolean,disabled:{type:Boolean,default:void 0}},Jn=T("tag",`
 white-space: nowrap;
 position: relative;
 box-sizing: border-box;
 cursor: default;
 display: inline-flex;
 align-items: center;
 flex-wrap: nowrap;
 padding: var(--n-padding);
 border-radius: var(--n-border-radius);
 color: var(--n-text-color);
 background-color: var(--n-color);
 transition: 
 border-color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier),
 opacity .3s var(--n-bezier);
 line-height: 1;
 height: var(--n-height);
 font-size: var(--n-font-size);
`,[K("strong",`
 font-weight: var(--n-font-weight-strong);
 `),P("border",`
 pointer-events: none;
 position: absolute;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 border-radius: inherit;
 border: var(--n-border);
 transition: border-color .3s var(--n-bezier);
 `),P("icon",`
 display: flex;
 margin: 0 4px 0 0;
 color: var(--n-text-color);
 transition: color .3s var(--n-bezier);
 font-size: var(--n-avatar-size-override);
 `),P("avatar",`
 display: flex;
 margin: 0 6px 0 0;
 `),P("close",`
 margin: var(--n-close-margin);
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 `),K("round",`
 padding: 0 calc(var(--n-height) / 3);
 border-radius: calc(var(--n-height) / 2);
 `,[P("icon",`
 margin: 0 4px 0 calc((var(--n-height) - 8px) / -2);
 `),P("avatar",`
 margin: 0 6px 0 calc((var(--n-height) - 8px) / -2);
 `),K("closable",`
 padding: 0 calc(var(--n-height) / 4) 0 calc(var(--n-height) / 3);
 `)]),K("icon, avatar",[K("round",`
 padding: 0 calc(var(--n-height) / 3) 0 calc(var(--n-height) / 2);
 `)]),K("disabled",`
 cursor: not-allowed !important;
 opacity: var(--n-opacity-disabled);
 `),K("checkable",`
 cursor: pointer;
 box-shadow: none;
 color: var(--n-text-color-checkable);
 background-color: var(--n-color-checkable);
 `,[Se("disabled",[Q("&:hover","background-color: var(--n-color-hover-checkable);",[Se("checked","color: var(--n-text-color-hover-checkable);")]),Q("&:active","background-color: var(--n-color-pressed-checkable);",[Se("checked","color: var(--n-text-color-pressed-checkable);")])]),K("checked",`
 color: var(--n-text-color-checked);
 background-color: var(--n-color-checked);
 `,[Se("disabled",[Q("&:hover","background-color: var(--n-color-checked-hover);"),Q("&:active","background-color: var(--n-color-checked-pressed);")])])])]),Yn=Object.assign(Object.assign(Object.assign({},ce.props),Zn),{bordered:{type:Boolean,default:void 0},checked:Boolean,checkable:Boolean,strong:Boolean,triggerClickOnClose:Boolean,onClose:[Array,Function],onMouseenter:Function,onMouseleave:Function,"onUpdate:checked":Function,onUpdateChecked:Function,internalCloseFocusable:{type:Boolean,default:!0},internalCloseIsButtonTag:{type:Boolean,default:!0},onCheckedChange:Function}),Qn=on("n-tag"),Xe=de({name:"Tag",props:Yn,setup(e){const t=$(null),{mergedBorderedRef:n,mergedClsPrefixRef:c,inlineThemeDisabled:i,mergedRtlRef:f}=io(e),d=ce("Tag","-tag",Jn,Gn,e,c);oo(Qn,{roundRef:J(e,"round")});function r(b){if(!e.disabled&&e.checkable){const{checked:u,onCheckedChange:z,onUpdateChecked:O,"onUpdate:checked":x}=e;O&&O(!u),x&&x(!u),z&&z(!u)}}function m(b){if(e.triggerClickOnClose||b.stopPropagation(),!e.disabled){const{onClose:u}=e;u&&ie(u,b)}}const y={setTextContent(b){const{value:u}=t;u&&(u.textContent=b)}},g=bn("Tag",f,c),C=_(()=>{const{type:b,size:u,color:{color:z,textColor:O}={}}=e,{common:{cubicBezierEaseInOut:x},self:{padding:w,closeMargin:A,closeMarginRtl:W,borderRadius:j,opacityDisabled:E,textColorCheckable:H,textColorHoverCheckable:U,textColorPressedCheckable:X,textColorChecked:Z,colorCheckable:q,colorHoverCheckable:D,colorPressedCheckable:ne,colorChecked:fe,colorCheckedHover:ue,colorCheckedPressed:te,closeBorderRadius:ee,fontWeightStrong:ae,[V("colorBordered",b)]:a,[V("closeSize",u)]:v,[V("closeIconSize",u)]:L,[V("fontSize",u)]:re,[V("height",u)]:ve,[V("color",b)]:me,[V("textColor",b)]:Ce,[V("border",b)]:ge,[V("closeIconColor",b)]:he,[V("closeIconColorHover",b)]:le,[V("closeIconColorPressed",b)]:Y,[V("closeColorHover",b)]:pe,[V("closeColorPressed",b)]:se}}=d.value;return{"--n-font-weight-strong":ae,"--n-avatar-size-override":`calc(${ve} - 8px)`,"--n-bezier":x,"--n-border-radius":j,"--n-border":ge,"--n-close-icon-size":L,"--n-close-color-pressed":se,"--n-close-color-hover":pe,"--n-close-border-radius":ee,"--n-close-icon-color":he,"--n-close-icon-color-hover":le,"--n-close-icon-color-pressed":Y,"--n-close-icon-color-disabled":he,"--n-close-margin":A,"--n-close-margin-rtl":W,"--n-close-size":v,"--n-color":z||(n.value?a:me),"--n-color-checkable":q,"--n-color-checked":fe,"--n-color-checked-hover":ue,"--n-color-checked-pressed":te,"--n-color-hover-checkable":D,"--n-color-pressed-checkable":ne,"--n-font-size":re,"--n-height":ve,"--n-opacity-disabled":E,"--n-padding":w,"--n-text-color":O||Ce,"--n-text-color-checkable":H,"--n-text-color-checked":Z,"--n-text-color-hover-checkable":U,"--n-text-color-pressed-checkable":X}}),S=i?$e("tag",_(()=>{let b="";const{type:u,size:z,color:{color:O,textColor:x}={}}=e;return b+=u[0],b+=z[0],O&&(b+=`a${uo(O)}`),x&&(b+=`b${uo(x)}`),n.value&&(b+="c"),b}),C,e):void 0;return Object.assign(Object.assign({},y),{rtlEnabled:g,mergedClsPrefix:c,contentRef:t,mergedBordered:n,handleClick:r,handleCloseClick:m,cssVars:i?void 0:C,themeClass:S==null?void 0:S.themeClass,onRender:S==null?void 0:S.onRender})},render(){var e,t;const{mergedClsPrefix:n,rtlEnabled:c,closable:i,color:{borderColor:f}={},round:d,onRender:r,$slots:m}=this;r==null||r();const y=no(m.avatar,C=>C&&l("div",{class:`${n}-tag__avatar`},C)),g=no(m.icon,C=>C&&l("div",{class:`${n}-tag__icon`},C));return l("div",{class:[`${n}-tag`,this.themeClass,{[`${n}-tag--rtl`]:c,[`${n}-tag--strong`]:this.strong,[`${n}-tag--disabled`]:this.disabled,[`${n}-tag--checkable`]:this.checkable,[`${n}-tag--checked`]:this.checkable&&this.checked,[`${n}-tag--round`]:d,[`${n}-tag--avatar`]:y,[`${n}-tag--icon`]:g,[`${n}-tag--closable`]:i}],style:this.cssVars,onClick:this.handleClick,onMouseenter:this.onMouseenter,onMouseleave:this.onMouseleave},g||y,l("span",{class:`${n}-tag__content`,ref:"contentRef"},(t=(e=this.$slots).default)===null||t===void 0?void 0:t.call(e)),!this.checkable&&i?l(mn,{clsPrefix:n,class:`${n}-tag__close`,disabled:this.disabled,onClick:this.handleCloseClick,focusable:this.internalCloseFocusable,round:d,isButtonTag:this.internalCloseIsButtonTag,absolute:!0}):null,!this.checkable&&this.mergedBordered?l("div",{class:`${n}-tag__border`,style:{borderColor:f}}):null)}}),Xn={paddingSingle:"0 26px 0 12px",paddingMultiple:"3px 26px 0 12px",clearSize:"16px",arrowSize:"16px"},et=e=>{const{borderRadius:t,textColor2:n,textColorDisabled:c,inputColor:i,inputColorDisabled:f,primaryColor:d,primaryColorHover:r,warningColor:m,warningColorHover:y,errorColor:g,errorColorHover:C,borderColor:S,iconColor:b,iconColorDisabled:u,clearColor:z,clearColorHover:O,clearColorPressed:x,placeholderColor:w,placeholderColorDisabled:A,fontSizeTiny:W,fontSizeSmall:j,fontSizeMedium:E,fontSizeLarge:H,heightTiny:U,heightSmall:X,heightMedium:Z,heightLarge:q}=e;return Object.assign(Object.assign({},Xn),{fontSizeTiny:W,fontSizeSmall:j,fontSizeMedium:E,fontSizeLarge:H,heightTiny:U,heightSmall:X,heightMedium:Z,heightLarge:q,borderRadius:t,textColor:n,textColorDisabled:c,placeholderColor:w,placeholderColorDisabled:A,color:i,colorDisabled:f,colorActive:i,border:`1px solid ${S}`,borderHover:`1px solid ${r}`,borderActive:`1px solid ${d}`,borderFocus:`1px solid ${r}`,boxShadowHover:"none",boxShadowActive:`0 0 0 2px ${B(d,{alpha:.2})}`,boxShadowFocus:`0 0 0 2px ${B(d,{alpha:.2})}`,caretColor:d,arrowColor:b,arrowColorDisabled:u,loadingColor:d,borderWarning:`1px solid ${m}`,borderHoverWarning:`1px solid ${y}`,borderActiveWarning:`1px solid ${m}`,borderFocusWarning:`1px solid ${y}`,boxShadowHoverWarning:"none",boxShadowActiveWarning:`0 0 0 2px ${B(m,{alpha:.2})}`,boxShadowFocusWarning:`0 0 0 2px ${B(m,{alpha:.2})}`,colorActiveWarning:i,caretColorWarning:m,borderError:`1px solid ${g}`,borderHoverError:`1px solid ${C}`,borderActiveError:`1px solid ${g}`,borderFocusError:`1px solid ${C}`,boxShadowHoverError:"none",boxShadowActiveError:`0 0 0 2px ${B(g,{alpha:.2})}`,boxShadowFocusError:`0 0 0 2px ${B(g,{alpha:.2})}`,colorActiveError:i,caretColorError:g,clearColor:z,clearColorHover:O,clearColorPressed:x})},ot=ao({name:"InternalSelection",common:Ie,peers:{Popover:dn},self:et}),ko=ot,nt=Q([T("base-selection",`
 position: relative;
 z-index: auto;
 box-shadow: none;
 width: 100%;
 max-width: 100%;
 display: inline-block;
 vertical-align: bottom;
 border-radius: var(--n-border-radius);
 min-height: var(--n-height);
 line-height: 1.5;
 font-size: var(--n-font-size);
 `,[T("base-loading",`
 color: var(--n-loading-color);
 `),T("base-selection-tags","min-height: var(--n-height);"),P("border, state-border",`
 position: absolute;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 pointer-events: none;
 border: var(--n-border);
 border-radius: inherit;
 transition:
 box-shadow .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 `),P("state-border",`
 z-index: 1;
 border-color: #0000;
 `),T("base-suffix",`
 cursor: pointer;
 position: absolute;
 top: 50%;
 transform: translateY(-50%);
 right: 10px;
 `,[P("arrow",`
 font-size: var(--n-arrow-size);
 color: var(--n-arrow-color);
 transition: color .3s var(--n-bezier);
 `)]),T("base-selection-overlay",`
 display: flex;
 align-items: center;
 white-space: nowrap;
 pointer-events: none;
 position: absolute;
 top: 0;
 right: 0;
 bottom: 0;
 left: 0;
 padding: var(--n-padding-single);
 transition: color .3s var(--n-bezier);
 `,[P("wrapper",`
 flex-basis: 0;
 flex-grow: 1;
 overflow: hidden;
 text-overflow: ellipsis;
 `)]),T("base-selection-placeholder",`
 color: var(--n-placeholder-color);
 `,[P("inner",`
 max-width: 100%;
 overflow: hidden;
 `)]),T("base-selection-tags",`
 cursor: pointer;
 outline: none;
 box-sizing: border-box;
 position: relative;
 z-index: auto;
 display: flex;
 padding: var(--n-padding-multiple);
 flex-wrap: wrap;
 align-items: center;
 width: 100%;
 vertical-align: bottom;
 background-color: var(--n-color);
 border-radius: inherit;
 transition:
 color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier),
 background-color .3s var(--n-bezier);
 `),T("base-selection-label",`
 height: var(--n-height);
 display: inline-flex;
 width: 100%;
 vertical-align: bottom;
 cursor: pointer;
 outline: none;
 z-index: auto;
 box-sizing: border-box;
 position: relative;
 transition:
 color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier),
 background-color .3s var(--n-bezier);
 border-radius: inherit;
 background-color: var(--n-color);
 align-items: center;
 `,[T("base-selection-input",`
 font-size: inherit;
 line-height: inherit;
 outline: none;
 cursor: pointer;
 box-sizing: border-box;
 border:none;
 width: 100%;
 padding: var(--n-padding-single);
 background-color: #0000;
 color: var(--n-text-color);
 transition: color .3s var(--n-bezier);
 caret-color: var(--n-caret-color);
 `,[P("content",`
 text-overflow: ellipsis;
 overflow: hidden;
 white-space: nowrap; 
 `)]),P("render-label",`
 color: var(--n-text-color);
 `)]),Se("disabled",[Q("&:hover",[P("state-border",`
 box-shadow: var(--n-box-shadow-hover);
 border: var(--n-border-hover);
 `)]),K("focus",[P("state-border",`
 box-shadow: var(--n-box-shadow-focus);
 border: var(--n-border-focus);
 `)]),K("active",[P("state-border",`
 box-shadow: var(--n-box-shadow-active);
 border: var(--n-border-active);
 `),T("base-selection-label","background-color: var(--n-color-active);"),T("base-selection-tags","background-color: var(--n-color-active);")])]),K("disabled","cursor: not-allowed;",[P("arrow",`
 color: var(--n-arrow-color-disabled);
 `),T("base-selection-label",`
 cursor: not-allowed;
 background-color: var(--n-color-disabled);
 `,[T("base-selection-input",`
 cursor: not-allowed;
 color: var(--n-text-color-disabled);
 `),P("render-label",`
 color: var(--n-text-color-disabled);
 `)]),T("base-selection-tags",`
 cursor: not-allowed;
 background-color: var(--n-color-disabled);
 `),T("base-selection-placeholder",`
 cursor: not-allowed;
 color: var(--n-placeholder-color-disabled);
 `)]),T("base-selection-input-tag",`
 height: calc(var(--n-height) - 6px);
 line-height: calc(var(--n-height) - 6px);
 outline: none;
 display: none;
 position: relative;
 margin-bottom: 3px;
 max-width: 100%;
 vertical-align: bottom;
 `,[P("input",`
 font-size: inherit;
 font-family: inherit;
 min-width: 1px;
 padding: 0;
 background-color: #0000;
 outline: none;
 border: none;
 max-width: 100%;
 overflow: hidden;
 width: 1em;
 line-height: inherit;
 cursor: pointer;
 color: var(--n-text-color);
 caret-color: var(--n-caret-color);
 `),P("mirror",`
 position: absolute;
 left: 0;
 top: 0;
 white-space: pre;
 visibility: hidden;
 user-select: none;
 -webkit-user-select: none;
 opacity: 0;
 `)]),["warning","error"].map(e=>K(`${e}-status`,[P("state-border",`border: var(--n-border-${e});`),Se("disabled",[Q("&:hover",[P("state-border",`
 box-shadow: var(--n-box-shadow-hover-${e});
 border: var(--n-border-hover-${e});
 `)]),K("active",[P("state-border",`
 box-shadow: var(--n-box-shadow-active-${e});
 border: var(--n-border-active-${e});
 `),T("base-selection-label",`background-color: var(--n-color-active-${e});`),T("base-selection-tags",`background-color: var(--n-color-active-${e});`)]),K("focus",[P("state-border",`
 box-shadow: var(--n-box-shadow-focus-${e});
 border: var(--n-border-focus-${e});
 `)])])]))]),T("base-selection-popover",`
 margin-bottom: -3px;
 display: flex;
 flex-wrap: wrap;
 margin-right: -8px;
 `),T("base-selection-tag-wrapper",`
 max-width: 100%;
 display: inline-flex;
 padding: 0 7px 3px 0;
 `,[Q("&:last-child","padding-right: 0;"),T("tag",`
 font-size: 14px;
 max-width: 100%;
 `,[P("content",`
 line-height: 1.25;
 text-overflow: ellipsis;
 overflow: hidden;
 `)])])]),tt=de({name:"InternalSelection",props:Object.assign(Object.assign({},ce.props),{clsPrefix:{type:String,required:!0},bordered:{type:Boolean,default:void 0},active:Boolean,pattern:{type:String,default:""},placeholder:String,selectedOption:{type:Object,default:null},selectedOptions:{type:Array,default:null},labelField:{type:String,default:"label"},valueField:{type:String,default:"value"},multiple:Boolean,filterable:Boolean,clearable:Boolean,disabled:Boolean,size:{type:String,default:"medium"},loading:Boolean,autofocus:Boolean,showArrow:{type:Boolean,default:!0},inputProps:Object,focused:Boolean,renderTag:Function,onKeydown:Function,onClick:Function,onBlur:Function,onFocus:Function,onDeleteOption:Function,maxTagCount:[String,Number],onClear:Function,onPatternInput:Function,onPatternFocus:Function,onPatternBlur:Function,renderLabel:Function,status:String,inlineThemeDisabled:Boolean,ignoreComposition:{type:Boolean,default:!0},onResize:Function}),setup(e){const t=$(null),n=$(null),c=$(null),i=$(null),f=$(null),d=$(null),r=$(null),m=$(null),y=$(null),g=$(null),C=$(!1),S=$(!1),b=$(!1),u=ce("InternalSelection","-internal-selection",nt,ko,e,J(e,"clsPrefix")),z=_(()=>e.clearable&&!e.disabled&&(b.value||e.active)),O=_(()=>e.selectedOption?e.renderTag?e.renderTag({option:e.selectedOption,handleClose:()=>{}}):e.renderLabel?e.renderLabel(e.selectedOption,!0):Oe(e.selectedOption[e.labelField],e.selectedOption,!0):e.placeholder),x=_(()=>{const s=e.selectedOption;if(s)return s[e.labelField]}),w=_(()=>e.multiple?!!(Array.isArray(e.selectedOptions)&&e.selectedOptions.length):e.selectedOption!==null);function A(){var s;const{value:p}=t;if(p){const{value:N}=n;N&&(N.style.width=`${p.offsetWidth}px`,e.maxTagCount!=="responsive"&&((s=y.value)===null||s===void 0||s.sync()))}}function W(){const{value:s}=g;s&&(s.style.display="none")}function j(){const{value:s}=g;s&&(s.style.display="inline-block")}Fe(J(e,"active"),s=>{s||W()}),Fe(J(e,"pattern"),()=>{e.multiple&&ro(A)});function E(s){const{onFocus:p}=e;p&&p(s)}function H(s){const{onBlur:p}=e;p&&p(s)}function U(s){const{onDeleteOption:p}=e;p&&p(s)}function X(s){const{onClear:p}=e;p&&p(s)}function Z(s){const{onPatternInput:p}=e;p&&p(s)}function q(s){var p;(!s.relatedTarget||!(!((p=c.value)===null||p===void 0)&&p.contains(s.relatedTarget)))&&E(s)}function D(s){var p;!((p=c.value)===null||p===void 0)&&p.contains(s.relatedTarget)||H(s)}function ne(s){X(s)}function fe(){b.value=!0}function ue(){b.value=!1}function te(s){!e.active||!e.filterable||s.target!==n.value&&s.preventDefault()}function ee(s){U(s)}function ae(s){if(s.key==="Backspace"&&!a.value&&!e.pattern.length){const{selectedOptions:p}=e;p!=null&&p.length&&ee(p[p.length-1])}}const a=$(!1);let v=null;function L(s){const{value:p}=t;if(p){const N=s.target.value;p.textContent=N,A()}e.ignoreComposition&&a.value?v=s:Z(s)}function re(){a.value=!0}function ve(){a.value=!1,e.ignoreComposition&&Z(v),v=null}function me(s){var p;S.value=!0,(p=e.onPatternFocus)===null||p===void 0||p.call(e,s)}function Ce(s){var p;S.value=!1,(p=e.onPatternBlur)===null||p===void 0||p.call(e,s)}function ge(){var s,p;if(e.filterable)S.value=!1,(s=d.value)===null||s===void 0||s.blur(),(p=n.value)===null||p===void 0||p.blur();else if(e.multiple){const{value:N}=i;N==null||N.blur()}else{const{value:N}=f;N==null||N.blur()}}function he(){var s,p,N;e.filterable?(S.value=!1,(s=d.value)===null||s===void 0||s.focus()):e.multiple?(p=i.value)===null||p===void 0||p.focus():(N=f.value)===null||N===void 0||N.focus()}function le(){const{value:s}=n;s&&(j(),s.focus())}function Y(){const{value:s}=n;s&&s.blur()}function pe(s){const{value:p}=r;p&&p.setTextContent(`+${s}`)}function se(){const{value:s}=m;return s}function Re(){return n.value}let xe=null;function ye(){xe!==null&&window.clearTimeout(xe)}function Pe(){e.disabled||e.active||(ye(),xe=window.setTimeout(()=>{w.value&&(C.value=!0)},100))}function Me(){ye()}function Te(s){s||(ye(),C.value=!1)}Fe(w,s=>{s||(C.value=!1)}),Ve(()=>{Zo(()=>{const s=d.value;s&&(s.tabIndex=e.disabled||S.value?-1:0)})}),wo(c,e.onResize);const{inlineThemeDisabled:ze}=e,ke=_(()=>{const{size:s}=e,{common:{cubicBezierEaseInOut:p},self:{borderRadius:N,color:Be,placeholderColor:We,textColor:je,paddingSingle:Ke,paddingMultiple:Ue,caretColor:_e,colorDisabled:Ee,textColorDisabled:Ae,placeholderColorDisabled:qe,colorActive:Ge,boxShadowFocus:Le,boxShadowActive:be,boxShadowHover:o,border:h,borderFocus:k,borderHover:I,borderActive:F,arrowColor:M,arrowColorDisabled:R,loadingColor:G,colorActiveWarning:He,boxShadowFocusWarning:Ze,boxShadowActiveWarning:Fo,boxShadowHoverWarning:Ro,borderWarning:Po,borderFocusWarning:Mo,borderHoverWarning:To,borderActiveWarning:Io,colorActiveError:$o,boxShadowFocusError:Bo,boxShadowActiveError:_o,boxShadowHoverError:Eo,borderError:Ao,borderFocusError:Lo,borderHoverError:Ho,borderActiveError:No,clearColor:Do,clearColorHover:Vo,clearColorPressed:Wo,clearSize:jo,arrowSize:Ko,[V("height",s)]:Uo,[V("fontSize",s)]:qo}}=u.value;return{"--n-bezier":p,"--n-border":h,"--n-border-active":F,"--n-border-focus":k,"--n-border-hover":I,"--n-border-radius":N,"--n-box-shadow-active":be,"--n-box-shadow-focus":Le,"--n-box-shadow-hover":o,"--n-caret-color":_e,"--n-color":Be,"--n-color-active":Ge,"--n-color-disabled":Ee,"--n-font-size":qo,"--n-height":Uo,"--n-padding-single":Ke,"--n-padding-multiple":Ue,"--n-placeholder-color":We,"--n-placeholder-color-disabled":qe,"--n-text-color":je,"--n-text-color-disabled":Ae,"--n-arrow-color":M,"--n-arrow-color-disabled":R,"--n-loading-color":G,"--n-color-active-warning":He,"--n-box-shadow-focus-warning":Ze,"--n-box-shadow-active-warning":Fo,"--n-box-shadow-hover-warning":Ro,"--n-border-warning":Po,"--n-border-focus-warning":Mo,"--n-border-hover-warning":To,"--n-border-active-warning":Io,"--n-color-active-error":$o,"--n-box-shadow-focus-error":Bo,"--n-box-shadow-active-error":_o,"--n-box-shadow-hover-error":Eo,"--n-border-error":Ao,"--n-border-focus-error":Lo,"--n-border-hover-error":Ho,"--n-border-active-error":No,"--n-clear-size":jo,"--n-clear-color":Do,"--n-clear-color-hover":Vo,"--n-clear-color-pressed":Wo,"--n-arrow-size":Ko}}),oe=ze?$e("internal-selection",_(()=>e.size[0]),ke,e):void 0;return{mergedTheme:u,mergedClearable:z,patternInputFocused:S,filterablePlaceholder:O,label:x,selected:w,showTagsPanel:C,isComposing:a,counterRef:r,counterWrapperRef:m,patternInputMirrorRef:t,patternInputRef:n,selfRef:c,multipleElRef:i,singleElRef:f,patternInputWrapperRef:d,overflowRef:y,inputTagElRef:g,handleMouseDown:te,handleFocusin:q,handleClear:ne,handleMouseEnter:fe,handleMouseLeave:ue,handleDeleteOption:ee,handlePatternKeyDown:ae,handlePatternInputInput:L,handlePatternInputBlur:Ce,handlePatternInputFocus:me,handleMouseEnterCounter:Pe,handleMouseLeaveCounter:Me,handleFocusout:D,handleCompositionEnd:ve,handleCompositionStart:re,onPopoverUpdateShow:Te,focus:he,focusInput:le,blur:ge,blurInput:Y,updateCounter:pe,getCounter:se,getTail:Re,renderLabel:e.renderLabel,cssVars:ze?void 0:ke,themeClass:oe==null?void 0:oe.themeClass,onRender:oe==null?void 0:oe.onRender}},render(){const{status:e,multiple:t,size:n,disabled:c,filterable:i,maxTagCount:f,bordered:d,clsPrefix:r,onRender:m,renderTag:y,renderLabel:g}=this;m==null||m();const C=f==="responsive",S=typeof f=="number",b=C||S,u=l(gn,null,{default:()=>l(hn,{clsPrefix:r,loading:this.loading,showArrow:this.showArrow,showClear:this.mergedClearable&&this.selected,onClear:this.handleClear},{default:()=>{var O,x;return(x=(O=this.$slots).arrow)===null||x===void 0?void 0:x.call(O)}})});let z;if(t){const{labelField:O}=this,x=D=>l("div",{class:`${r}-base-selection-tag-wrapper`,key:D.value},y?y({option:D,handleClose:()=>this.handleDeleteOption(D)}):l(Xe,{size:n,closable:!D.disabled,disabled:c,onClose:()=>this.handleDeleteOption(D),internalCloseIsButtonTag:!1,internalCloseFocusable:!1},{default:()=>g?g(D,!0):Oe(D[O],D,!0)})),w=()=>(S?this.selectedOptions.slice(0,f):this.selectedOptions).map(x),A=i?l("div",{class:`${r}-base-selection-input-tag`,ref:"inputTagElRef",key:"__input-tag__"},l("input",Object.assign({},this.inputProps,{ref:"patternInputRef",tabindex:-1,disabled:c,value:this.pattern,autofocus:this.autofocus,class:`${r}-base-selection-input-tag__input`,onBlur:this.handlePatternInputBlur,onFocus:this.handlePatternInputFocus,onKeydown:this.handlePatternKeyDown,onInput:this.handlePatternInputInput,onCompositionstart:this.handleCompositionStart,onCompositionend:this.handleCompositionEnd})),l("span",{ref:"patternInputMirrorRef",class:`${r}-base-selection-input-tag__mirror`},this.pattern)):null,W=C?()=>l("div",{class:`${r}-base-selection-tag-wrapper`,ref:"counterWrapperRef"},l(Xe,{size:n,ref:"counterRef",onMouseenter:this.handleMouseEnterCounter,onMouseleave:this.handleMouseLeaveCounter,disabled:c})):void 0;let j;if(S){const D=this.selectedOptions.length-f;D>0&&(j=l("div",{class:`${r}-base-selection-tag-wrapper`,key:"__counter__"},l(Xe,{size:n,ref:"counterRef",onMouseenter:this.handleMouseEnterCounter,disabled:c},{default:()=>`+${D}`})))}const E=C?i?l(vo,{ref:"overflowRef",updateCounter:this.updateCounter,getCounter:this.getCounter,getTail:this.getTail,style:{width:"100%",display:"flex",overflow:"hidden"}},{default:w,counter:W,tail:()=>A}):l(vo,{ref:"overflowRef",updateCounter:this.updateCounter,getCounter:this.getCounter,style:{width:"100%",display:"flex",overflow:"hidden"}},{default:w,counter:W}):S?w().concat(j):w(),H=b?()=>l("div",{class:`${r}-base-selection-popover`},C?w():this.selectedOptions.map(x)):void 0,U=b?{show:this.showTagsPanel,trigger:"hover",overlap:!0,placement:"top",width:"trigger",onUpdateShow:this.onPopoverUpdateShow,theme:this.mergedTheme.peers.Popover,themeOverrides:this.mergedTheme.peerOverrides.Popover}:null,Z=(this.selected?!1:this.active?!this.pattern&&!this.isComposing:!0)?l("div",{class:`${r}-base-selection-placeholder ${r}-base-selection-overlay`},l("div",{class:`${r}-base-selection-placeholder__inner`},this.placeholder)):null,q=i?l("div",{ref:"patternInputWrapperRef",class:`${r}-base-selection-tags`},E,C?null:A,u):l("div",{ref:"multipleElRef",class:`${r}-base-selection-tags`,tabindex:c?void 0:0},E,u);z=l(Jo,null,b?l(un,Object.assign({},U,{scrollable:!0,style:"max-height: calc(var(--v-target-height) * 6.6);"}),{trigger:()=>q,default:H}):q,Z)}else if(i){const O=this.pattern||this.isComposing,x=this.active?!O:!this.selected,w=this.active?!1:this.selected;z=l("div",{ref:"patternInputWrapperRef",class:`${r}-base-selection-label`},l("input",Object.assign({},this.inputProps,{ref:"patternInputRef",class:`${r}-base-selection-input`,value:this.active?this.pattern:"",placeholder:"",readonly:c,disabled:c,tabindex:-1,autofocus:this.autofocus,onFocus:this.handlePatternInputFocus,onBlur:this.handlePatternInputBlur,onInput:this.handlePatternInputInput,onCompositionstart:this.handleCompositionStart,onCompositionend:this.handleCompositionEnd})),w?l("div",{class:`${r}-base-selection-label__render-label ${r}-base-selection-overlay`,key:"input"},l("div",{class:`${r}-base-selection-overlay__wrapper`},y?y({option:this.selectedOption,handleClose:()=>{}}):g?g(this.selectedOption,!0):Oe(this.label,this.selectedOption,!0))):null,x?l("div",{class:`${r}-base-selection-placeholder ${r}-base-selection-overlay`,key:"placeholder"},l("div",{class:`${r}-base-selection-overlay__wrapper`},this.filterablePlaceholder)):null,u)}else z=l("div",{ref:"singleElRef",class:`${r}-base-selection-label`,tabindex:this.disabled?void 0:0},this.label!==void 0?l("div",{class:`${r}-base-selection-input`,title:Pn(this.label),key:"input"},l("div",{class:`${r}-base-selection-input__content`},y?y({option:this.selectedOption,handleClose:()=>{}}):g?g(this.selectedOption,!0):Oe(this.label,this.selectedOption,!0))):l("div",{class:`${r}-base-selection-placeholder ${r}-base-selection-overlay`,key:"placeholder"},l("div",{class:`${r}-base-selection-placeholder__inner`},this.placeholder)),u);return l("div",{ref:"selfRef",class:[`${r}-base-selection`,this.themeClass,e&&`${r}-base-selection--${e}-status`,{[`${r}-base-selection--active`]:this.active,[`${r}-base-selection--selected`]:this.selected||this.active&&this.pattern,[`${r}-base-selection--disabled`]:this.disabled,[`${r}-base-selection--multiple`]:this.multiple,[`${r}-base-selection--focus`]:this.focused}],style:this.cssVars,onClick:this.onClick,onMouseenter:this.handleMouseEnter,onMouseleave:this.handleMouseLeave,onKeydown:this.onKeydown,onFocusin:this.handleFocusin,onFocusout:this.handleFocusout,onMousedown:this.handleMouseDown},z,d?l("div",{class:`${r}-base-selection__border`}):null,d?l("div",{class:`${r}-base-selection__state-border`}):null)}});function De(e){return e.type==="group"}function Oo(e){return e.type==="ignored"}function eo(e,t){try{return!!(1+t.toString().toLowerCase().indexOf(e.trim().toLowerCase()))}catch(n){return!1}}function rt(e,t){return{getIsGroup:De,getIgnored:Oo,getKey(c){return De(c)?c.name||c.key||"key-required":c[e]},getChildren(c){return c[t]}}}function lt(e,t,n,c){if(!t)return e;function i(f){if(!Array.isArray(f))return[];const d=[];for(const r of f)if(De(r)){const m=i(r[c]);m.length&&d.push(Object.assign({},r,{[c]:m}))}else{if(Oo(r))continue;t(n,r)&&d.push(r)}return d}return i(e)}function it(e,t,n){const c=new Map;return e.forEach(i=>{De(i)?i[n].forEach(f=>{c.set(f[t],f)}):c.set(i[t],i)}),c}function at(e){const{boxShadow2:t}=e;return{menuBoxShadow:t}}const st=ao({name:"Select",common:Ie,peers:{InternalSelection:ko,InternalSelectMenu:zo},self:at}),ct=st,dt=Q([T("select",`
 z-index: auto;
 outline: none;
 width: 100%;
 position: relative;
 `),T("select-menu",`
 margin: 4px 0;
 box-shadow: var(--n-menu-box-shadow);
 `,[Co({originalTransition:"background-color .3s var(--n-bezier), box-shadow .3s var(--n-bezier)"})])]),ut=Object.assign(Object.assign({},ce.props),{to:to.propTo,bordered:{type:Boolean,default:void 0},clearable:Boolean,clearFilterAfterSelect:{type:Boolean,default:!0},options:{type:Array,default:()=>[]},defaultValue:{type:[String,Number,Array],default:null},value:[String,Number,Array],placeholder:String,menuProps:Object,multiple:Boolean,size:String,filterable:Boolean,disabled:{type:Boolean,default:void 0},remote:Boolean,loading:Boolean,filter:Function,placement:{type:String,default:"bottom-start"},widthMode:{type:String,default:"trigger"},tag:Boolean,onCreate:Function,fallbackOption:{type:[Function,Boolean],default:void 0},show:{type:Boolean,default:void 0},showArrow:{type:Boolean,default:!0},maxTagCount:[Number,String],consistentMenuWidth:{type:Boolean,default:!0},virtualScroll:{type:Boolean,default:!0},labelField:{type:String,default:"label"},valueField:{type:String,default:"value"},childrenField:{type:String,default:"children"},renderLabel:Function,renderOption:Function,renderTag:Function,"onUpdate:value":[Function,Array],inputProps:Object,nodeProps:Function,ignoreComposition:{type:Boolean,default:!0},showOnFocus:Boolean,onUpdateValue:[Function,Array],onBlur:[Function,Array],onClear:[Function,Array],onFocus:[Function,Array],onScroll:[Function,Array],onSearch:[Function,Array],onUpdateShow:[Function,Array],"onUpdate:show":[Function,Array],displayDirective:{type:String,default:"show"},resetMenuOnOptionsChange:{type:Boolean,default:!0},status:String,showCheckmark:{type:Boolean,default:!0},onChange:[Function,Array],items:Array}),Et=de({name:"Select",props:ut,setup(e){const{mergedClsPrefixRef:t,mergedBorderedRef:n,namespaceRef:c,inlineThemeDisabled:i}=io(e),f=ce("Select","-select",dt,ct,e,t),d=$(e.defaultValue),r=J(e,"value"),m=co(r,d),y=$(!1),g=$(""),C=_(()=>{const{valueField:o,childrenField:h}=e,k=rt(o,h);return rn(D.value,k)}),S=_(()=>it(Z.value,e.valueField,e.childrenField)),b=$(!1),u=co(J(e,"show"),b),z=$(null),O=$(null),x=$(null),{localeRef:w}=xo("Select"),A=_(()=>{var o;return(o=e.placeholder)!==null&&o!==void 0?o:w.value.placeholder}),W=an(e,["items","options"]),j=[],E=$([]),H=$([]),U=$(new Map),X=_(()=>{const{fallbackOption:o}=e;if(o===void 0){const{labelField:h,valueField:k}=e;return I=>({[h]:String(I),[k]:I})}return o===!1?!1:h=>Object.assign(o(h),{value:h})}),Z=_(()=>H.value.concat(E.value).concat(W.value)),q=_(()=>{const{filter:o}=e;if(o)return o;const{labelField:h,valueField:k}=e;return(I,F)=>{if(!F)return!1;const M=F[h];if(typeof M=="string")return eo(I,M);const R=F[k];return typeof R=="string"?eo(I,R):typeof R=="number"?eo(I,String(R)):!1}}),D=_(()=>{if(e.remote)return W.value;{const{value:o}=Z,{value:h}=g;return!h.length||!e.filterable?o:lt(o,q.value,h,e.childrenField)}});function ne(o){const h=e.remote,{value:k}=U,{value:I}=S,{value:F}=X,M=[];return o.forEach(R=>{if(I.has(R))M.push(I.get(R));else if(h&&k.has(R))M.push(k.get(R));else if(F){const G=F(R);G&&M.push(G)}}),M}const fe=_(()=>{if(e.multiple){const{value:o}=m;return Array.isArray(o)?ne(o):[]}return null}),ue=_(()=>{const{value:o}=m;return!e.multiple&&!Array.isArray(o)?o===null?null:ne([o])[0]||null:null}),te=sn(e),{mergedSizeRef:ee,mergedDisabledRef:ae,mergedStatusRef:a}=te;function v(o,h){const{onChange:k,"onUpdate:value":I,onUpdateValue:F}=e,{nTriggerFormChange:M,nTriggerFormInput:R}=te;k&&ie(k,o,h),F&&ie(F,o,h),I&&ie(I,o,h),d.value=o,M(),R()}function L(o){const{onBlur:h}=e,{nTriggerFormBlur:k}=te;h&&ie(h,o),k()}function re(){const{onClear:o}=e;o&&ie(o)}function ve(o){const{onFocus:h,showOnFocus:k}=e,{nTriggerFormFocus:I}=te;h&&ie(h,o),I(),k&&le()}function me(o){const{onSearch:h}=e;h&&ie(h,o)}function Ce(o){const{onScroll:h}=e;h&&ie(h,o)}function ge(){var o;const{remote:h,multiple:k}=e;if(h){const{value:I}=U;if(k){const{valueField:F}=e;(o=fe.value)===null||o===void 0||o.forEach(M=>{I.set(M[F],M)})}else{const F=ue.value;F&&I.set(F[e.valueField],F)}}}function he(o){const{onUpdateShow:h,"onUpdate:show":k}=e;h&&ie(h,o),k&&ie(k,o),b.value=o}function le(){ae.value||(he(!0),b.value=!0,e.filterable&&Ae())}function Y(){he(!1)}function pe(){g.value="",H.value=j}const se=$(!1);function Re(){e.filterable&&(se.value=!0)}function xe(){e.filterable&&(se.value=!1,u.value||pe())}function ye(){ae.value||(u.value?e.filterable?Ae():Y():le())}function Pe(o){var h,k;!((k=(h=x.value)===null||h===void 0?void 0:h.selfRef)===null||k===void 0)&&k.contains(o.relatedTarget)||(y.value=!1,L(o),Y())}function Me(o){ve(o),y.value=!0}function Te(o){y.value=!0}function ze(o){var h;!((h=z.value)===null||h===void 0)&&h.$el.contains(o.relatedTarget)||(y.value=!1,L(o),Y())}function ke(){var o;(o=z.value)===null||o===void 0||o.focus(),Y()}function oe(o){var h;u.value&&(!((h=z.value)===null||h===void 0)&&h.$el.contains(pn(o))||Y())}function s(o){if(!Array.isArray(o))return[];if(X.value)return Array.from(o);{const{remote:h}=e,{value:k}=S;if(h){const{value:I}=U;return o.filter(F=>k.has(F)||I.has(F))}else return o.filter(I=>k.has(I))}}function p(o){N(o.rawNode)}function N(o){if(ae.value)return;const{tag:h,remote:k,clearFilterAfterSelect:I,valueField:F}=e;if(h&&!k){const{value:M}=H,R=M[0]||null;if(R){const G=E.value;G.length?G.push(R):E.value=[R],H.value=j}}if(k&&U.value.set(o[F],o),e.multiple){const M=s(m.value),R=M.findIndex(G=>G===o[F]);if(~R){if(M.splice(R,1),h&&!k){const G=Be(o[F]);~G&&(E.value.splice(G,1),I&&(g.value=""))}}else M.push(o[F]),I&&(g.value="");v(M,ne(M))}else{if(h&&!k){const M=Be(o[F]);~M?E.value=[E.value[M]]:E.value=j}Ee(),Y(),v(o[F],o)}}function Be(o){return E.value.findIndex(k=>k[e.valueField]===o)}function We(o){u.value||le();const{value:h}=o.target;g.value=h;const{tag:k,remote:I}=e;if(me(h),k&&!I){if(!h){H.value=j;return}const{onCreate:F}=e,M=F?F(h):{[e.labelField]:h,[e.valueField]:h},{valueField:R}=e;W.value.some(G=>G[R]===M[R])||E.value.some(G=>G[R]===M[R])?H.value=j:H.value=[M]}}function je(o){o.stopPropagation();const{multiple:h}=e;!h&&e.filterable&&Y(),re(),h?v([],[]):v(null,null)}function Ke(o){!Ne(o,"action")&&!Ne(o,"empty")&&o.preventDefault()}function Ue(o){Ce(o)}function _e(o){var h,k,I,F,M;switch(o.key){case" ":if(e.filterable)break;o.preventDefault();case"Enter":if(!(!((h=z.value)===null||h===void 0)&&h.isComposing)){if(u.value){const R=(k=x.value)===null||k===void 0?void 0:k.getPendingTmNode();R?p(R):e.filterable||(Y(),Ee())}else if(le(),e.tag&&se.value){const R=H.value[0];if(R){const G=R[e.valueField],{value:He}=m;e.multiple&&Array.isArray(He)&&He.some(Ze=>Ze===G)||N(R)}}}o.preventDefault();break;case"ArrowUp":if(o.preventDefault(),e.loading)return;u.value&&((I=x.value)===null||I===void 0||I.prev());break;case"ArrowDown":if(o.preventDefault(),e.loading)return;u.value?(F=x.value)===null||F===void 0||F.next():le();break;case"Escape":u.value&&(Fn(o),Y()),(M=z.value)===null||M===void 0||M.focus();break}}function Ee(){var o;(o=z.value)===null||o===void 0||o.focus()}function Ae(){var o;(o=z.value)===null||o===void 0||o.focusInput()}function qe(){var o;u.value&&((o=O.value)===null||o===void 0||o.syncPosition())}ge(),Fe(J(e,"options"),ge);const Ge={focus:()=>{var o;(o=z.value)===null||o===void 0||o.focus()},blur:()=>{var o;(o=z.value)===null||o===void 0||o.blur()}},Le=_(()=>{const{self:{menuBoxShadow:o}}=f.value;return{"--n-menu-box-shadow":o}}),be=i?$e("select",void 0,Le,e):void 0;return Object.assign(Object.assign({},Ge),{mergedStatus:a,mergedClsPrefix:t,mergedBordered:n,namespace:c,treeMate:C,isMounted:cn(),triggerRef:z,menuRef:x,pattern:g,uncontrolledShow:b,mergedShow:u,adjustedTo:to(e),uncontrolledValue:d,mergedValue:m,followerRef:O,localizedPlaceholder:A,selectedOption:ue,selectedOptions:fe,mergedSize:ee,mergedDisabled:ae,focused:y,activeWithoutMenuOpen:se,inlineThemeDisabled:i,onTriggerInputFocus:Re,onTriggerInputBlur:xe,handleTriggerOrMenuResize:qe,handleMenuFocus:Te,handleMenuBlur:ze,handleMenuTabOut:ke,handleTriggerClick:ye,handleToggle:p,handleDeleteOption:N,handlePatternInput:We,handleClear:je,handleTriggerBlur:Pe,handleTriggerFocus:Me,handleKeydown:_e,handleMenuAfterLeave:pe,handleMenuClickOutside:oe,handleMenuScroll:Ue,handleMenuKeydown:_e,handleMenuMousedown:Ke,mergedTheme:f,cssVars:i?void 0:Le,themeClass:be==null?void 0:be.themeClass,onRender:be==null?void 0:be.onRender})},render(){return l("div",{class:`${this.mergedClsPrefix}-select`},l(wn,null,{default:()=>[l(Sn,null,{default:()=>l(tt,{ref:"triggerRef",inlineThemeDisabled:this.inlineThemeDisabled,status:this.mergedStatus,inputProps:this.inputProps,clsPrefix:this.mergedClsPrefix,showArrow:this.showArrow,maxTagCount:this.maxTagCount,bordered:this.mergedBordered,active:this.activeWithoutMenuOpen||this.mergedShow,pattern:this.pattern,placeholder:this.localizedPlaceholder,selectedOption:this.selectedOption,selectedOptions:this.selectedOptions,multiple:this.multiple,renderTag:this.renderTag,renderLabel:this.renderLabel,filterable:this.filterable,clearable:this.clearable,disabled:this.mergedDisabled,size:this.mergedSize,theme:this.mergedTheme.peers.InternalSelection,labelField:this.labelField,valueField:this.valueField,themeOverrides:this.mergedTheme.peerOverrides.InternalSelection,loading:this.loading,focused:this.focused,onClick:this.handleTriggerClick,onDeleteOption:this.handleDeleteOption,onPatternInput:this.handlePatternInput,onClear:this.handleClear,onBlur:this.handleTriggerBlur,onFocus:this.handleTriggerFocus,onKeydown:this.handleKeydown,onPatternBlur:this.onTriggerInputBlur,onPatternFocus:this.onTriggerInputFocus,onResize:this.handleTriggerOrMenuResize,ignoreComposition:this.ignoreComposition},{arrow:()=>{var e,t;return[(t=(e=this.$slots).arrow)===null||t===void 0?void 0:t.call(e)]}})}),l(zn,{ref:"followerRef",show:this.mergedShow,to:this.adjustedTo,teleportDisabled:this.adjustedTo===to.tdkey,containerClass:this.namespace,width:this.consistentMenuWidth?"target":void 0,minWidth:"target",placement:this.placement},{default:()=>l(mo,{name:"fade-in-scale-up-transition",appear:this.isMounted,onAfterLeave:this.handleMenuAfterLeave},{default:()=>{var e,t,n;return this.mergedShow||this.displayDirective==="show"?((e=this.onRender)===null||e===void 0||e.call(this),Yo(l(jn,Object.assign({},this.menuProps,{ref:"menuRef",onResize:this.handleTriggerOrMenuResize,inlineThemeDisabled:this.inlineThemeDisabled,virtualScroll:this.consistentMenuWidth&&this.virtualScroll,class:[`${this.mergedClsPrefix}-select-menu`,this.themeClass,(t=this.menuProps)===null||t===void 0?void 0:t.class],clsPrefix:this.mergedClsPrefix,focusable:!0,labelField:this.labelField,valueField:this.valueField,autoPending:!0,nodeProps:this.nodeProps,theme:this.mergedTheme.peers.InternalSelectMenu,themeOverrides:this.mergedTheme.peerOverrides.InternalSelectMenu,treeMate:this.treeMate,multiple:this.multiple,size:"medium",renderOption:this.renderOption,renderLabel:this.renderLabel,value:this.mergedValue,style:[(n=this.menuProps)===null||n===void 0?void 0:n.style,this.cssVars],onToggle:this.handleToggle,onScroll:this.handleMenuScroll,onFocus:this.handleMenuFocus,onBlur:this.handleMenuBlur,onKeydown:this.handleMenuKeydown,onTabOut:this.handleMenuTabOut,onMousedown:this.handleMenuMousedown,show:this.mergedShow,showCheckmark:this.showCheckmark,resetMenuOnOptionsChange:this.resetMenuOnOptionsChange}),{empty:()=>{var c,i;return[(i=(c=this.$slots).empty)===null||i===void 0?void 0:i.call(c)]},action:()=>{var c,i;return[(i=(c=this.$slots).action)===null||i===void 0?void 0:i.call(c)]}}),this.displayDirective==="show"?[[Qo,this.mergedShow],[fo,this.handleMenuClickOutside,void 0,{capture:!0}]]:[[fo,this.handleMenuClickOutside,void 0,{capture:!0}]])):null}})})]}))}});export{Ln as N,Et as a,jn as b,rt as c,So as e,zo as i,Qe as m,ct as s};
