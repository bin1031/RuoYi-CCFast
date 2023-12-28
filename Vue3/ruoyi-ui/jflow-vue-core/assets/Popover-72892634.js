import{aY as Be,cz as Ce,eq as Fe,aZ as Me,e as ie,r as F,ai as ke,an as ve,bd as pe,v as m,O as me,ak as Re,al as ge,i as K,aJ as Ie,am as q,ao as J,a0 as Oe,bt as Ae,aI as be,aX as ze,q as _e}from"./index-68beeb37.js";import{e as le,p as Pe,f as je,m as Ne,u as Z,d as De,z as He,c as Le,V as Ve}from"./Follower-8a9a758a.js";import{a as We,f as A,e as R,i as Q,h as ee,g as G,w as Ke,u as Ue,j as se}from"./light-75a6df3b.js";import{b as Xe}from"./_baseEach-cc793c18.js";import{a as Y,o as U,g as ae,X as qe}from"./Scrollbar-6a26a06f.js";import{f as te}from"./format-length-c9d165c6.js";import{w as de,a as Je,i as ce,b as oe,u as Ye,c as X}from"./use-css-vars-class-c9f799a3.js";import{c as Ze}from"./index-cad90cf4.js";import{i as Ge}from"./use-is-mounted-59b73c73.js";import{u as ue}from"./use-rtl-88cca0b6.js";import{u as Qe}from"./use-compitable-e87779eb.js";import{f as et}from"./flatten-e20c14f6.js";function tt(e,t){var o=-1,n=Be(e)?Array(e.length):[];return Xe(e,function(l,a,h){n[++o]=t(l,a,h)}),n}function ot(e,t){var o=Ce(e)?Fe:tt;return o(e,Me(t))}function nt(e,t=[],o){const n={};return t.forEach(l=>{n[l]=e[l]}),Object.assign(n,o)}function fe(e,t="default",o=void 0){const n=e[t];if(!n)return de("getFirstSlotVNode",`slot[${t}] is empty`),null;const l=et(n(o));return l.length===1?l[0]:(de("getFirstSlotVNode",`slot[${t}] should have exactly one child`),null)}let ne;function rt(){return ne===void 0&&(ne=navigator.userAgent.includes("Node.js")||navigator.userAgent.includes("jsdom")),ne}const N="@@mmoContext",at={mounted(e,{value:t}){e[N]={handler:void 0},typeof t=="function"&&(e[N].handler=t,Y("mousemoveoutside",e,t))},updated(e,{value:t}){const o=e[N];typeof t=="function"?o.handler?o.handler!==t&&(U("mousemoveoutside",e,o.handler),o.handler=t,Y("mousemoveoutside",e,t)):(e[N].handler=t,Y("mousemoveoutside",e,t)):o.handler&&(U("mousemoveoutside",e,o.handler),o.handler=void 0)},unmounted(e){const{handler:t}=e[N];t&&U("mousemoveoutside",e,t),e[N].handler=void 0}},it=at;function he(e){return typeof e=="string"?document.querySelector(e):e()}function we(e){return e instanceof HTMLElement}function ye(e){for(let t=0;t<e.childNodes.length;t++){const o=e.childNodes[t];if(we(o)&&($e(o)||ye(o)))return!0}return!1}function Se(e){for(let t=e.childNodes.length-1;t>=0;t--){const o=e.childNodes[t];if(we(o)&&($e(o)||Se(o)))return!0}return!1}function $e(e){if(!st(e))return!1;try{e.focus({preventScroll:!0})}catch(t){}return document.activeElement===e}function st(e){if(e.tabIndex>0||e.tabIndex===0&&e.getAttribute("tabIndex")!==null)return!0;if(e.getAttribute("disabled"))return!1;switch(e.nodeName){case"A":return!!e.href&&e.rel!=="ignore";case"INPUT":return e.type!=="hidden"&&e.type!=="file";case"BUTTON":case"SELECT":case"TEXTAREA":return!0;default:return!1}}let W=[];const lt=ie({name:"FocusTrap",props:{disabled:Boolean,active:Boolean,autoFocus:{type:Boolean,default:!0},onEsc:Function,initialFocusTo:String,finalFocusTo:String,returnFocusOnDeactivated:{type:Boolean,default:!0}},setup(e){const t=Ze(),o=F(null),n=F(null);let l=!1,a=!1;const h=typeof document=="undefined"?null:document.activeElement;function i(){return W[W.length-1]===t}function c(d){var s;d.code==="Escape"&&i()&&((s=e.onEsc)===null||s===void 0||s.call(e,d))}ke(()=>{ve(()=>e.active,d=>{d?(B(),Y("keydown",document,c)):(U("keydown",document,c),l&&C())},{immediate:!0})}),pe(()=>{U("keydown",document,c),l&&C()});function w(d){if(!a&&i()){const s=g();if(s===null||s.contains(ae(d)))return;S("first")}}function g(){const d=o.value;if(d===null)return null;let s=d;for(;s=s.nextSibling,!(s===null||s instanceof Element&&s.tagName==="DIV"););return s}function B(){var d;if(!e.disabled){if(W.push(t),e.autoFocus){const{initialFocusTo:s}=e;s===void 0?S("first"):(d=he(s))===null||d===void 0||d.focus({preventScroll:!0})}l=!0,document.addEventListener("focus",w,!0)}}function C(){var d;if(e.disabled||(document.removeEventListener("focus",w,!0),W=W.filter(E=>E!==t),i()))return;const{finalFocusTo:s}=e;s!==void 0?(d=he(s))===null||d===void 0||d.focus({preventScroll:!0}):e.returnFocusOnDeactivated&&h instanceof HTMLElement&&(a=!0,h.focus({preventScroll:!0}),a=!1)}function S(d){if(i()&&e.active){const s=o.value,E=n.value;if(s!==null&&E!==null){const I=g();if(I==null||I===E){a=!0,s.focus({preventScroll:!0}),a=!1;return}a=!0;const _=d==="first"?ye(I):Se(I);a=!1,_||(a=!0,s.focus({preventScroll:!0}),a=!1)}}}function z(d){if(a)return;const s=g();s!==null&&(d.relatedTarget!==null&&s.contains(d.relatedTarget)?S("last"):S("first"))}function v(d){a||(d.relatedTarget!==null&&d.relatedTarget===o.value?S("last"):S("first"))}return{focusableStartRef:o,focusableEndRef:n,focusableStyle:"position: absolute; height: 0; width: 0;",handleStartFocus:z,handleEndFocus:v}},render(){const{default:e}=this.$slots;if(e===void 0)return null;if(this.disabled)return e();const{active:t,focusableStyle:o}=this;return m(me,null,[m("div",{"aria-hidden":"true",tabindex:t?"0":"-1",ref:"focusableStartRef",style:o,onFocus:this.handleStartFocus}),e(),m("div",{"aria-hidden":"true",style:o,ref:"focusableEndRef",tabindex:t?"0":"-1",onFocus:this.handleEndFocus})])}}),dt={space:"6px",spaceArrow:"10px",arrowOffset:"10px",arrowOffsetVertical:"10px",arrowHeight:"6px",padding:"8px 14px"},ct=e=>{const{boxShadow2:t,popoverColor:o,textColor2:n,borderRadius:l,fontSize:a,dividerColor:h}=e;return Object.assign(Object.assign({},dt),{fontSize:a,borderRadius:l,color:o,dividerColor:h,textColor:n,boxShadow:t})},ut={name:"Popover",common:We,self:ct},ft=ut,re={top:"bottom",bottom:"top",left:"right",right:"left"},b="var(--n-arrow-height) * 1.414",ht=A([R("popover",`
 transition:
 box-shadow .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 position: relative;
 font-size: var(--n-font-size);
 color: var(--n-text-color);
 box-shadow: var(--n-box-shadow);
 word-break: break-word;
 `,[A(">",[R("scrollbar",`
 height: inherit;
 max-height: inherit;
 `)]),Q("raw",`
 background-color: var(--n-color);
 border-radius: var(--n-border-radius);
 `,[Q("scrollable",[Q("show-header-or-footer","padding: var(--n-padding);")])]),ee("header",`
 padding: var(--n-padding);
 border-bottom: 1px solid var(--n-divider-color);
 transition: border-color .3s var(--n-bezier);
 `),ee("footer",`
 padding: var(--n-padding);
 border-top: 1px solid var(--n-divider-color);
 transition: border-color .3s var(--n-bezier);
 `),G("scrollable, show-header-or-footer",[ee("content",`
 padding: var(--n-padding);
 `)])]),R("popover-shared",`
 transform-origin: inherit;
 `,[R("popover-arrow-wrapper",`
 position: absolute;
 overflow: hidden;
 pointer-events: none;
 `,[R("popover-arrow",`
 transition: background-color .3s var(--n-bezier);
 position: absolute;
 display: block;
 width: calc(${b});
 height: calc(${b});
 box-shadow: 0 0 8px 0 rgba(0, 0, 0, .12);
 transform: rotate(45deg);
 background-color: var(--n-color);
 pointer-events: all;
 `)]),A("&.popover-transition-enter-from, &.popover-transition-leave-to",`
 opacity: 0;
 transform: scale(.85);
 `),A("&.popover-transition-enter-to, &.popover-transition-leave-from",`
 transform: scale(1);
 opacity: 1;
 `),A("&.popover-transition-enter-active",`
 transition:
 box-shadow .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier),
 opacity .15s var(--n-bezier-ease-out),
 transform .15s var(--n-bezier-ease-out);
 `),A("&.popover-transition-leave-active",`
 transition:
 box-shadow .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier),
 opacity .15s var(--n-bezier-ease-in),
 transform .15s var(--n-bezier-ease-in);
 `)]),T("top-start",`
 top: calc(${b} / -2);
 left: calc(${k("top-start")} - var(--v-offset-left));
 `),T("top",`
 top: calc(${b} / -2);
 transform: translateX(calc(${b} / -2)) rotate(45deg);
 left: 50%;
 `),T("top-end",`
 top: calc(${b} / -2);
 right: calc(${k("top-end")} + var(--v-offset-left));
 `),T("bottom-start",`
 bottom: calc(${b} / -2);
 left: calc(${k("bottom-start")} - var(--v-offset-left));
 `),T("bottom",`
 bottom: calc(${b} / -2);
 transform: translateX(calc(${b} / -2)) rotate(45deg);
 left: 50%;
 `),T("bottom-end",`
 bottom: calc(${b} / -2);
 right: calc(${k("bottom-end")} + var(--v-offset-left));
 `),T("left-start",`
 left: calc(${b} / -2);
 top: calc(${k("left-start")} - var(--v-offset-top));
 `),T("left",`
 left: calc(${b} / -2);
 transform: translateY(calc(${b} / -2)) rotate(45deg);
 top: 50%;
 `),T("left-end",`
 left: calc(${b} / -2);
 bottom: calc(${k("left-end")} + var(--v-offset-top));
 `),T("right-start",`
 right: calc(${b} / -2);
 top: calc(${k("right-start")} - var(--v-offset-top));
 `),T("right",`
 right: calc(${b} / -2);
 transform: translateY(calc(${b} / -2)) rotate(45deg);
 top: 50%;
 `),T("right-end",`
 right: calc(${b} / -2);
 bottom: calc(${k("right-end")} + var(--v-offset-top));
 `),...ot({top:["right-start","left-start"],right:["top-end","bottom-end"],bottom:["right-end","left-end"],left:["top-start","bottom-start"]},(e,t)=>{const o=["right","left"].includes(t),n=o?"width":"height";return e.map(l=>{const a=l.split("-")[1]==="end",i=`calc((${`var(--v-target-${n}, 0px)`} - ${b}) / 2)`,c=k(l);return A(`[v-placement="${l}"] >`,[R("popover-shared",[G("center-arrow",[R("popover-arrow",`${t}: calc(max(${i}, ${c}) ${a?"+":"-"} var(--v-offset-${o?"left":"top"}));`)])])])})})]);function k(e){return["top","bottom"].includes(e.split("-")[0])?"var(--n-arrow-offset)":"var(--n-arrow-offset-vertical)"}function T(e,t){const o=e.split("-")[0],n=["top","bottom"].includes(o)?"height: var(--n-space-arrow);":"width: var(--n-space-arrow);";return A(`[v-placement="${e}"] >`,[R("popover-shared",`
 margin-${re[o]}: var(--n-space);
 `,[G("show-arrow",`
 margin-${re[o]}: var(--n-space-arrow);
 `),G("overlap",`
 margin: 0;
 `),Ke("popover-arrow-wrapper",`
 right: 0;
 left: 0;
 top: 0;
 bottom: 0;
 ${o}: 100%;
 ${re[o]}: auto;
 ${n}
 `,[R("popover-arrow",t)])])])}const xe=Object.assign(Object.assign({},se.props),{to:Z.propTo,show:Boolean,trigger:String,showArrow:Boolean,delay:Number,duration:Number,raw:Boolean,arrowPointToCenter:Boolean,arrowStyle:[String,Object],displayDirective:String,x:Number,y:Number,flip:Boolean,overlap:Boolean,placement:String,width:[Number,String],keepAliveOnHover:Boolean,scrollable:Boolean,contentStyle:[Object,String],headerStyle:[Object,String],footerStyle:[Object,String],internalDeactivateImmediately:Boolean,animated:Boolean,onClickoutside:Function,internalTrapFocus:Boolean,internalOnAfterLeave:Function,minWidth:Number,maxWidth:Number}),vt=({arrowStyle:e,clsPrefix:t})=>m("div",{key:"__popover-arrow__",class:`${t}-popover-arrow-wrapper`},m("div",{class:`${t}-popover-arrow`,style:e})),pt=ie({name:"PopoverBody",inheritAttrs:!1,props:xe,setup(e,{slots:t,attrs:o}){const{namespaceRef:n,mergedClsPrefixRef:l,inlineThemeDisabled:a}=Ue(e),h=se("Popover","-popover",ht,ft,e,l),i=F(null),c=Re("NPopover"),w=F(null),g=F(e.show),B=F(!1);ge(()=>{const{show:u}=e;u&&!rt()&&!e.internalDeactivateImmediately&&(B.value=!0)});const C=K(()=>{const{trigger:u,onClickoutside:y}=e,$=[],{positionManuallyRef:{value:f}}=c;return f||(u==="click"&&!y&&$.push([le,_,void 0,{capture:!0}]),u==="hover"&&$.push([it,I])),y&&$.push([le,_,void 0,{capture:!0}]),(e.displayDirective==="show"||e.animated&&B.value)&&$.push([Ie,e.show]),$}),S=K(()=>{const u=e.width==="trigger"?void 0:te(e.width),y=[];u&&y.push({width:u});const{maxWidth:$,minWidth:f}=e;return $&&y.push({maxWidth:te($)}),f&&y.push({maxWidth:te(f)}),a||y.push(z.value),y}),z=K(()=>{const{common:{cubicBezierEaseInOut:u,cubicBezierEaseIn:y,cubicBezierEaseOut:$},self:{space:f,spaceArrow:L,padding:V,fontSize:O,textColor:r,dividerColor:p,color:x,boxShadow:P,borderRadius:j,arrowHeight:M,arrowOffset:Ee,arrowOffsetVertical:Te}}=h.value;return{"--n-box-shadow":P,"--n-bezier":u,"--n-bezier-ease-in":y,"--n-bezier-ease-out":$,"--n-font-size":O,"--n-text-color":r,"--n-color":x,"--n-divider-color":p,"--n-border-radius":j,"--n-arrow-height":M,"--n-arrow-offset":Ee,"--n-arrow-offset-vertical":Te,"--n-padding":V,"--n-space":f,"--n-space-arrow":L}}),v=a?Je("popover",void 0,z,e):void 0;c.setBodyInstance({syncPosition:d}),pe(()=>{c.setBodyInstance(null)}),ve(q(e,"show"),u=>{e.animated||(u?g.value=!0:g.value=!1)});function d(){var u;(u=i.value)===null||u===void 0||u.syncPosition()}function s(u){e.trigger==="hover"&&e.keepAliveOnHover&&e.show&&c.handleMouseEnter(u)}function E(u){e.trigger==="hover"&&e.keepAliveOnHover&&c.handleMouseLeave(u)}function I(u){e.trigger==="hover"&&!D().contains(ae(u))&&c.handleMouseMoveOutside(u)}function _(u){(e.trigger==="click"&&!D().contains(ae(u))||e.onClickoutside)&&c.handleClickOutside(u)}function D(){return c.getTriggerElement()}J(Pe,w),J(je,null),J(Ne,null);function H(){if(v==null||v.onRender(),!(e.displayDirective==="show"||e.show||e.animated&&B.value))return null;let y;const $=c.internalRenderBodyRef.value,{value:f}=l;if($)y=$([`${f}-popover-shared`,v==null?void 0:v.themeClass.value,e.overlap&&`${f}-popover-shared--overlap`,e.showArrow&&`${f}-popover-shared--show-arrow`,e.arrowPointToCenter&&`${f}-popover-shared--center-arrow`],w,S.value,s,E);else{const{value:L}=c.extraClassRef,{internalTrapFocus:V}=e,O=!ce(t.header)||!ce(t.footer),r=()=>{var p;const x=O?m(me,null,oe(t.header,M=>M?m("div",{class:`${f}-popover__header`,style:e.headerStyle},M):null),oe(t.default,M=>M?m("div",{class:`${f}-popover__content`,style:e.contentStyle},t):null),oe(t.footer,M=>M?m("div",{class:`${f}-popover__footer`,style:e.footerStyle},M):null)):e.scrollable?(p=t.default)===null||p===void 0?void 0:p.call(t):m("div",{class:`${f}-popover__content`,style:e.contentStyle},t),P=e.scrollable?m(qe,{contentClass:O?void 0:`${f}-popover__content`,contentStyle:O?void 0:e.contentStyle},{default:()=>x}):x,j=e.showArrow?vt({arrowStyle:e.arrowStyle,clsPrefix:f}):null;return[P,j]};y=m("div",Ae({class:[`${f}-popover`,`${f}-popover-shared`,v==null?void 0:v.themeClass.value,L.map(p=>`${f}-${p}`),{[`${f}-popover--scrollable`]:e.scrollable,[`${f}-popover--show-header-or-footer`]:O,[`${f}-popover--raw`]:e.raw,[`${f}-popover-shared--overlap`]:e.overlap,[`${f}-popover-shared--show-arrow`]:e.showArrow,[`${f}-popover-shared--center-arrow`]:e.arrowPointToCenter}],ref:w,style:S.value,onKeydown:c.handleKeydown,onMouseenter:s,onMouseleave:E},o),V?m(lt,{active:e.show,autoFocus:!0},{default:r}):r())}return be(y,C.value)}return{displayed:B,namespace:n,isMounted:c.isMountedRef,zIndex:c.zIndexRef,followerRef:i,adjustedTo:Z(e),followerEnabled:g,renderContentNode:H}},render(){return m(De,{ref:"followerRef",zIndex:this.zIndex,show:this.show,enabled:this.followerEnabled,to:this.adjustedTo,x:this.x,y:this.y,flip:this.flip,placement:this.placement,containerClass:this.namespace,overlap:this.overlap,width:this.width==="trigger"?"target":void 0,teleportDisabled:this.adjustedTo===Z.tdkey},{default:()=>this.animated?m(Oe,{name:"popover-transition",appear:this.isMounted,onEnter:()=>{this.followerEnabled=!0},onAfterLeave:()=>{var e;(e=this.internalOnAfterLeave)===null||e===void 0||e.call(this),this.followerEnabled=!1,this.displayed=!1}},{default:this.renderContentNode}):this.renderContentNode()})}}),mt=Object.keys(xe),gt={focus:["onFocus","onBlur"],click:["onClick"],hover:["onMouseenter","onMouseleave"],manual:[],nested:["onFocus","onBlur","onMouseenter","onMouseleave","onClick"]};function bt(e,t,o){gt[t].forEach(n=>{e.props?e.props=Object.assign({},e.props):e.props={};const l=e.props[n],a=o[n];l?e.props[n]=(...h)=>{l(...h),a(...h)}:e.props[n]=a})}const wt=_e("").type,yt={show:{type:Boolean,default:void 0},defaultShow:Boolean,showArrow:{type:Boolean,default:!0},trigger:{type:String,default:"hover"},delay:{type:Number,default:100},duration:{type:Number,default:100},raw:Boolean,placement:{type:String,default:"top"},x:Number,y:Number,arrowPointToCenter:Boolean,disabled:Boolean,getDisabled:Function,displayDirective:{type:String,default:"if"},arrowStyle:[String,Object],flip:{type:Boolean,default:!0},animated:{type:Boolean,default:!0},width:{type:[Number,String],default:void 0},overlap:Boolean,keepAliveOnHover:{type:Boolean,default:!0},zIndex:Number,to:Z.propTo,scrollable:Boolean,contentStyle:[Object,String],headerStyle:[Object,String],footerStyle:[Object,String],onClickoutside:Function,"onUpdate:show":[Function,Array],onUpdateShow:[Function,Array],internalDeactivateImmediately:Boolean,internalSyncTargetWithParent:Boolean,internalInheritedEventHandlers:{type:Array,default:()=>[]},internalTrapFocus:Boolean,internalExtraClass:{type:Array,default:()=>[]},onShow:[Function,Array],onHide:[Function,Array],arrow:{type:Boolean,default:void 0},minWidth:Number,maxWidth:Number},St=Object.assign(Object.assign(Object.assign({},se.props),yt),{internalOnAfterLeave:Function,internalRenderBody:Function}),At=ie({name:"Popover",inheritAttrs:!1,props:St,__popover__:!0,setup(e){const t=Ge(),o=F(null),n=K(()=>e.show),l=F(e.defaultShow),a=Ye(n,l),h=ue(()=>e.disabled?!1:a.value),i=()=>{if(e.disabled)return!0;const{getDisabled:r}=e;return!!(r!=null&&r())},c=()=>i()?!1:a.value,w=Qe(e,["arrow","showArrow"]),g=K(()=>e.overlap?!1:w.value);let B=null;const C=F(null),S=F(null),z=ue(()=>e.x!==void 0&&e.y!==void 0);function v(r){const{"onUpdate:show":p,onUpdateShow:x,onShow:P,onHide:j}=e;l.value=r,p&&X(p,r),x&&X(x,r),r&&P&&X(P,!0),r&&j&&X(j,!1)}function d(){B&&B.syncPosition()}function s(){const{value:r}=C;r&&(window.clearTimeout(r),C.value=null)}function E(){const{value:r}=S;r&&(window.clearTimeout(r),S.value=null)}function I(){const r=i();if(e.trigger==="focus"&&!r){if(c())return;v(!0)}}function _(){const r=i();if(e.trigger==="focus"&&!r){if(!c())return;v(!1)}}function D(){const r=i();if(e.trigger==="hover"&&!r){if(E(),C.value!==null||c())return;const p=()=>{v(!0),C.value=null},{delay:x}=e;x===0?p():C.value=window.setTimeout(p,x)}}function H(){const r=i();if(e.trigger==="hover"&&!r){if(s(),S.value!==null||!c())return;const p=()=>{v(!1),S.value=null},{duration:x}=e;x===0?p():S.value=window.setTimeout(p,x)}}function u(){H()}function y(r){var p;c()&&(e.trigger==="click"&&(s(),E(),v(!1)),(p=e.onClickoutside)===null||p===void 0||p.call(e,r))}function $(){if(e.trigger==="click"&&!i()){s(),E();const r=!c();v(r)}}function f(r){e.internalTrapFocus&&r.key==="Escape"&&(s(),E(),v(!1))}function L(r){l.value=r}function V(){var r;return(r=o.value)===null||r===void 0?void 0:r.targetRef}function O(r){B=r}return J("NPopover",{getTriggerElement:V,handleKeydown:f,handleMouseEnter:D,handleMouseLeave:H,handleClickOutside:y,handleMouseMoveOutside:u,setBodyInstance:O,positionManuallyRef:z,isMountedRef:t,zIndexRef:q(e,"zIndex"),extraClassRef:q(e,"internalExtraClass"),internalRenderBodyRef:q(e,"internalRenderBody")}),ge(()=>{a.value&&i()&&v(!1)}),{binderInstRef:o,positionManually:z,mergedShowConsideringDisabledProp:h,uncontrolledShow:l,mergedShowArrow:g,getMergedShow:c,setShow:L,handleClick:$,handleMouseEnter:D,handleMouseLeave:H,handleFocus:I,handleBlur:_,syncPosition:d}},render(){var e;const{positionManually:t,$slots:o}=this;let n,l=!1;if(!t&&(o.activator?n=fe(o,"activator"):n=fe(o,"trigger"),n)){n=ze(n),n=n.type===wt?m("span",[n]):n;const a={onClick:this.handleClick,onMouseenter:this.handleMouseEnter,onMouseleave:this.handleMouseLeave,onFocus:this.handleFocus,onBlur:this.handleBlur};if(!((e=n.type)===null||e===void 0)&&e.__popover__)l=!0,n.props||(n.props={internalSyncTargetWithParent:!0,internalInheritedEventHandlers:[]}),n.props.internalSyncTargetWithParent=!0,n.props.internalInheritedEventHandlers?n.props.internalInheritedEventHandlers=[a,...n.props.internalInheritedEventHandlers]:n.props.internalInheritedEventHandlers=[a];else{const{internalInheritedEventHandlers:h}=this,i=[a,...h],c={onBlur:w=>{i.forEach(g=>{g.onBlur(w)})},onFocus:w=>{i.forEach(g=>{g.onFocus(w)})},onClick:w=>{i.forEach(g=>{g.onClick(w)})},onMouseenter:w=>{i.forEach(g=>{g.onMouseenter(w)})},onMouseleave:w=>{i.forEach(g=>{g.onMouseleave(w)})}};bt(n,h?"nested":t?"manual":this.trigger,c)}}return m(Ve,{ref:"binderInstRef",syncTarget:!l,syncTargetWithParent:this.internalSyncTargetWithParent},{default:()=>{this.mergedShowConsideringDisabledProp;const a=this.getMergedShow();return[this.internalTrapFocus&&a?be(m("div",{style:{position:"fixed",inset:0}}),[[He,{enabled:a,zIndex:this.zIndex}]]):null,t?null:m(Le,null,{default:()=>n}),m(pt,nt(this.$props,mt,Object.assign(Object.assign({},this.$attrs),{showArrow:this.mergedShowArrow,show:a})),{default:()=>{var h,i;return(i=(h=this.$slots).default)===null||i===void 0?void 0:i.call(h)},header:()=>{var h,i;return(i=(h=this.$slots).header)===null||i===void 0?void 0:i.call(h)},footer:()=>{var h,i;return(i=(h=this.$slots).footer)===null||i===void 0?void 0:i.call(h)}})]}})}});export{lt as F,At as N,yt as a,fe as g,nt as k,ft as p,vt as r};
