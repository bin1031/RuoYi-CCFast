var p=Object.defineProperty;var w=(r,e,t)=>e in r?p(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var h=(r,e,t)=>(w(r,typeof e!="symbol"?e+"":e,t),t);var l=(r,e,t)=>new Promise((o,s)=>{var c=i=>{try{n(t.next(i))}catch(a){s(a)}},m=i=>{try{n(t.throw(i))}catch(a){s(a)}},n=i=>i.done?o(i.value):Promise.resolve(i.value).then(c,m);n((t=t.apply(r,e)).next())});import{ClassFactory as f}from"./ClassFactory-752d197b.js";import{E as d}from"./EnCfg-e31e3fdf.js";import{PageBaseGroupEdit as E}from"./PageBaseGroupEdit-287607fe.js";import"./index-68beeb37.js";class A extends E{constructor(){super("GPE_ShowCol");h(this,"Desc0",`
  #### 帮助
   - 显示所有的列.
   - 这些列是按照实体的Attr是否可见与顺序决定的.
`);h(this,"Desc1",`
  #### 帮助
  - 选择要显示的列.
  - 系统列出的是所有可以显示的列.
  `);this.PageTitle="显示列"}Init(){return l(this,null,function*(){this.entity=new d,this.KeyOfEn="ShowColModel",this.AddGroup("A","显示列"),this.Blank("0","所有的列",this.Desc0),this.SelectItemsByList("1","指定的选择列",this.Desc1,!0,yield this.GenerAttrs(),"ShowCols")})}GenerAttrs(){return l(this,null,function*(){const o=(yield f.GetEn(this.PKVal))._enMap.attrs.filter(s=>!!s.UIVisible).map(s=>({Name:s.Desc,No:s.Key}));return JSON.stringify(o)})}AfterSave(t,o){if(t==o)throw new Error("Method not implemented.")}BtnClick(t,o,s){if(t==o||t===s)throw new Error("Method not implemented.")}}export{A as GPE_ShowCol};
