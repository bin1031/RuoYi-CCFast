import{BT as e,VT as t,Wv as n,nM as r}from"./mobile-app-B7PGQM-Z.js";import{PageLoadFull as i}from"./PageLoadFull-CBNKN2gV.js";var a=class extends n{constructor(){super(`GPE_PageLoadFullDtl`),this.PageTitle=`装载填充从表`}async Init(){this.entity=new e,this.KeyOfEn=t.DoWay,await this.entity.InitDataForMapAttr(`PageLoadFullDtl`,this.GetRequestVal(`PKVal`)),this.AddGroup(`A`,`装载填充`),this.Blank(`None`,`不设置(默认)`,this.Desc0),this.AddEntity(`Self`,`按SQL填充`,new i,this.Desc1),this.SelectItemsByGroupList(`SFTable`,`按照查询填充`,this.Desc2,!1,r.srcDBSrc,r.srcDBSFSearch,`Doc`)}BtnClick(e,t,n){}AfterSave(e){}Desc0=`
  #### 不设置(默认)
  - 不对从表数据进行填充，从表数据需要手动录入。
  - **特点**：不自动填充，需要手动录入数据。
  - **适用场景**：不需要自动填充的场景。
  #### 装载填充说明
  - **设置从表填充**：返回一个数据源，该数据源的列需要与从表的列匹配，对于匹配上的数据自动填充。
  - **填充时机**：表单加载时自动填充
  - **填充方式**：数据源会以清空的方式复制到从表里面去
  `;Desc1=`
  #### 按SQL填充
  - 填充从表的SQL，返回一个数据源，该数据源的列需要与从表的列匹配，对于匹配上的数据自动填充。
  - **特点**：使用SQL查询数据源，灵活强大。
  - **适用场景**：需要从SQL数据源填充从表数据的场景。
  #### SQL示例
  - \`SELECT Name as MingCheng, Tel as DianHua, Email FROM WF_EMP\`
  - **说明**：MingCheng 是表单的字段名，系统会自动匹配字段名并填充数据
  #### 使用说明
  - SQL返回的列名需要与从表的字段名匹配（可以使用AS别名）
  - 数据源会以清空的方式复制到从表里面去
  - 表单加载时自动执行SQL并填充数据
  #### 注意事项
  - SQL必须返回有效的数据
  - 列名必须与从表字段名匹配
  - 数据会清空原有从表数据后填充
  `;Desc2=`
  #### 按照查询填充
  - 使用已配置的查询填充从表数据。
  - **特点**：使用已配置的查询，无需编写SQL。
  - **适用场景**：需要从已配置的查询填充从表数据的场景。
  #### 使用说明
  - 选择已配置的查询（SFSearch）
  - 查询返回的列需要与从表的列匹配
  - 数据源会以清空的方式复制到从表里面去
  #### 注意事项
  - 需要先配置查询（SFSearch）
  - 查询返回的列名必须与从表字段名匹配
  - 数据会清空原有从表数据后填充
  `};export{a as GPE_PageLoadFullDtl};