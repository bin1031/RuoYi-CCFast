var l=Object.defineProperty;var h=(s,r,t)=>r in s?l(s,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[r]=t;var m=(s,r,t)=>h(s,typeof r!="symbol"?r+"":r,t);var o=(s,r,t)=>new Promise((i,e)=>{var u=a=>{try{n(t.next(a))}catch(p){e(p)}},G=a=>{try{n(t.throw(a))}catch(p){e(p)}},n=a=>a.done?i(a.value):Promise.resolve(a.value).then(u,G);n((t=t.apply(s,r)).next())});import{aC as c}from"./entry/index-D1KiW6Ye-1772173619516.js";import{EnCfg as y}from"./EnCfg-DdAQihpK.js";import{PageBaseGroupEdit as f}from"./PageBaseGroupEdit-XA5NiGIs.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./GL_UIContralSetting-BrlX8eyI.js";import"./PageBaseGenerList-BdgZ5cNc.js";import"./FrmAttachment-BZKq_RtW.js";import"./AttrString-oxhu3Lq_.js";import"./AttrNum-Bjmv6xiR.js";import"./EnSearchCol-DIE2Nuhn.js";import"./MapExt-BqYiDMSK.js";import"./DBRole-B6JKZcY7.js";import"./Help-D0bDMZWg.js";class O extends f{constructor(){super("GPE_HideAttr");m(this,"Desc0",`
  #### 不隐藏字段
  - 显示所有可见的字段，这些字段是按照实体的Attr是否可见与顺序决定的。
  - **特点**：显示所有可见字段，无需手动配置。
  - **适用场景**：需要显示所有字段的场景。
  #### 注意事项
  - 只显示UIVisible为true的字段
  - 字段显示顺序按照字段在实体中的顺序
  `);m(this,"Desc1",`
  #### 隐藏指定的字段
  - 手动选择要隐藏的字段，可以按分组选择。
  - **特点**：可以精确控制隐藏哪些字段，简化界面。
  - **适用场景**：需要隐藏某些字段的场景。
  #### 使用说明
  - 系统列出的是所有可见的字段（UIVisible为true的字段）
  - 可以按分组选择要隐藏的字段
  - 选择的字段将会被隐藏，不会在界面上显示
  #### 注意事项
  - 隐藏的字段不会在界面上显示，但数据仍然存在
  - 隐藏的字段仍然可以用于计算、查询等后台操作
  - 字段隐藏后，用户无法通过界面查看或编辑
  `);this.PageTitle="隐藏字段"}Init(){return o(this,null,function*(){this.KeyOfEn=this.GetRequestVal("KeyOfEn");const t=this.GetRequestVal("SaveToAttr");this.entity=new y,this.AddGroup("A","隐藏字段"),this.Blank("0","不隐藏",this.Desc0),this.SelectItemsByGroupList("1","隐藏指定的字段",this.Desc1,!0,yield this.GenerGroups(),yield this.GenerAttrs(),t)})}GenerGroups(){return o(this,null,function*(){const i=(yield c.GetEn(this.PKVal))._enMap.attrs.groups.map(e=>({Name:e.key,No:e.name}));return JSON.stringify(i)})}GenerAttrs(){return o(this,null,function*(){const i=(yield c.GetEn(this.PKVal))._enMap.attrs.filter(e=>!!e.UIVisible).map(e=>({Name:e.Desc,No:e.Key,GroupNo:e.GroupName}));return JSON.stringify(i)})}AfterSave(t,i){}BtnClick(t,i,e){}}export{O as GPE_HideAttr};
