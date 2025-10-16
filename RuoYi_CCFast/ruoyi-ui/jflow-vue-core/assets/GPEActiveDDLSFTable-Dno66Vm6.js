var S=Object.defineProperty;var A=(a,r,e)=>r in a?S(a,r,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[r]=e;var l=(a,r,e)=>A(a,typeof r!="symbol"?r+"":r,e);var u=(a,r,e)=>new Promise((E,o)=>{var d=s=>{try{n(e.next(s))}catch(i){o(i)}},D=s=>{try{n(e.throw(s))}catch(i){o(i)}},n=s=>s.done?E(s.value):Promise.resolve(s.value).then(d,D);n((e=e.apply(a,r)).next())});import{m as p,U as T,f as L,L as c,S as m,n as g,at as f,l as y}from"./entry/index-BMZcAQo7-1760608356090.js";import{a as t}from"./MapExt-Mmp5Ylg4.js";import"./vue-BLfRiYCM.js";import"./antd-cEIZCWN5.js";class B extends p{constructor(e){super("TS.MapExt.GPEActiveDDLSFTable");l(this,"HelpTag",` 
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
   `);l(this,"HelpTag1",` 
   #### 说明
   - 该字段只读
   - 当您选择一个字典的时候，点击保存该字典要获得数据的表达就会自动填充上来.
    `);l(this,"DescSearchtip",` 
  #### 说明
  - 显示在搜索文本框的背景文字.
  - 输入城市名称,比如:beijing,bj,进行搜索.
  - 人员的编号,名称,拼音,进行模糊搜索.
   `);l(this,"DescTag1",` 
   #### 说明
   - zhoupeng 补充
    `);l(this,"DescDoc",` 
  #### 说明
  - SQL格式为:
  - SELECT No,Name FROM Port_Emp WHERE PinYin LIKE '%@Key%' OR No LIKE '%@Key%' OR Name LIKE '%@Key%' 
  - SELECT No,Name FROM CN_City WHERE PinYin LIKE '%@Key%' OR Name LIKE '%@Key%'
  - URL格式为:
  - /DataUser/Handler.ashx?xxx=sss 
  - 方法的格式为:
  - MyFunName
   `);e&&(this.MyPK=e)}get HisUAC(){const e=new T;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new L("Sys_MapExt","级联下拉框");return e.GroupBarShowModel=1,e.AddGroupAttr("基本设置"),e.AddMyPK(),e.AddTBString(t.FK_MapData,null,"表单ID",!0,!0,0,50,200),e.AddTBString(t.ExtModel,null,"ActiveDDL",!1,!1,0,50,200),e.AddTBString(t.ExtType,null,"ActiveDDL",!1,!1,0,50,200),e.AddTBString(t.AttrOfOper,null,"当前字段",!0,!0,0,50,200),e.AddTBString(t.DoWay,null,"方式",!0,!0,0,50,200),e.AddDDLSQL(t.AttrsOfActive,null,"联动的字段",c.SQLOfActiveDDL,!0),e.SetHelperAlert("AttrsOfActive","要联动的下拉框字段."),e.AddBoolean("IsSelectVal",!1,"级联是否默认选择值",!0,!0,!1),e.AddDDLEntities(t.FK_DBSrc,"local","数据源",new m,!0,null,!1),e.AddDDLSQL(t.Doc,null,"字典表(有参)",c.SQLOfActiveDDLSFTable,!0),e.AddTBString(t.Tag1,null,"数据源表达式",!0,!0,0,50,200,!0,this.HelpTag1),e.AddTBString(t.Tag2,null,"WebApi主机",!0,!0,0,50,200,!0),e.AddTBStringDoc(t.Tag3,null,"设置信息",!0,!0,!0),e.ParaFields=",IsSelectVal,",e.AddTBAtParas(),this._enMap=e,this._enMap}beforeUpdate(){return u(this,null,function*(){if(g.IsNullOrEmpty(this.Doc)==!0)return Promise.resolve(!0);const e=new f;return e.No=this.Doc,(yield e.RetrieveFromDBSources())==0||(this.Tag1=e.SelectStatement,this.Tag2=e.ConnString),Promise.resolve(!0)})}}class U extends y{get GetNewEntity(){return new B}constructor(){super()}}export{B as GPEActiveDDLSFTable,U as GPEActiveDDLSFTables};
