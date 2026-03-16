import{Fs as e,Is as t,Wv as n,jA as r,nM as i}from"./mobile-app-B7PGQM-Z.js";var a=class extends n{constructor(){super(`GPE_SearchBillMobileShowCol`),this.PageTitle=`Mobile显示列`}async Init(){this.entity=new e,this.KeyOfEn=t.ShowColMobileModel,this.AddGroup(`A`,`显示列`),this.Blank(`0`,`所有的列`,this.Desc0);let n=i.sqlGroupField(this.PKVal),r=i.sqlFields(this.PKVal);this.SelectItemsByGroupList(`1`,`指定的选择列`,this.Desc1,!0,n,r,t.ShowMobileCols)}async GenerAttrs(){let e=new r;await e.Retrieve(`FK_MapData`,this.PKVal);let t=e.filter(e=>!!e.UIVisible).map(e=>({Name:e.Name,No:e.KeyOfEn}));return JSON.stringify(t)}AfterSave(e,t){}BtnClick(e,t,n){}Desc0=`
  #### 显示所有的列
  - 显示所有可见的列，按照实体的Attr是否可见与顺序决定。
  - **特点**：自动显示所有可见字段，无需手动配置。
  - **适用场景**：需要显示所有字段的场景。
  #### 注意事项
  - 只显示UIVisible为true的字段
  - 显示顺序按照字段在实体中的顺序
  - 移动端屏幕较小，建议选择"指定的选择列"模式
  `;Desc1=`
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
  `};export{a as GPE_SearchBillMobileShowCol};