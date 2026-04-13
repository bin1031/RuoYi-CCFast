import{GM as e,dP as t,db as n,hD as r,mD as i,rF as a}from"./mobile-app-CtoiDAbU.js";import{MENoNameP0 as o}from"./MENoNameP0-DKObm4lo.js";var s=class extends n{constructor(){super(`GPE_PageLoadFullDDL`),this.PageTitle=`装载填充`}async Init(){this.entity=new i,this.KeyOfEn=r.DoWay,this.Btns=[{pageNo:`2`,list:[`字典维护`]}],await this.entity.InitDataForMapAttr(`PageLoadFullDDL`,this.GetRequestVal(`PKVal`),`0`),this.AddGroup(`A`,`装载填充`),this.Blank(`0`,`不设置(默认)`,this.Desc0),this.SingleTBSQL(`1`,`自定义填充`,r.Doc,this.Desc1),this.AddEntity(`2`,`绑定字典填充`,new o,this.Desc2)}BtnClick(n,r,i){if(i==`字典维护`){let n=e.UrlSearch(`TS.FrmUI.SFTable`);return new t(a.OpenUrlByDrawer75,n)}}AfterSave(e){}Desc0=`
  #### 不设置(默认)
  - 不对下拉框进行填充，下拉框选项需要手动配置。
  - **特点**：不自动填充，需要手动配置选项。
  - **适用场景**：不需要自动填充的场景。
  #### 装载填充说明
  - **设置下拉框填充**：返回一个数据源用来填充下拉框，该行里必须有No、Name两个字段。
  - **No**：就是下拉框的值
  - **Name**：就是下拉框的标签
  - **填充时机**：表单加载时自动填充
  `;Desc1=`
  #### 自定义填充
  - 填充下拉框的SQL，返回一个数据源用来填充下拉框，该行里必须有No、Name两个字段。
  - **特点**：使用SQL查询数据源，灵活强大。
  - **适用场景**：需要从SQL数据源填充下拉框选项的场景。
  #### SQL要求
  - 必须返回No和Name两个字段
  - No就是下拉框的值，Name就是下拉框的标签
  - 可以使用@Key作为参数，@Key是系统约定的选择的编号
  #### SQL示例
  - **选择的人员的角色下拉框**：
    \`SELECT B.FK_Station AS No, A.Name FROM Port_Station A, Port_DeptEmpStation B WHERE B.FK_Emp='@Key' AND B.Station=A.No\`
  - **说明**：@Key 是系统约定的选择的编号，会根据当前选择的值动态替换
  #### 使用说明
  - SQL必须返回No和Name两个字段
  - 可以使用@Key作为参数
  - 表单加载时自动执行SQL并填充下拉框选项
  #### 注意事项
  - SQL必须返回有效的数据
  - 必须包含No和Name两个字段
  - @Key会根据当前选择的值动态替换
  `;Desc2=`
  #### 绑定字典填充
  - 使用字典表填充下拉框选项。
  - **特点**：使用已配置的字典表，无需编写SQL。
  - **适用场景**：需要从字典表填充下拉框选项的场景。
  #### 使用说明
  - 选择已配置的字典表
  - 字典表必须包含No和Name字段
  - 表单加载时自动从字典表填充下拉框选项
  #### 注意事项
  - 需要先配置字典表
  - 字典表必须包含No和Name字段
  - 可以通过"字典维护"按钮管理字典表
  `};export{s as GPE_PageLoadFullDDL};