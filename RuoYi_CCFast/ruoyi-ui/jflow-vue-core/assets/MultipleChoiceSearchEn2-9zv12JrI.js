var l=Object.defineProperty;var i=(r,t,e)=>t in r?l(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var a=(r,t,e)=>i(r,typeof t!="symbol"?t+"":t,e);import{p as n,U as u,h as p,X as c}from"./entry/index-BxABNOAN-1767487484436.js";import{a as s}from"./MapExt-mycgyRsX.js";import"./vue-3QyFLXOr.js";import"./antd-D6ttgieH.js";class M extends n{constructor(e){super("TS.MapExt.MultipleChoiceSearchEn2");a(this,"DescSearchtip",` 
  #### 说明
  - 显示在搜索文本框的背景文字.
  - 输入城市名称,比如:beijing,bj,进行搜索.
  - 人员的编号,名称,拼音,进行模糊搜索.
   `);a(this,"DescTag1",` 
   #### 说明
   - 列表数据源，可以限定显示列表的范围，比如只显示前10行。使用于大量数据时。
    `);a(this,"DescDoc",` 
  #### 说明
  - SQL格式为:
  - SELECT No,Name FROM Port_Emp WHERE PinYin LIKE '%@Key%' OR No LIKE '%@Key%' OR Name LIKE '%@Key%' 
  - SELECT No,Name FROM CN_City WHERE PinYin LIKE '%@Key%' OR Name LIKE '%@Key%'
  - URL格式为:
  - /DataUser/Handler.ashx?xxx=sss 
  - 方法的格式为:
  - MyFunName
   `);e&&(this.MyPK=e)}get HisUAC(){const e=new u;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new p("Sys_MapExt","搜索+输入");return e.AddGroupAttr("基本设置"),e.AddMyPK(),e.AddDDLEntities(s.FK_DBSrc,"local","数据源",new c,!0,null,!1),e.AddDDLSysEnum(s.DBType,0,"数据源类型",!0,!0,"DBType","@0=执行SQL@1=执行url返回JSON@2=执行CCFromRef.js返回JSON",null,!1),e.AddRadioBtn("MultipleSelectType",1,"选择类型",!0,!0,"MultipleSelectType","@0=单选@1=多选",null,!0),e.AddTBString(s.Doc,null,"搜索数据源",!0,!1,0,300,200,!0,this.DescDoc),e.AddTBString(s.Tag1,null,"列表数据源",!0,!1,0,300,200,!0,this.DescTag1),e.ParaFields=",MultipleSelectType,",e.AddTBAtParas(),this._enMap=e,this._enMap}}export{M as MultipleChoiceSearchEn2};
