var a=Object.defineProperty;var s=(r,t,e)=>t in r?a(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var i=(r,t,e)=>(s(r,typeof t!="symbol"?t+"":t,e),e);import{UAC as o}from"./UAC-CtO-Z2jb.js";import{e as p,h as l,M as n}from"./Map-C1mETfYf.js";import{EntityMyPK as u}from"./EntityMyPK-CJBtjYGl.js";import"./entry/index-Dg1RUsML-1713602805609.js";import"./vue-D_JyjWda.js";import"./antd-CCCkxUT9.js";import"./Attrs-CcdPU7qp.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-FvxxhqPB.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-DLF_axCP.js";import"./EnMapExt-D6goHrh-.js";import"./EntityNoName-B1jB5WXN.js";import"./Entities-Cernt-Oe.js";import"./BSEntity-BTaLRCNS.js";import"./Events-D9tOL1Ad.js";class B extends u{constructor(e){super("TS.MapExt.MultipleChoiceSearchEn1");i(this,"DescSearchTip",`
  #### 说明
  - 显示在搜索文本框的背景文字.
  - 输入城市名称,比如:beijing,bj,进行搜索.
  - 人员的编号,名称,拼音,进行模糊搜索.
  
  `);i(this,"DescTag2",` 
  #### 说明
  - SQL格式为:
  - SELECT No,Name FROM Port_Emp WHERE PinYin LIKE '@Key%' OR No LIKE '%@Key%' OR Name LIKE '%@Key%' 
  - SELECT No,Name FROM CN_City WHERE PinYin LIKE '%@Key%' OR Name LIKE '%@Key%'
  - URL格式为:
  - /DataUser/Handler.ashx?xxx=sss 
  - 方法的格式为:
  - MyFunName
  `);e&&(this.MyPK=e)}get HisUAC(){const e=new o;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new n("Sys_MapExt","搜索多选");return e.AddGroupAttr("基本设置"),e.AddMyPK(),e.AddDDLEntities(p.FK_DBSrc,"local","数据源",new l,!0,null,!1),e.AddTBString("SearchTip",null,"搜索提示",!0,!1,0,50,200,!0,this.DescSearchTip),e.AddDDLSysEnum(p.DBType,0,"数据源类型",!0,!0,"DBType","@0=执行SQL@1=执行url返回JSON@2=执行CCFromRef.js返回JSON",null,!1),e.AddRadioBtn("MultipleSelectType",1,"选择类型",!0,!0,"MultipleSelectType","@0=单选@1=多选",null,!0),e.AddTBString(p.Doc,null,"数据源表达式",!0,!1,0,50,200,!0,this.DescTag2),e.ParaFields=",SearchTip,MultipleSelectType,",e.AddTBAtParas(4e3),this._enMap=e,this._enMap}}export{B as MultipleChoiceSearchEn1};
