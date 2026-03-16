import{GA as e,SM as t,VA as n,VT as r,_j as i,gj as a,nM as o,tM as s,yj as c}from"./mobile-app-B7PGQM-Z.js";var l=class extends i{constructor(e){super(`TS.MapExt.GPEActiveDDLSFTable`),e&&(this.MyPK=e)}get HisUAC(){let e=new t;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){let t=new c(`Sys_MapExt`,`级联下拉框`);return t.GroupBarShowModel=1,t.AddGroupAttr(`基本设置`),t.AddMyPK(),t.AddTBString(r.FK_MapData,null,`表单ID`,!0,!0,0,50,200),t.AddTBString(r.ExtModel,null,`ActiveDDL`,!1,!1,0,50,200),t.AddTBString(r.ExtType,null,`ActiveDDL`,!1,!1,0,50,200),t.AddTBString(r.AttrOfOper,null,`当前字段`,!0,!0,0,50,200),t.AddTBString(r.DoWay,null,`方式`,!0,!0,0,50,200),t.AddDDLSQL(r.AttrsOfActive,null,`联动的字段`,o.SQLOfActiveDDL,!0),t.SetHelperAlert(`AttrsOfActive`,`要联动的下拉框字段.`),t.AddBoolean(`IsSelectVal`,!1,`级联是否默认选择值`,!0,!0,!1),t.AddDDLEntities(r.FK_DBSrc,`local`,`数据源`,new e,!0,null,!1),t.AddDDLSQL(r.Doc,null,`字典表(有参)`,o.SQLOfActiveDDLSFTable,!0),t.AddTBString(r.Tag1,null,`数据源表达式`,!0,!0,0,50,200,!0,this.HelpTag1),t.AddTBString(r.Tag2,null,`WebApi主机`,!0,!0,0,50,200,!0),t.AddTBStringDoc(r.Tag3,null,`设置信息`,!0,!0,!0),t.ParaFields=`,IsSelectVal,`,t.AddTBAtParas(),this._enMap=t,this._enMap}async beforeUpdate(){if(s.IsNullOrEmpty(this.Doc)==1)return Promise.resolve(!0);let e=new n;return e.No=this.Doc,await e.RetrieveFromDBSources()==0?Promise.resolve(!0):(this.Tag1=e.SelectStatement,this.Tag2=e.ConnString,Promise.resolve(!0))}HelpTag=` 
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
   `},u=class extends a{get GetNewEntity(){return new l}constructor(){super()}};export{u as n,l as t};