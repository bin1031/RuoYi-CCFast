import{Fs as e,Wv as t,jA as n}from"./mobile-app-B7PGQM-Z.js";var r=class extends t{constructor(){super(`GPE_SearchDictShowTree`),this.PageTitle=`树结构`}async Init(){this.entity=new e,this.KeyOfEn=`ShowColTree`,this.AddGroup(`A`,`树结构显示`),this.Blank(`0`,`不显示`,this.Desc0),this.SelectItemsByList(`1`,`显示指定的外键字段`,this.Desc1,!0,await this.GenerAttrs(),`ColTree`)}async GenerAttrs(){let e=new n;await e.Retrieve(`FK_MapData`,this.PKVal,`UIContralType`,1);let t=e.filter(e=>!!e.UIVisible).map(e=>({Name:e.Name,No:e.KeyOfEn}));return JSON.stringify(t)}AfterSave(e,t){}BtnClick(e,t,n){}Desc0=`
  #### 不显示树结构
  - 不显示树结构，字典数据按普通列表形式展示。
  - **特点**：标准的列表展示，无需树结构。
  - **适用场景**：不需要树结构展示的场景。
  `;Desc1=`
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
  `};export{r as GPE_SearchDictShowTree};