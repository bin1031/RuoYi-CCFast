var h=Object.defineProperty;var f=(r,e,t)=>e in r?h(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var m=(r,e,t)=>f(r,typeof e!="symbol"?e+"":e,t);var p=(r,e,t)=>new Promise((o,i)=>{var l=s=>{try{n(t.next(s))}catch(a){i(a)}},c=s=>{try{n(t.throw(s))}catch(a){i(a)}},n=s=>s.done?o(s.value):Promise.resolve(s.value).then(l,c);n((t=t.apply(r,e)).next())});import{MethodDictRefBill as w}from"./MethodDictRefBill-BE6Eczp_.js";import{PageBaseGroupEdit as d}from"./PageBaseGroupEdit-K9cNe62W.js";import{aZ as y}from"./entry/index-CB5p2wlT-1720231562198.js";import"./Method-DCvIkFrz.js";import"./GroupMethod-DPtSnH2q.js";import"./DBAccess-DJopNyDC.js";import"./antd-dl81Zd4M.js";import"./vue-C-gSZsqJ.js";import"./PCenter-DPLpmzBo.js";import"./PowerCenter-Bo5Tii_I.js";import"./Help-D0bDMZWg.js";class g extends d{constructor(){super("GPE_DictRefBillShowCol");m(this,"Desc0",`
  #### 帮助
   - 显示所有的列.
   - 这些列是按照实体的Attr是否可见与顺序决定的.
`);m(this,"Desc1",`
  #### 帮助
  - 选择要显示的列.
  - 系统列出的是所有可以显示的列.
  `);this.PageTitle="显示列"}Init(){return p(this,null,function*(){this.entity=new w,this.KeyOfEn="Tag3",this.AddGroup("A","显示列"),this.Blank("0","所有的列",this.Desc0),this.SelectItemsByList("1","指定的选择列",this.Desc1,!0,yield this.GenerAttrs(),"Docs")})}GenerAttrs(){return p(this,null,function*(){const t=new y;yield t.Retrieve("FK_MapData",this.PKVal);const o=t.filter(i=>!!i.UIVisible).map(i=>({Name:i.Name,No:i.KeyOfEn}));return JSON.stringify(o)})}AfterSave(t,o){if(t==o)throw new Error("Method not implemented.")}BtnClick(t,o,i){if(t==o||t===i)throw new Error("Method not implemented.")}}export{g as GPE_DictRefBillShowCol};
