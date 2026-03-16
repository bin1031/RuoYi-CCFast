import{Wv as e,ch as t,xA as n}from"./mobile-app-B7PGQM-Z.js";var r=class extends e{constructor(){super(`GPE_HideMethod`),this.PageTitle=`隐藏方法`}async Init(){this.entity=new t,this.KeyOfEn=this.GetRequestVal(`KeyOfEn`),this.AddGroup(`A`,`隐藏方法`),this.Blank(`0`,`不隐藏`,this.Desc0),this.SelectItemsByGroupList(`1`,`隐藏指定的方法`,this.Desc1,!0,await this.GenerGroups(),await this.GenerAttrs(),this.GetRequestVal(`SaveToAttr`))}async GenerGroups(){let e=await n.GetEn(this.PKVal),t=Array.from(new Set(e.EnMap.rms.map(e=>e.GroupName))).map(e=>({No:e,Name:e}));return JSON.stringify(t)}async GenerAttrs(){let e=(await n.GetEn(this.PKVal)).EnMap.rms.map(e=>({Name:e.Title,No:e.Title,GroupNo:e.GroupName}));return JSON.stringify(e)}AfterSave(e,t){}BtnClick(e,t,n){}Desc0=`
  #### 不隐藏方法
  - 显示所有方法，所有方法都会在右键菜单中显示。
  - **特点**：显示所有可用方法，无需手动配置。
  - **适用场景**：需要显示所有方法的场景。
  #### 注意事项
  - 所有方法都会显示
  - 方法显示顺序按照实体中的定义顺序
  `;Desc1=`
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
  `};export{r as GPE_HideMethod};