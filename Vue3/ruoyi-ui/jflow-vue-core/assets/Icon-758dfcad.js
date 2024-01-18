import{u as l,d as t,i as d,e as u,c}from"./light-d3b674fa.js";import{c as f}from"./use-config-08b36347.js";import{i as h,bg as p,d as m,dO as b,a7 as g}from"./index-0aab8f33.js";function M(e,a,r){if(!a)return;const n=l(),o=h(f,null),s=()=>{const i=r.value;a.mount({id:i===void 0?e:i+e,head:!0,anchorMetaName:t,props:{bPrefix:i?`.${i}-`:void 0},ssr:n}),o!=null&&o.preflightStyleDisabled||d.mount({id:"n-global",head:!0,anchorMetaName:t,ssr:n})};n?s():p(s)}const y=u("base-icon",`
 height: 1em;
 width: 1em;
 line-height: 1em;
 text-align: center;
 display: inline-block;
 position: relative;
 fill: currentColor;
 transform: translateZ(0);
`,[c("svg",`
 height: 1em;
 width: 1em;
 `)]),P=m({name:"BaseIcon",props:{role:String,ariaLabel:String,ariaDisabled:{type:Boolean,default:void 0},ariaHidden:{type:Boolean,default:void 0},clsPrefix:{type:String,required:!0},onClick:Function,onMousedown:Function,onMouseup:Function},setup(e){M("-base-icon",y,b(e,"clsPrefix"))},render(){return g("i",{class:`${this.clsPrefix}-base-icon`,onClick:this.onClick,onMousedown:this.onMousedown,onMouseup:this.onMouseup,role:this.role,"aria-label":this.ariaLabel,"aria-hidden":this.ariaHidden,"aria-disabled":this.ariaDisabled},this.$slots)}});export{P as N,M as u};
