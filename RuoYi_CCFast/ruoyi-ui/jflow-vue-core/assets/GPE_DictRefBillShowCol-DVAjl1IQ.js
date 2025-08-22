var h=Object.defineProperty;var f=(r,e,t)=>e in r?h(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var m=(r,e,t)=>f(r,typeof e!="symbol"?e+"":e,t);var l=(r,e,t)=>new Promise((s,i)=>{var p=o=>{try{n(t.next(o))}catch(a){i(a)}},c=o=>{try{n(t.throw(o))}catch(a){i(a)}},n=o=>o.done?s(o.value):Promise.resolve(o.value).then(p,c);n((t=t.apply(r,e)).next())});import{MethodDictRefBill as w}from"./MethodDictRefBill-CBIA7DV3.js";import{PageBaseGroupEdit as d}from"./PageBaseGroupEdit-D1uMH_4p.js";import{bs as y}from"./entry/index-DvfQ_1dU-1755742809327.js";import"./Method-DnNJzwGL.js";import"./GroupMethod-DcA_0Gjg.js";import"./PCenter-DHa3GhSY.js";import"./PowerCenter-DH80bbb8.js";import"./vue-DIUZ-5Ar.js";import"./antd-DgRu8-Aq.js";import"./Help-D0bDMZWg.js";class R extends d{constructor(){super("GPE_DictRefBillShowCol");m(this,"Desc0",`
  #### 帮助
   - 显示所有的列.
   - 这些列是按照实体的Attr是否可见与顺序决定的.
`);m(this,"Desc1",`
  #### 帮助
  - 选择要显示的列.
  - 系统列出的是所有可以显示的列.
  `);this.PageTitle="显示列"}Init(){return l(this,null,function*(){this.entity=new w,this.KeyOfEn="Tag3",this.AddGroup("A","显示列"),this.Blank("0","所有的列",this.Desc0),this.SelectItemsByList("1","指定的选择列",this.Desc1,!0,yield this.GenerAttrs(),"Docs")})}GenerAttrs(){return l(this,null,function*(){const t=new y;yield t.Retrieve("FK_MapData",this.PKVal);const s=t.filter(i=>!!i.UIVisible).map(i=>({Name:i.Name,No:i.KeyOfEn}));return JSON.stringify(s)})}AfterSave(t,s){if(t==s)throw new Error("Method not implemented.")}BtnClick(t,s,i){if(t==s||t===i)throw new Error("Method not implemented.")}}export{R as GPE_DictRefBillShowCol};
