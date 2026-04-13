import{TN as e,YP as t,ZP as n,bF as r,cP as i,hD as a,iP as o,kN as s,rP as c}from"./mobile-app-CtoiDAbU.js";var l=class extends o{constructor(e){super(`TS.MapExt.GPEActiveDDLSFTable`),e&&(this.MyPK=e)}get HisUAC(){let e=new r;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){let e=new i(`Sys_MapExt`,`级联下拉框`);return e.GroupBarShowModel=1,e.AddGroupAttr(`基本设置`),e.AddMyPK(),e.AddTBString(a.FK_MapData,null,`表单ID`,!0,!0,0,50,200),e.AddTBString(a.ExtModel,null,`ActiveDDL`,!1,!1,0,50,200),e.AddTBString(a.ExtType,null,`ActiveDDL`,!1,!1,0,50,200),e.AddTBString(a.AttrOfOper,null,`当前字段`,!0,!0,0,50,200),e.AddTBString(a.DoWay,null,`方式`,!0,!0,0,50,200),e.AddDDLSQL(a.AttrsOfActive,null,`联动的字段`,n.SQLOfActiveDDL,!0),e.SetHelperAlert(`AttrsOfActive`,`要联动的下拉框字段.`),e.AddBoolean(`IsSelectVal`,!1,`级联是否默认选择值`,!0,!0,!1),e.AddDDLEntities(a.FK_DBSrc,`local`,`数据源`,new s,!0,null,!1),e.AddDDLSQL(a.Doc,null,`字典表(有参)`,n.SQLOfActiveDDLSFTable,!0),e.AddTBString(a.Tag1,null,`数据源表达式`,!0,!0,0,50,200,!0,this.HelpTag1),e.AddTBString(a.Tag2,null,`WebApi主机`,!0,!0,0,50,200,!0),e.AddTBStringDoc(a.Tag3,null,`设置信息`,!0,!0,!0),e.ParaFields=`,IsSelectVal,`,e.AddTBAtParas(),this._enMap=e,this._enMap}async beforeUpdate(){if(t.IsNullOrEmpty(this.Doc)==1)return Promise.resolve(!0);let n=new e;return n.No=this.Doc,await n.RetrieveFromDBSources()==0?Promise.resolve(!0):(this.Tag1=n.SelectStatement,this.Tag2=n.ConnString,Promise.resolve(!0))}HelpTag=` 
  #### resufull数据源说明
  - 点击保存按钮系统自动出现【数据源表达式】.
  - 比如数据源表达式:/get_BU_PDT/{accesstoken}/{BU}
  - 标识他需要二个参数,{accesstoken} 与  {BU} ， 这个{BU}就是我们的联动的 @Key, 就是当前下拉框的选中的值.
  - 在【参数格式】里我们输入:{BU}=@Key;{accesstoken}=@WebUser.Token
  - 说明: @WebUser.Token 是系统参数, @Key 是ccform约定的参数.
  #### SQL数据源说明
  - 点击保存按钮系统自动出现【数据源表达式】.
  - 比如数据源表达式:SELECT No,Name FROM Port_Emp WHERE Name='@Key'
  - 参数格式:就可以为空,必须要输入.
  - 比如数据源表达式:SELECT No,Name FROM Port_Emp WHERE Name='@BU'
  - 参数格式: @BU=@Key;
   `;HelpTag1=` 
   #### 说明
   - 该字段只读
   - 当您选择一个字典的时候，点击保存该字典要获得数据的表达就会自动填充上来.
    `;DescSearchtip=` 
  #### 说明
  - 显示在搜索文本框的背景文字.
  - 输入城市名称,比如:beijing,bj,进行搜索.
  - 人员的编号,名称,拼音,进行模糊搜索.
   `;DescTag1=` 
   #### 说明
   - zhoupeng 补充
    `;DescDoc=` 
  #### 说明
  - SQL格式为:
  - SELECT No,Name FROM Port_Emp WHERE PinYin LIKE '%@Key%' OR No LIKE '%@Key%' OR Name LIKE '%@Key%' 
  - SELECT No,Name FROM CN_City WHERE PinYin LIKE '%@Key%' OR Name LIKE '%@Key%'
  - URL格式为:
  - /DataUser/Handler.ashx?xxx=sss 
  - 方法的格式为:
  - MyFunName
   `},u=class extends c{get GetNewEntity(){return new l}constructor(){super()}};export{u as n,l as t};