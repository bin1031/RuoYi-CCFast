import se from"./main-482951b4.js";import{m as L,a as re}from"./use-message-ae638fc0.js";import{a as te,f as x,e as O,h as w,g as C,u as A,j as E}from"./light-75a6df3b.js";import{b as ie,N as le,a as ae}from"./browser-e13d163b.js";import{f as ce}from"./fade-in-height-expand.cssr-7c876d9a.js";import{a as de}from"./use-rtl-88cca0b6.js";import{c as p}from"./create-key-bf4384d6.js";import{a as ue}from"./use-css-vars-class-c9f799a3.js";import{r as fe}from"./render-ee62307b.js";import{N as ge}from"./Close-a0a5b730.js";import{N as ve}from"./Icon-74ad7fef.js";import{I as me,S as he,E as pe}from"./Success-0af29b74.js";import{W as Ce}from"./Warning-7f6eed2a.js";import{e as b,r as k,v as d,ao as I,O as M,L as z,ak as be,i as j,ai as xe,ep as ye,o as Ie,p as ke,w as P,l as S,m as y}from"./index-68beeb37.js";import{N as Oe}from"./FadeInExpandTransition-adfee42a.js";import{o as H}from"./omit-b0e7e098.js";import{c as N}from"./index-cad90cf4.js";import{d as we,N as Pe,a as Se,b as je,c as Le,u as Ae,e as Ee,f as Me,g as ze}from"./Modal-3fbcc4b2.js";import{k as He}from"./Popover-72892634.js";import{N as Ne,z as Re,d as _e}from"./ConfigProvider-5a3843a7.js";const Fe=Object.assign(Object.assign({},we),{onAfterEnter:Function,onAfterLeave:Function,transformOrigin:String,blockScroll:{type:Boolean,default:!0},closeOnEsc:{type:Boolean,default:!0},onEsc:Function,autoFocus:{type:Boolean,default:!0},internalStyle:[String,Object],maskClosable:{type:Boolean,default:!0},onPositiveClick:Function,onNegativeClick:Function,onClose:Function,onMaskClick:Function}),$e=b({name:"DialogEnvironment",props:Object.assign(Object.assign({},Fe),{internalKey:{type:String,required:!0},to:[String,Object],onInternalAfterLeave:{type:Function,required:!0}}),setup(r){const o=k(!0);function i(){const{onInternalAfterLeave:s,internalKey:a,onAfterLeave:g}=r;s&&s(a),g&&g()}function t(s){const{onPositiveClick:a}=r;a?Promise.resolve(a(s)).then(g=>{g!==!1&&e()}):e()}function l(s){const{onNegativeClick:a}=r;a?Promise.resolve(a(s)).then(g=>{g!==!1&&e()}):e()}function u(){const{onClose:s}=r;s?Promise.resolve(s()).then(a=>{a!==!1&&e()}):e()}function f(s){const{onMaskClick:a,maskClosable:g}=r;a&&(a(s),g&&e())}function c(){const{onEsc:s}=r;s&&s()}function e(){o.value=!1}function n(s){o.value=s}return{show:o,hide:e,handleUpdateShow:n,handleAfterLeave:i,handleCloseClick:u,handleNegativeClick:l,handlePositiveClick:t,handleMaskClick:f,handleEsc:c}},render(){const{handlePositiveClick:r,handleUpdateShow:o,handleNegativeClick:i,handleCloseClick:t,handleAfterLeave:l,handleMaskClick:u,handleEsc:f,to:c,maskClosable:e,show:n}=this;return d(je,{show:n,onUpdateShow:o,onMaskClick:u,onEsc:f,to:c,maskClosable:e,onAfterEnter:this.onAfterEnter,onAfterLeave:l,closeOnEsc:this.closeOnEsc,blockScroll:this.blockScroll,autoFocus:this.autoFocus,transformOrigin:this.transformOrigin,internalAppear:!0,internalDialog:!0},{default:()=>d(Pe,Object.assign({},He(this.$props,Se),{style:this.internalStyle,onClose:t,onNegativeClick:i,onPositiveClick:r}))})}}),Be={injectionKey:String,to:[String,Object]},Te=b({name:"DialogProvider",props:Be,setup(){const r=k([]),o={};function i(c={}){const e=N(),n=z(Object.assign(Object.assign({},c),{key:e,destroy:()=>{o[`n-dialog-${e}`].hide()}}));return r.value.push(n),n}const t=["info","success","warning","error"].map(c=>e=>i(Object.assign(Object.assign({},e),{type:c})));function l(c){const{value:e}=r;e.splice(e.findIndex(n=>n.key===c),1)}function u(){Object.values(o).forEach(c=>c.hide())}const f={create:i,destroyAll:u,info:t[0],success:t[1],warning:t[2],error:t[3]};return I(Le,f),I(Me,{clickedRef:Ae(64),clickPositionRef:Ee()}),I(ze,r),Object.assign(Object.assign({},f),{dialogList:r,dialogInstRefs:o,handleAfterLeave:l})},render(){var r,o;return d(M,null,[this.dialogList.map(i=>d($e,H(i,["destroy","style"],{internalStyle:i.style,to:this.to,ref:t=>{t===null?delete this.dialogInstRefs[`n-dialog-${i.key}`]:this.dialogInstRefs[`n-dialog-${i.key}`]=t},internalKey:i.key,onInternalAfterLeave:this.handleAfterLeave}))),(o=(r=this.$slots).default)===null||o===void 0?void 0:o.call(r)])}}),We={margin:"0 0 8px 0",padding:"10px 20px",maxWidth:"720px",minWidth:"420px",iconMargin:"0 10px 0 0",closeMargin:"0 0 0 10px",closeSize:"20px",closeIconSize:"16px",iconSize:"20px",fontSize:"14px"},Ke=r=>{const{textColor2:o,closeIconColor:i,closeIconColorHover:t,closeIconColorPressed:l,infoColor:u,successColor:f,errorColor:c,warningColor:e,popoverColor:n,boxShadow2:s,primaryColor:a,lineHeight:g,borderRadius:v,closeColorHover:m,closeColorPressed:h}=r;return Object.assign(Object.assign({},We),{closeBorderRadius:v,textColor:o,textColorInfo:o,textColorSuccess:o,textColorError:o,textColorWarning:o,textColorLoading:o,color:n,colorInfo:n,colorSuccess:n,colorError:n,colorWarning:n,colorLoading:n,boxShadow:s,boxShadowInfo:s,boxShadowSuccess:s,boxShadowError:s,boxShadowWarning:s,boxShadowLoading:s,iconColor:o,iconColorInfo:u,iconColorSuccess:f,iconColorWarning:e,iconColorError:c,iconColorLoading:a,closeColorHover:m,closeColorPressed:h,closeIconColor:i,closeIconColorHover:t,closeIconColorPressed:l,closeColorHoverInfo:m,closeColorPressedInfo:h,closeIconColorInfo:i,closeIconColorHoverInfo:t,closeIconColorPressedInfo:l,closeColorHoverSuccess:m,closeColorPressedSuccess:h,closeIconColorSuccess:i,closeIconColorHoverSuccess:t,closeIconColorPressedSuccess:l,closeColorHoverError:m,closeColorPressedError:h,closeIconColorError:i,closeIconColorHoverError:t,closeIconColorPressedError:l,closeColorHoverWarning:m,closeColorPressedWarning:h,closeIconColorWarning:i,closeIconColorHoverWarning:t,closeIconColorPressedWarning:l,closeColorHoverLoading:m,closeColorPressedLoading:h,closeIconColorLoading:i,closeIconColorHoverLoading:t,closeIconColorPressedLoading:l,loadingColor:a,lineHeight:g,borderRadius:v})},De={name:"Message",common:te,self:Ke},Ve=De,R={icon:Function,type:{type:String,default:"info"},content:[String,Number,Function],showIcon:{type:Boolean,default:!0},closable:Boolean,keepAliveOnHover:Boolean,onClose:Function,onMouseenter:Function,onMouseleave:Function},qe=x([O("message-wrapper",`
 margin: var(--n-margin);
 z-index: 0;
 transform-origin: top center;
 display: flex;
 `,[ce({overflow:"visible",originalTransition:"transform .3s var(--n-bezier)",enterToProps:{transform:"scale(1)"},leaveToProps:{transform:"scale(0.85)"}})]),O("message",`
 box-sizing: border-box;
 display: flex;
 align-items: center;
 transition:
 color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 opacity .3s var(--n-bezier),
 transform .3s var(--n-bezier),
 margin-bottom .3s var(--n-bezier);
 padding: var(--n-padding);
 border-radius: var(--n-border-radius);
 flex-wrap: nowrap;
 overflow: hidden;
 max-width: var(--n-max-width);
 color: var(--n-text-color);
 background-color: var(--n-color);
 box-shadow: var(--n-box-shadow);
 `,[w("content",`
 display: inline-block;
 line-height: var(--n-line-height);
 font-size: var(--n-font-size);
 `),w("icon",`
 position: relative;
 margin: var(--n-icon-margin);
 height: var(--n-icon-size);
 width: var(--n-icon-size);
 font-size: var(--n-icon-size);
 flex-shrink: 0;
 `,[["default","info","success","warning","error","loading"].map(r=>C(`${r}-type`,[x("> *",`
 color: var(--n-icon-color-${r});
 transition: color .3s var(--n-bezier);
 `)])),x("> *",`
 position: absolute;
 left: 0;
 top: 0;
 right: 0;
 bottom: 0;
 `,[ie()])]),w("close",`
 margin: var(--n-close-margin);
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 flex-shrink: 0;
 `,[x("&:hover",`
 color: var(--n-close-icon-color-hover);
 `),x("&:active",`
 color: var(--n-close-icon-color-pressed);
 `)])]),O("message-container",`
 z-index: 6000;
 position: fixed;
 height: 0;
 overflow: visible;
 display: flex;
 flex-direction: column;
 align-items: center;
 `,[C("top",`
 top: 12px;
 left: 0;
 right: 0;
 `),C("top-left",`
 top: 12px;
 left: 12px;
 right: 0;
 align-items: flex-start;
 `),C("top-right",`
 top: 12px;
 left: 0;
 right: 12px;
 align-items: flex-end;
 `),C("bottom",`
 bottom: 4px;
 left: 0;
 right: 0;
 justify-content: flex-end;
 `),C("bottom-left",`
 bottom: 4px;
 left: 12px;
 right: 0;
 justify-content: flex-end;
 align-items: flex-start;
 `),C("bottom-right",`
 bottom: 4px;
 left: 0;
 right: 12px;
 justify-content: flex-end;
 align-items: flex-end;
 `)])]),Ue={info:()=>d(me,null),success:()=>d(he,null),warning:()=>d(Ce,null),error:()=>d(pe,null),default:()=>null},Ze=b({name:"Message",props:Object.assign(Object.assign({},R),{render:Function}),setup(r){const{inlineThemeDisabled:o,mergedRtlRef:i}=A(r),{props:t,mergedClsPrefixRef:l}=be(L),u=de("Message",i,l),f=E("Message","-message",qe,Ve,t,l),c=j(()=>{const{type:n}=r,{common:{cubicBezierEaseInOut:s},self:{padding:a,margin:g,maxWidth:v,iconMargin:m,closeMargin:h,closeSize:_,iconSize:F,fontSize:$,lineHeight:B,borderRadius:T,iconColorInfo:W,iconColorSuccess:K,iconColorWarning:D,iconColorError:V,iconColorLoading:q,closeIconSize:U,closeBorderRadius:Z,[p("textColor",n)]:G,[p("boxShadow",n)]:J,[p("color",n)]:Q,[p("closeColorHover",n)]:X,[p("closeColorPressed",n)]:Y,[p("closeIconColor",n)]:ee,[p("closeIconColorPressed",n)]:oe,[p("closeIconColorHover",n)]:ne}}=f.value;return{"--n-bezier":s,"--n-margin":g,"--n-padding":a,"--n-max-width":v,"--n-font-size":$,"--n-icon-margin":m,"--n-icon-size":F,"--n-close-icon-size":U,"--n-close-border-radius":Z,"--n-close-size":_,"--n-close-margin":h,"--n-text-color":G,"--n-color":Q,"--n-box-shadow":J,"--n-icon-color-info":W,"--n-icon-color-success":K,"--n-icon-color-warning":D,"--n-icon-color-error":V,"--n-icon-color-loading":q,"--n-close-color-hover":X,"--n-close-color-pressed":Y,"--n-close-icon-color":ee,"--n-close-icon-color-pressed":oe,"--n-close-icon-color-hover":ne,"--n-line-height":B,"--n-border-radius":T}}),e=o?ue("message",j(()=>r.type[0]),c,{}):void 0;return{mergedClsPrefix:l,rtlEnabled:u,messageProviderProps:t,handleClose(){var n;(n=r.onClose)===null||n===void 0||n.call(r)},cssVars:o?void 0:c,themeClass:e==null?void 0:e.themeClass,onRender:e==null?void 0:e.onRender,placement:t.placement}},render(){const{render:r,type:o,closable:i,content:t,mergedClsPrefix:l,cssVars:u,themeClass:f,onRender:c,icon:e,handleClose:n,showIcon:s}=this;c==null||c();let a;return d("div",{class:[`${l}-message-wrapper`,f],onMouseenter:this.onMouseenter,onMouseleave:this.onMouseleave,style:[{alignItems:this.placement.startsWith("top")?"flex-start":"flex-end"},u]},r?r(this.$props):d("div",{class:[`${l}-message ${l}-message--${o}-type`,this.rtlEnabled&&`${l}-message--rtl`]},(a=Ge(e,o,l))&&s?d("div",{class:`${l}-message__icon ${l}-message__icon--${o}-type`},d(le,null,{default:()=>a})):null,d("div",{class:`${l}-message__content`},fe(t)),i?d(ge,{clsPrefix:l,class:`${l}-message__close`,onClick:n,absolute:!0}):null))}});function Ge(r,o,i){if(typeof r=="function")return r();{const t=o==="loading"?d(ae,{clsPrefix:i,strokeWidth:24,scale:.85}):Ue[o]();return t?d(ve,{clsPrefix:i,key:o},{default:()=>t}):null}}const Je=b({name:"MessageEnvironment",props:Object.assign(Object.assign({},R),{duration:{type:Number,default:3e3},onAfterLeave:Function,onLeave:Function,internalKey:{type:String,required:!0},onInternalAfterLeave:Function,onHide:Function,onAfterHide:Function}),setup(r){let o=null;const i=k(!0);xe(()=>{t()});function t(){const{duration:s}=r;s&&(o=window.setTimeout(f,s))}function l(s){s.currentTarget===s.target&&o!==null&&(window.clearTimeout(o),o=null)}function u(s){s.currentTarget===s.target&&t()}function f(){const{onHide:s}=r;i.value=!1,o&&(window.clearTimeout(o),o=null),s&&s()}function c(){const{onClose:s}=r;s&&s(),f()}function e(){const{onAfterLeave:s,onInternalAfterLeave:a,onAfterHide:g,internalKey:v}=r;s&&s(),a&&a(v),g&&g()}function n(){f()}return{show:i,hide:f,handleClose:c,handleAfterLeave:e,handleMouseleave:u,handleMouseenter:l,deactivate:n}},render(){return d(Oe,{appear:!0,onAfterLeave:this.handleAfterLeave,onLeave:this.onLeave},{default:()=>[this.show?d(Ze,{content:this.content,type:this.type,icon:this.icon,showIcon:this.showIcon,closable:this.closable,onClose:this.handleClose,onMouseenter:this.keepAliveOnHover?this.handleMouseenter:void 0,onMouseleave:this.keepAliveOnHover?this.handleMouseleave:void 0}):null]})}}),Qe=Object.assign(Object.assign({},E.props),{to:[String,Object],duration:{type:Number,default:3e3},keepAliveOnHover:Boolean,max:Number,placement:{type:String,default:"top"},closable:Boolean,containerStyle:[String,Object]}),Xe=b({name:"MessageProvider",props:Qe,setup(r){const{mergedClsPrefixRef:o}=A(r),i=k([]),t=k({}),l={create(e,n){return u(e,Object.assign({type:"default"},n))},info(e,n){return u(e,Object.assign(Object.assign({},n),{type:"info"}))},success(e,n){return u(e,Object.assign(Object.assign({},n),{type:"success"}))},warning(e,n){return u(e,Object.assign(Object.assign({},n),{type:"warning"}))},error(e,n){return u(e,Object.assign(Object.assign({},n),{type:"error"}))},loading(e,n){return u(e,Object.assign(Object.assign({},n),{type:"loading"}))},destroyAll:c};I(L,{props:r,mergedClsPrefixRef:o}),I(re,l);function u(e,n){const s=N(),a=z(Object.assign(Object.assign({},n),{content:e,key:s,destroy:()=>{var v;(v=t.value[s])===null||v===void 0||v.hide()}})),{max:g}=r;return g&&i.value.length>=g&&i.value.shift(),i.value.push(a),a}function f(e){i.value.splice(i.value.findIndex(n=>n.key===e),1),delete t.value[e]}function c(){Object.values(t.value).forEach(e=>{e.hide()})}return Object.assign({mergedClsPrefix:o,messageRefs:t,messageList:i,handleAfterLeave:f},l)},render(){var r,o,i;return d(M,null,(o=(r=this.$slots).default)===null||o===void 0?void 0:o.call(r),this.messageList.length?d(ye,{to:(i=this.to)!==null&&i!==void 0?i:"body"},d("div",{class:[`${this.mergedClsPrefix}-message-container`,`${this.mergedClsPrefix}-message-container--${this.placement}`],key:"message-container",style:this.containerStyle},this.messageList.map(t=>d(Je,Object.assign({ref:l=>{l&&(this.messageRefs[t.key]=l)},internalKey:t.key,onInternalAfterLeave:this.handleAfterLeave},H(t,["destroy"],void 0),{duration:t.duration===void 0?this.duration:t.duration,keepAliveOnHover:t.keepAliveOnHover===void 0?this.keepAliveOnHover:t.keepAliveOnHover,closable:t.closable===void 0?this.closable:t.closable}))))):null)}}),xo=b({__name:"index",setup(r){const o={common:{primaryColor:"#1890ff"},Input:{borderHover:"0 0 0 2px #1890ff",borderFocus:"#1890ff"},Button:{}};return(i,t)=>(Ie(),ke(y(Te),null,{default:P(()=>[S(y(Xe),null,{default:P(()=>[S(y(Ne),{locale:y(Re),"date-locale":y(_e),"theme-overrides":o},{default:P(()=>[S(se)]),_:1},8,["locale","date-locale"])]),_:1})]),_:1}))}});export{xo as _};
