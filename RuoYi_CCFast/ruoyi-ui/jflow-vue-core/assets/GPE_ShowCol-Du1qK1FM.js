var u=Object.defineProperty;var G=(s,r,t)=>r in s?u(s,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[r]=t;var m=(s,r,t)=>G(s,typeof r!="symbol"?r+"":r,t);var a=(s,r,t)=>new Promise((i,e)=>{var c=o=>{try{n(t.next(o))}catch(p){e(p)}},h=o=>{try{n(t.throw(o))}catch(p){e(p)}},n=o=>o.done?i(o.value):Promise.resolve(o.value).then(c,h);n((t=t.apply(s,r)).next())});import{aC as l}from"./entry/index-D1KiW6Ye-1772173619516.js";import{EnCfg as y}from"./EnCfg-DdAQihpK.js";import{PageBaseGroupEdit as g}from"./PageBaseGroupEdit-XA5NiGIs.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./GL_UIContralSetting-BrlX8eyI.js";import"./PageBaseGenerList-BdgZ5cNc.js";import"./FrmAttachment-BZKq_RtW.js";import"./AttrString-oxhu3Lq_.js";import"./AttrNum-Bjmv6xiR.js";import"./EnSearchCol-DIE2Nuhn.js";import"./MapExt-BqYiDMSK.js";import"./DBRole-B6JKZcY7.js";import"./Help-D0bDMZWg.js";class U extends g{constructor(){super("GPE_ShowCol");m(this,"Desc0",`
  #### 显示所有的列
  - 显示所有可见的列，按照实体的Attr是否可见与顺序决定。
  - **特点**：自动显示所有可见字段，无需手动配置。
  - **适用场景**：需要显示所有字段的场景。
  #### 注意事项
  - 只显示UIVisible为true的字段
  - 显示顺序按照字段在实体中的顺序
  `);m(this,"Desc1",`
  #### 选择字段列
  - 手动选择要显示的列，可以按分组选择。
  - **特点**：可以精确控制显示哪些字段，提高列表可读性。
  - **适用场景**：只需要显示部分字段的场景。
  #### 使用说明
  - 系统列出的是所有可以显示的列（UIVisible为true的字段）
  - 可以按分组选择字段
  - 选择的字段会按顺序显示在列表中
  #### 注意事项
  - 只能选择可见的字段（UIVisible为true）
  - 字段显示顺序按照选择的顺序
  - 未选择的字段不会在列表中显示
  `);this.PageTitle="显示列"}Init(){return a(this,null,function*(){this.entity=new y,this.KeyOfEn="ShowColModel",this.AddGroup("A","显示列"),this.Blank("0","所有的列",this.Desc0),this.SelectItemsByGroupList("1","选择字段列",this.Desc1,!0,yield this.GenerGroups(),yield this.GenerAttrs(),"ShowCols")})}GenerGroups(){return a(this,null,function*(){const i=(yield l.GetEn(this.PKVal))._enMap.attrs.groups.map(e=>({Name:e.key,No:e.name}));return JSON.stringify(i)})}GenerAttrs(){return a(this,null,function*(){const i=(yield l.GetEn(this.PKVal))._enMap.attrs.filter(e=>!!e.UIVisible).map(e=>({Name:e.Desc,No:e.Key}));return JSON.stringify(i)})}AfterSave(t,i){}BtnClick(t,i,e){}}export{U as GPE_ShowCol};
