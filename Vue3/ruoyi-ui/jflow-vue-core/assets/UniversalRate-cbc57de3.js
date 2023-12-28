import{S as T}from"./SelectHelper-520011c3.js";import"./Tabs-4c2d7d9c.js";import"./RadioGroup-c39c75fb.js";import k from"./InputTheme-b25bb000.js";import"./FormTheme-11875c6e.js";import{v as h,e as N,am as E,r as M,i as y,Q as O,D as P,T as z,o as j,p as A,w as S,l as V,k as H}from"./index-68beeb37.js";import{a as D,e as K,f as g,h as b,g as w,i as W,u as Q,j as x}from"./light-75a6df3b.js";import{u as X}from"./use-form-item-65ead4e1.js";import{u as q,a as G,c as $}from"./use-css-vars-class-c9f799a3.js";import{c as J}from"./create-key-bf4384d6.js";import{c as Y}from"./color-to-class-b0332f36.js";import{N as Z}from"./Icon-74ad7fef.js";import{N as ee}from"./FormItem-67f70355.js";const te=e=>{const{railColor:n}=e;return{itemColor:n,itemColorActive:"#FFCC33",sizeSmall:"16px",sizeMedium:"20px",sizeLarge:"24px"}},oe={name:"Rate",common:D,self:te},ae=oe,ne=h("svg",{viewBox:"0 0 512 512"},h("path",{d:"M394 480a16 16 0 01-9.39-3L256 383.76 127.39 477a16 16 0 01-24.55-18.08L153 310.35 23 221.2a16 16 0 019-29.2h160.38l48.4-148.95a16 16 0 0130.44 0l48.4 149H480a16 16 0 019.05 29.2L359 310.35l50.13 148.53A16 16 0 01394 480z"})),re=K("rate",{display:"inline-flex",flexWrap:"nowrap"},[g("&:hover",[b("item",`
 transition:
 transform .1s var(--n-bezier),
 color .3s var(--n-bezier);
 `)]),b("item",`
 position: relative;
 display: flex;
 transition:
 transform .1s var(--n-bezier),
 color .3s var(--n-bezier);
 transform: scale(1);
 font-size: var(--n-item-size);
 color: var(--n-item-color);
 `,[g("&:not(:first-child)",`
 margin-left: 6px;
 `),w("active",`
 color: var(--n-item-color-active);
 `)]),W("readonly",`
 cursor: pointer;
 `,[b("item",[g("&:hover",`
 transform: scale(1.05);
 `),g("&:active",`
 transform: scale(0.96);
 `)])]),b("half",`
 display: flex;
 transition: inherit;
 position: absolute;
 top: 0;
 left: 0;
 bottom: 0;
 width: 50%;
 overflow: hidden;
 color: rgba(255, 255, 255, 0);
 `,[w("active",`
 color: var(--n-item-color-active);
 `)])]),le=Object.assign(Object.assign({},x.props),{allowHalf:Boolean,count:{type:Number,default:5},value:Number,defaultValue:{type:Number,default:null},readonly:Boolean,size:{type:[String,Number],default:"medium"},clearable:Boolean,color:String,onClear:Function,"onUpdate:value":[Function,Array],onUpdateValue:[Function,Array]}),se=N({name:"Rate",props:le,setup(e){const{mergedClsPrefixRef:n,inlineThemeDisabled:s}=Q(e),r=x("Rate","-rate",re,ae,e,n),u=E(e,"value"),m=M(e.defaultValue),i=M(null),l=X(e),c=q(u,m);function _(t){const{"onUpdate:value":o,onUpdateValue:a}=e,{nTriggerFormChange:p,nTriggerFormInput:v}=l;o&&$(o,t),a&&$(a,t),m.value=t,p(),v()}function f(t,o){return e.allowHalf?o.offsetX>=Math.floor(o.currentTarget.offsetWidth/2)?t+1:t+.5:t+1}let C=!1;function U(t,o){C||(i.value=f(t,o))}function B(){i.value=null}function F(t,o){var a;const{clearable:p}=e,v=f(t,o);p&&v===c.value?(C=!0,(a=e.onClear)===null||a===void 0||a.call(e),i.value=null,_(null)):_(v)}function L(){C=!1}const I=y(()=>{const{size:t}=e,{self:o}=r.value;return typeof t=="number"?`${t}px`:o[J("size",t)]}),R=y(()=>{const{common:{cubicBezierEaseInOut:t},self:o}=r.value,{itemColor:a,itemColorActive:p}=o,{color:v}=e;return{"--n-bezier":t,"--n-item-color":a,"--n-item-color-active":v||p,"--n-item-size":I.value}}),d=s?G("rate",y(()=>{const t=I.value,{color:o}=e;let a="";return t&&(a+=t[0]),o&&(a+=Y(o)),a}),R,e):void 0;return{mergedClsPrefix:n,mergedValue:c,hoverIndex:i,handleMouseMove:U,handleClick:F,handleMouseLeave:B,handleMouseEnterSomeStar:L,cssVars:s?void 0:R,themeClass:d==null?void 0:d.themeClass,onRender:d==null?void 0:d.onRender}},render(){const{readonly:e,hoverIndex:n,mergedValue:s,mergedClsPrefix:r,onRender:u,$slots:{default:m}}=this;return u==null||u(),h("div",{class:[`${r}-rate`,{[`${r}-rate--readonly`]:e},this.themeClass],style:this.cssVars,onMouseleave:this.handleMouseLeave},O(this.count,(i,l)=>{const c=m?m():h(Z,{clsPrefix:r},{default:()=>ne}),_=n!==null?l+1<=n:l+1<=(s||0);return h("div",{key:l,class:[`${r}-rate__item`,_&&`${r}-rate__item--active`],onClick:e?void 0:f=>{this.handleClick(l,f)},onMouseenter:this.handleMouseEnterSomeStar,onMousemove:e?void 0:f=>{this.handleMouseMove(l,f)}},c,this.allowHalf?h("div",{class:[`${r}-rate__half`,{[`${r}-rate__half--active`]:!_&&n!==null?l+.5<=n:l+.5<=(s||0)}]},c):null)}))}}),ie=N({name:"UniversalRate",components:{NFormItem:ee,SelectHelper:T,NRate:se},props:{widgetInfo:{type:Object,default:()=>{}}},setup(e){var s;return{label:M(e.widgetInfo.title),InputTheme:k,settingUrl:`../../Comm/EnOnly.htm?EnName=TS.FrmUI.ExtScore&PKVal=${(s=e.widgetInfo)==null?void 0:s.id}&s=${Math.random()}`}}});const ce={class:"item"};function ue(e,n,s,r,u,m){const i=z("n-rate"),l=z("n-form-item"),c=z("select-helper");return j(),A(c,{widget:e.widgetInfo,"setting-url":e.settingUrl},{default:S(()=>[V(l,{label:e.widgetInfo.title,"show-feedback":!1},{default:S(()=>[H("div",ce,[V(i,{color:"#1890ff"})])]),_:1},8,["label"])]),_:1},8,["widget","setting-url"])}const me=P(ie,[["render",ue],["__scopeId","data-v-aefa555e"]]),Re=Object.freeze(Object.defineProperty({__proto__:null,default:me},Symbol.toStringTag,{value:"Module"}));export{Re as _};
