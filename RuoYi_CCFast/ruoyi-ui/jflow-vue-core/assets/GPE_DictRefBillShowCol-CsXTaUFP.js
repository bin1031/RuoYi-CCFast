import{dN as e,db as t}from"./mobile-app-CtoiDAbU.js";import{MethodDictRefBill as n}from"./MethodDictRefBill-CKu3ZD0N.js";var r=class extends t{constructor(){super(`GPE_DictRefBillShowCol`),this.PageTitle=`显示列`}async Init(){this.entity=new n,this.KeyOfEn=`Tag3`,this.AddGroup(`A`,`显示列`),this.Blank(`0`,`所有的列`,this.Desc0),this.SelectItemsByList(`1`,`指定的选择列`,this.Desc1,!0,await this.GenerAttrs(),`Docs`)}async GenerAttrs(){let t=new e;await t.Retrieve(`FK_MapData`,this.PKVal);let n=t.filter(e=>!!e.UIVisible).map(e=>({Name:e.Name,No:e.KeyOfEn}));return JSON.stringify(n)}AfterSave(e,t){}BtnClick(e,t,n){}Desc0=`
  #### 显示所有的列
  - 显示所有可见的列，按照实体的Attr是否可见与顺序决定。
  - **特点**：自动显示所有可见字段，无需手动配置。
  - **适用场景**：需要显示所有字段的场景。
  #### 注意事项
  - 只显示UIVisible为true的字段
  - 显示顺序按照字段在实体中的顺序
  `;Desc1=`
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
  `};export{r as GPE_DictRefBillShowCol};