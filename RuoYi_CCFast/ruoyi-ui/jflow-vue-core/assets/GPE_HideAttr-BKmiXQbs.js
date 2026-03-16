import{Wv as e,ch as t,xA as n}from"./mobile-app-B7PGQM-Z.js";var r=class extends e{constructor(){super(`GPE_HideAttr`),this.PageTitle=`隐藏字段`}async Init(){this.KeyOfEn=this.GetRequestVal(`KeyOfEn`);let e=this.GetRequestVal(`SaveToAttr`);this.entity=new t,this.AddGroup(`A`,`隐藏字段`),this.Blank(`0`,`不隐藏`,this.Desc0),this.SelectItemsByGroupList(`1`,`隐藏指定的字段`,this.Desc1,!0,await this.GenerGroups(),await this.GenerAttrs(),e)}async GenerGroups(){let e=(await n.GetEn(this.PKVal))._enMap.attrs.groups.map(e=>({Name:e.key,No:e.name}));return JSON.stringify(e)}async GenerAttrs(){let e=(await n.GetEn(this.PKVal))._enMap.attrs.filter(e=>!!e.UIVisible).map(e=>({Name:e.Desc,No:e.Key,GroupNo:e.GroupName}));return JSON.stringify(e)}AfterSave(e,t){}BtnClick(e,t,n){}Desc0=`
  #### 不隐藏字段
  - 显示所有可见的字段，这些字段是按照实体的Attr是否可见与顺序决定的。
  - **特点**：显示所有可见字段，无需手动配置。
  - **适用场景**：需要显示所有字段的场景。
  #### 注意事项
  - 只显示UIVisible为true的字段
  - 字段显示顺序按照字段在实体中的顺序
  `;Desc1=`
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
  `};export{r as GPE_HideAttr};