var b=Object.defineProperty;var y=(r,i,t)=>i in r?b(r,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[i]=t;var l=(r,i,t)=>y(r,typeof i!="symbol"?i+"":i,t);var a=(r,i,t)=>new Promise((e,o)=>{var h=s=>{try{p(t.next(s))}catch(m){o(m)}},u=s=>{try{p(t.throw(s))}catch(m){o(m)}},p=s=>s.done?e(s.value):Promise.resolve(s.value).then(h,u);p((t=t.apply(r,i)).next())});import{F as D,c as n}from"./FrmBill-BD0T12Rn.js";import{PageBaseGroupEdit as F}from"./PageBaseGroupEdit-XA5NiGIs.js";import{y as c,bF as G}from"./entry/index-D1KiW6Ye-1772173619516.js";import"./FrmAdm-6C8WX9pQ.js";import"./MapData-LaKCjg3t.js";import"./EnumLab-CsLi93T0.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./SysEvent-BQ5C-aip.js";import"./Collection-BKD-UG82.js";import"./PG_Group2Method-Bx6IvZix.js";import"./PageBasePanelGroup-D8t1ppBa.js";import"./GroupMethod-B6JlDYW7.js";import"./PCenter-lBIa8GRF.js";import"./PowerCenter-BpNmIED5.js";import"./Method-Cy8oGRVC.js";import"./SearchFKEnum-kTnKDoVS.js";import"./GPE_ActiveDDL-qKS63HqT.js";import"./MapExt-BqYiDMSK.js";import"./GPEActiveDDLSelfSetting2025-BOprWPrV.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-BFk2t7lw.js";import"./GPEAutoFullDLL-tG_HBYiE.js";import"./GPEAutoFullDDLSFTable-C00b6aW8.js";import"./DBRole-B6JKZcY7.js";import"./GPE_FrmType-BDpeQFC4.js";import"./Flow-TIiSVH0F.js";import"./SelfCheck-CqPmv70J.js";import"./ByEmpNo-BG9Idr9q.js";import"./MapExtSearchCol-BBg9rUmM.js";class X extends F{constructor(){super("GPE_SearchBillMobileShowCol");l(this,"Desc0",`
  #### 显示所有的列
  - 显示所有可见的列，按照实体的Attr是否可见与顺序决定。
  - **特点**：自动显示所有可见字段，无需手动配置。
  - **适用场景**：需要显示所有字段的场景。
  #### 注意事项
  - 只显示UIVisible为true的字段
  - 显示顺序按照字段在实体中的顺序
  - 移动端屏幕较小，建议选择"指定的选择列"模式
  `);l(this,"Desc1",`
  #### 指定的选择列
  - 手动选择要显示的列，可以按分组选择。
  - **特点**：可以精确控制显示哪些字段，提高移动端列表可读性。
  - **适用场景**：只需要显示部分字段的场景，特别是移动端。
  #### 使用说明
  - 系统列出的是所有可以显示的列（UIVisible为true的字段）
  - 可以按分组选择字段
  - 选择的字段会按顺序显示在移动端列表中
  #### 注意事项
  - 只能选择可见的字段（UIVisible为true）
  - 字段显示顺序按照选择的顺序
  - 未选择的字段不会在移动端列表中显示
  - 移动端屏幕较小，建议只选择最重要的字段
  `);this.PageTitle="Mobile显示列"}Init(){return a(this,null,function*(){this.entity=new D,this.KeyOfEn=n.ShowColMobileModel,this.AddGroup("A","显示列"),this.Blank("0","所有的列",this.Desc0);const t=c.sqlGroupField(this.PKVal),e=c.sqlFields(this.PKVal);this.SelectItemsByGroupList("1","指定的选择列",this.Desc1,!0,t,e,n.ShowMobileCols)})}GenerAttrs(){return a(this,null,function*(){const t=new G;yield t.Retrieve("FK_MapData",this.PKVal);const e=t.filter(o=>!!o.UIVisible).map(o=>({Name:o.Name,No:o.KeyOfEn}));return JSON.stringify(e)})}AfterSave(t,e){}BtnClick(t,e,o){}}export{X as GPE_SearchBillMobileShowCol};
