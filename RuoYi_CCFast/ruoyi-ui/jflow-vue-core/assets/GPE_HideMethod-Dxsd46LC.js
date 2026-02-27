var h=Object.defineProperty;var l=(s,r,t)=>r in s?h(s,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[r]=t;var m=(s,r,t)=>l(s,typeof r!="symbol"?r+"":r,t);var o=(s,r,t)=>new Promise((i,e)=>{var c=a=>{try{n(t.next(a))}catch(p){e(p)}},u=a=>{try{n(t.throw(a))}catch(p){e(p)}},n=a=>a.done?i(a.value):Promise.resolve(a.value).then(c,u);n((t=t.apply(s,r)).next())});import{aC as G}from"./entry/index-D1KiW6Ye-1772173619516.js";import{EnCfg as y}from"./EnCfg-DdAQihpK.js";import{PageBaseGroupEdit as f}from"./PageBaseGroupEdit-XA5NiGIs.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./GL_UIContralSetting-BrlX8eyI.js";import"./PageBaseGenerList-BdgZ5cNc.js";import"./FrmAttachment-BZKq_RtW.js";import"./AttrString-oxhu3Lq_.js";import"./AttrNum-Bjmv6xiR.js";import"./EnSearchCol-DIE2Nuhn.js";import"./MapExt-BqYiDMSK.js";import"./DBRole-B6JKZcY7.js";import"./Help-D0bDMZWg.js";class O extends f{constructor(){super("GPE_HideMethod");m(this,"Desc0",`
  #### 不隐藏方法
  - 显示所有方法，所有方法都会在右键菜单中显示。
  - **特点**：显示所有可用方法，无需手动配置。
  - **适用场景**：需要显示所有方法的场景。
  #### 注意事项
  - 所有方法都会显示
  - 方法显示顺序按照实体中的定义顺序
  `);m(this,"Desc1",`
  #### 隐藏指定的方法
  - 手动选择要隐藏的方法，可以按分组选择。
  - **特点**：可以精确控制隐藏哪些方法，简化界面。
  - **适用场景**：需要隐藏某些方法的场景。
  #### 使用说明
  - 系统列出的是所有可用的方法
  - 可以按分组选择要隐藏的方法
  - 选择的方法不会在右键菜单中显示
  #### 注意事项
  - 隐藏的方法不会在界面上显示，但功能仍然存在
  - 可以通过其他方式（如直接调用）访问隐藏的方法
  - 方法隐藏后，用户无法通过界面访问
  `);this.PageTitle="隐藏方法"}Init(){return o(this,null,function*(){this.entity=new y,this.KeyOfEn=this.GetRequestVal("KeyOfEn"),this.AddGroup("A","隐藏方法"),this.Blank("0","不隐藏",this.Desc0),this.SelectItemsByGroupList("1","隐藏指定的方法",this.Desc1,!0,yield this.GenerGroups(),yield this.GenerAttrs(),this.GetRequestVal("SaveToAttr"))})}GenerGroups(){return o(this,null,function*(){const t=yield G.GetEn(this.PKVal),i=Array.from(new Set(t.EnMap.rms.map(e=>e.GroupName))).map(e=>({No:e,Name:e}));return JSON.stringify(i)})}GenerAttrs(){return o(this,null,function*(){const i=(yield G.GetEn(this.PKVal)).EnMap.rms.map(e=>({Name:e.Title,No:e.Title,GroupNo:e.GroupName}));return JSON.stringify(i)})}AfterSave(t,i){}BtnClick(t,i,e){}}export{O as GPE_HideMethod};
