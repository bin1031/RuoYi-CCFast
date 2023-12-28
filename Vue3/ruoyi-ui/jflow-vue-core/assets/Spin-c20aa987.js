import{e as b,i as d,v as a,a0 as z}from"./index-68beeb37.js";import{a as S,f as m,e as c,g as u,u as C,j as f}from"./light-75a6df3b.js";import{f as x}from"./Scrollbar-6a26a06f.js";import{p as k}from"./index-714b5119.js";import{c as $}from"./create-key-bf4384d6.js";import{a as T}from"./use-css-vars-class-c9f799a3.js";import{u as w}from"./use-compitable-e87779eb.js";import{a as R}from"./browser-e13d163b.js";const B=n=>{const{opacityDisabled:r,heightTiny:e,heightSmall:t,heightMedium:l,heightLarge:s,heightHuge:i,primaryColor:o,fontSize:p}=n;return{fontSize:p,textColor:o,sizeTiny:e,sizeSmall:t,sizeMedium:l,sizeLarge:s,sizeHuge:i,color:o,opacitySpinning:r}},L={name:"Spin",common:S,self:B},N=L,P=m([m("@keyframes spin-rotate",`
 from {
 transform: rotate(0);
 }
 to {
 transform: rotate(360deg);
 }
 `),c("spin-container",{position:"relative"},[c("spin-body",`
 position: absolute;
 top: 50%;
 left: 50%;
 transform: translateX(-50%) translateY(-50%);
 `,[x()])]),c("spin-body",`
 display: inline-flex;
 align-items: center;
 justify-content: center;
 flex-direction: column;
 `),c("spin",`
 display: inline-flex;
 height: var(--n-size);
 width: var(--n-size);
 font-size: var(--n-size);
 color: var(--n-color);
 `,[u("rotate",`
 animation: spin-rotate 2s linear infinite;
 `)]),c("spin-description",`
 display: inline-block;
 font-size: var(--n-font-size);
 color: var(--n-text-color);
 transition: color .3s var(--n-bezier);
 margin-top: 8px;
 `),c("spin-content",`
 opacity: 1;
 transition: opacity .3s var(--n-bezier);
 pointer-events: all;
 `,[u("spinning",`
 user-select: none;
 -webkit-user-select: none;
 pointer-events: none;
 opacity: var(--n-opacity-spinning);
 `)])]),V={small:20,medium:18,large:16},W=Object.assign(Object.assign({},f.props),{description:String,stroke:String,size:{type:[String,Number],default:"medium"},show:{type:Boolean,default:!0},strokeWidth:Number,rotate:{type:Boolean,default:!0},spinning:{type:Boolean,validator:()=>!0,default:void 0}}),K=b({name:"Spin",props:W,setup(n){const{mergedClsPrefixRef:r,inlineThemeDisabled:e}=C(n),t=f("Spin","-spin",P,N,n,r),l=d(()=>{const{size:i}=n,{common:{cubicBezierEaseInOut:o},self:p}=t.value,{opacitySpinning:h,color:g,textColor:y}=p,v=typeof i=="number"?k(i):p[$("size",i)];return{"--n-bezier":o,"--n-opacity-spinning":h,"--n-size":v,"--n-color":g,"--n-text-color":y}}),s=e?T("spin",d(()=>{const{size:i}=n;return typeof i=="number"?String(i):i[0]}),l,n):void 0;return{mergedClsPrefix:r,compitableShow:w(n,["spinning","show"]),mergedStrokeWidth:d(()=>{const{strokeWidth:i}=n;if(i!==void 0)return i;const{size:o}=n;return V[typeof o=="number"?"medium":o]}),cssVars:e?void 0:l,themeClass:s==null?void 0:s.themeClass,onRender:s==null?void 0:s.onRender}},render(){var n,r;const{$slots:e,mergedClsPrefix:t,description:l}=this,s=e.icon&&this.rotate,i=(l||e.description)&&a("div",{class:`${t}-spin-description`},l||((n=e.description)===null||n===void 0?void 0:n.call(e))),o=e.icon?a("div",{class:[`${t}-spin-body`,this.themeClass]},a("div",{class:[`${t}-spin`,s&&`${t}-spin--rotate`],style:e.default?"":this.cssVars},e.icon()),i):a("div",{class:[`${t}-spin-body`,this.themeClass]},a(R,{clsPrefix:t,style:e.default?"":this.cssVars,stroke:this.stroke,"stroke-width":this.mergedStrokeWidth,class:`${t}-spin`}),i);return(r=this.onRender)===null||r===void 0||r.call(this),e.default?a("div",{class:[`${t}-spin-container`,this.themeClass],style:this.cssVars},a("div",{class:[`${t}-spin-content`,this.compitableShow&&`${t}-spin-content--spinning`]},e),a(z,{name:"fade-in-transition"},{default:()=>this.compitableShow?o:null})):o}});export{K as N};
