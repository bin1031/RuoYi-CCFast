var h=Object.defineProperty;var f=(i,e,t)=>e in i?h(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var p=(i,e,t)=>f(i,typeof e!="symbol"?e+"":e,t);var n=(i,e,t)=>new Promise((a,r)=>{var m=s=>{try{o(t.next(s))}catch(l){r(l)}},c=s=>{try{o(t.throw(s))}catch(l){r(l)}},o=s=>s.done?a(s.value):Promise.resolve(s.value).then(m,c);o((t=t.apply(i,e)).next())});import{MethodDictRefBill as D}from"./MethodDictRefBill-sn6QGTUP.js";import{PageBaseGroupEdit as u}from"./PageBaseGroupEdit-XA5NiGIs.js";import{bF as g}from"./entry/index-D1KiW6Ye-1772173619516.js";import"./Method-Cy8oGRVC.js";import"./GroupMethod-B6JlDYW7.js";import"./PCenter-lBIa8GRF.js";import"./PowerCenter-BpNmIED5.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Help-D0bDMZWg.js";class P extends u{constructor(){super("GPE_DictRefBillShowCol");p(this,"Desc0",`
  #### 显示所有的列
  - 显示所有可见的列，按照实体的Attr是否可见与顺序决定。
  - **特点**：自动显示所有可见字段，无需手动配置。
  - **适用场景**：需要显示所有字段的场景。
  #### 注意事项
  - 只显示UIVisible为true的字段
  - 显示顺序按照字段在实体中的顺序
  `);p(this,"Desc1",`
  #### 指定的选择列
  - 手动选择要显示的列。
  - **特点**：可以精确控制显示哪些字段，提高列表可读性。
  - **适用场景**：只需要显示部分字段的场景。
  #### 使用说明
  - 系统列出的是所有可以显示的列（UIVisible为true的字段）
  - 可以选择多个字段
  - 选择的字段会按顺序显示在列表中
  #### 注意事项
  - 只能选择可见的字段（UIVisible为true）
  - 字段显示顺序按照选择的顺序
  - 未选择的字段不会在列表中显示
  `);this.PageTitle="显示列"}Init(){return n(this,null,function*(){this.entity=new D,this.KeyOfEn="Tag3",this.AddGroup("A","显示列"),this.Blank("0","所有的列",this.Desc0),this.SelectItemsByList("1","指定的选择列",this.Desc1,!0,yield this.GenerAttrs(),"Docs")})}GenerAttrs(){return n(this,null,function*(){const t=new g;yield t.Retrieve("FK_MapData",this.PKVal);const a=t.filter(r=>!!r.UIVisible).map(r=>({Name:r.Name,No:r.KeyOfEn}));return JSON.stringify(a)})}AfterSave(t,a){}BtnClick(t,a,r){}}export{P as GPE_DictRefBillShowCol};
