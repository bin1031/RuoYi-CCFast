var h=Object.defineProperty;var y=(i,r,t)=>r in i?h(i,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[r]=t;var a=(i,r,t)=>y(i,typeof r!="symbol"?r+"":r,t);var n=(i,r,t)=>new Promise((p,e)=>{var c=o=>{try{m(t.next(o))}catch(s){e(s)}},l=o=>{try{m(t.throw(o))}catch(s){e(s)}},m=o=>o.done?p(o.value):Promise.resolve(o.value).then(c,l);m((t=t.apply(i,r)).next())});import{F as D}from"./FrmBill-BD0T12Rn.js";import{PageBaseGroupEdit as I}from"./PageBaseGroupEdit-XA5NiGIs.js";import{bF as u}from"./entry/index-D1KiW6Ye-1772173619516.js";import"./FrmAdm-6C8WX9pQ.js";import"./MapData-LaKCjg3t.js";import"./EnumLab-CsLi93T0.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./SysEvent-BQ5C-aip.js";import"./Collection-BKD-UG82.js";import"./PG_Group2Method-Bx6IvZix.js";import"./PageBasePanelGroup-D8t1ppBa.js";import"./GroupMethod-B6JlDYW7.js";import"./PCenter-lBIa8GRF.js";import"./PowerCenter-BpNmIED5.js";import"./Method-Cy8oGRVC.js";import"./SearchFKEnum-kTnKDoVS.js";import"./GPE_ActiveDDL-qKS63HqT.js";import"./MapExt-BqYiDMSK.js";import"./GPEActiveDDLSelfSetting2025-BOprWPrV.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-BFk2t7lw.js";import"./GPEAutoFullDLL-tG_HBYiE.js";import"./GPEAutoFullDDLSFTable-C00b6aW8.js";import"./DBRole-B6JKZcY7.js";import"./GPE_FrmType-BDpeQFC4.js";import"./Flow-TIiSVH0F.js";import"./SelfCheck-CqPmv70J.js";import"./ByEmpNo-BG9Idr9q.js";import"./MapExtSearchCol-BBg9rUmM.js";class Q extends I{constructor(){super("GPE_SearchDictShowTree");a(this,"Desc0",`
  #### 不显示树结构
  - 不显示树结构，字典数据按普通列表形式展示。
  - **特点**：标准的列表展示，无需树结构。
  - **适用场景**：不需要树结构展示的场景。
  `);a(this,"Desc1",`
  #### 显示指定的外键字段
  - 选择要显示的外键字段，以树结构形式展示。
  - **特点**：可以精确控制显示哪些字段，以树结构形式展示。
  - **适用场景**：需要树结构展示的场景。
  #### 使用说明
  - 系统列出的是所有可见的外键字段（UIContralType=1且UIVisible为true的字段）
  - 可以选择多个外键字段
  - 选择的字段会以树结构形式展示
  #### 注意事项
  - 只能选择外键类型的字段（UIContralType=1）
  - 字段必须可见（UIVisible为true）
  - 树结构会根据外键字段的层级关系自动构建
  `);this.PageTitle="树结构"}Init(){return n(this,null,function*(){this.entity=new D,this.KeyOfEn="ShowColTree",this.AddGroup("A","树结构显示"),this.Blank("0","不显示",this.Desc0),this.SelectItemsByList("1","显示指定的外键字段",this.Desc1,!0,yield this.GenerAttrs(),"ColTree")})}GenerAttrs(){return n(this,null,function*(){const t=new u;yield t.Retrieve("FK_MapData",this.PKVal,"UIContralType",1);const p=t.filter(e=>!!e.UIVisible).map(e=>({Name:e.Name,No:e.KeyOfEn}));return JSON.stringify(p)})}AfterSave(t,p){}BtnClick(t,p,e){}}export{Q as GPE_SearchDictShowTree};
