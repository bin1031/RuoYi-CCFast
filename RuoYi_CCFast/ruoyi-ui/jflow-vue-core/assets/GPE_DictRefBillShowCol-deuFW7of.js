var h=Object.defineProperty;var f=(r,e,t)=>e in r?h(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var m=(r,e,t)=>f(r,typeof e!="symbol"?e+"":e,t);var l=(r,e,t)=>new Promise((o,i)=>{var p=s=>{try{n(t.next(s))}catch(a){i(a)}},c=s=>{try{n(t.throw(s))}catch(a){i(a)}},n=s=>s.done?o(s.value):Promise.resolve(s.value).then(p,c);n((t=t.apply(r,e)).next())});import{MethodDictRefBill as w}from"./MethodDictRefBill-Cw1Qf-1r.js";import{PageBaseGroupEdit as d}from"./PageBaseGroupEdit-CLMTjP9h.js";import{bu as u}from"./entry/index-DY8n7aG7-1763381859104.js";import"./Method-CCOtlJ1L.js";import"./GroupMethod-BUKWAK4l.js";import"./PCenter-Bb3FjHHO.js";import"./PowerCenter-GRFYe0tz.js";import"./vue-D0O2LKXO.js";import"./antd-BlWSGu0I.js";import"./Help-D0bDMZWg.js";class R extends d{constructor(){super("GPE_DictRefBillShowCol");m(this,"Desc0",`
  #### 帮助
   - 显示所有的列.
   - 这些列是按照实体的Attr是否可见与顺序决定的.
`);m(this,"Desc1",`
  #### 帮助
  - 选择要显示的列.
  - 系统列出的是所有可以显示的列.
  `);this.PageTitle="显示列"}Init(){return l(this,null,function*(){this.entity=new w,this.KeyOfEn="Tag3",this.AddGroup("A","显示列"),this.Blank("0","所有的列",this.Desc0),this.SelectItemsByList("1","指定的选择列",this.Desc1,!0,yield this.GenerAttrs(),"Docs")})}GenerAttrs(){return l(this,null,function*(){const t=new u;yield t.Retrieve("FK_MapData",this.PKVal);const o=t.filter(i=>!!i.UIVisible).map(i=>({Name:i.Name,No:i.KeyOfEn}));return JSON.stringify(o)})}AfterSave(t,o){if(t==o)throw new Error("Method not implemented.")}BtnClick(t,o,i){if(t==o||t===i)throw new Error("Method not implemented.")}}export{R as GPE_DictRefBillShowCol};
