var s=Object.defineProperty;var p=(r,e,t)=>e in r?s(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var a=(r,e,t)=>(p(r,typeof e!="symbol"?e+"":e,t),t);import{UAC as n}from"./UAC-VFI77870.js";import{e as i,h as o,M as l}from"./Map-CV7g1c7m.js";import{EntityMyPK as m}from"./EntityMyPK-CRo-VxAb.js";import"./entry/index-DYiKYbb9-1712995621163.js";import"./vue-D_JyjWda.js";import"./antd-BpIQzwDt.js";import"./Attrs-BJGdUTzy.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-Co6YmCWq.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-D34y_6Wk.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-BTQWhsy5.js";import"./Attr-DcpvuTNZ.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D_U-k6Wz.js";import"./EnMapExt-CZrMjlo3.js";import"./EntityNoName-BwMautX2.js";import"./Entities-Cvq59Y9g.js";import"./BSEntity-DPXERJ0s.js";import"./Events-D9tOL1Ad.js";class U extends m{constructor(t){super("TS.MapExt.MultipleChoiceSearchEn2");a(this,"DescSearchtip",` 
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
  - SELECT No,Name FROM Port_Emp WHERE PinYin LIKE '@Key%' OR No LIKE '%@Key%' OR Name LIKE '%@Key%' 
  - SELECT No,Name FROM CN_City WHERE PinYin LIKE '%@Key%' OR Name LIKE '%@Key%'
  - URL格式为:
  - /DataUser/Handler.ashx?xxx=sss 
  - 方法的格式为:
  - MyFunName
   `);t&&(this.MyPK=t)}get HisUAC(){const t=new n;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){const t=new l("Sys_MapExt","搜索+输入多选");return t.AddGroupAttr("基本设置"),t.AddMyPK(),t.AddDDLEntities(i.FK_DBSrc,"local","数据源",new o,!0,null,!1),t.AddTBString("Title",null,"标题",!0,!1,0,50,200,!0),t.AddTBString("SearchTip",null,"搜索提示",!0,!1,0,50,200,!0,this.DescSearchtip),t.AddDDLSysEnum(i.DBType,0,"数据源类型",!0,!0,"DBType","@0=执行SQL@1=执行url返回JSON@2=执行CCFromRef.js返回JSON",null,!1),t.AddBoolean(i.Tag,!1,"是否显示签名",!0,!0),t.AddDDLEntities(i.FK_DBSrc,"local","数据库",new o,!0,null,!1),t.AddTBString(i.Doc,null,"搜索数据源",!0,!1,0,50,200,!0,this.DescDoc),t.AddTBString(i.Tag1,null,"列表数据源",!0,!1,0,50,200,!0,this.DescTag1),t.ParaFields=",Title,SearchTip,",t.AddTBAtParas(),this._enMap=t,this._enMap}}export{U as MultipleChoiceSearchEn2};
