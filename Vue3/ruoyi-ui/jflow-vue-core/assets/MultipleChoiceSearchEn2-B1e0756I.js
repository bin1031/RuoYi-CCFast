var o=Object.defineProperty;var n=(r,t,e)=>t in r?o(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var a=(r,t,e)=>(n(r,typeof t!="symbol"?t+"":t,e),e);import{UAC as l}from"./UAC-BLq0l7mQ.js";import{e as i,S as s,M as p}from"./Map-DaJJGl-W.js";import{EntityMyPK as u}from"./EntityMyPK-CjrjYcEL.js";import"./entry/index-BSHCvnYS-1715227668914.js";import"./vue-BELWaG5H.js";import"./antd-CNeq-Lum.js";import"./Attrs-B3EJItRE.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-5-n6SgZE.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-BCt6vpgE.js";import"./EnMapExt-DiN_7kQJ.js";import"./EntityNoName-0NWMTgM7.js";import"./Entities-CcpKESzn.js";import"./BSEntity-BjZ0MsOq.js";import"./Events-D9tOL1Ad.js";class I extends u{constructor(e){super("TS.MapExt.MultipleChoiceSearchEn2");a(this,"DescSearchtip",` 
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
   `);e&&(this.MyPK=e)}get HisUAC(){const e=new l;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new p("Sys_MapExt","搜索+输入多选");return e.AddGroupAttr("基本设置"),e.AddMyPK(),e.AddDDLEntities(i.FK_DBSrc,"local","数据源",new s,!0,null,!1),e.AddTBString("Title",null,"标题",!0,!1,0,50,200,!0),e.AddTBString("SearchTip",null,"搜索提示",!0,!1,0,50,200,!0,this.DescSearchtip),e.AddDDLSysEnum(i.DBType,0,"数据源类型",!0,!0,"DBType","@0=执行SQL@1=执行url返回JSON@2=执行CCFromRef.js返回JSON",null,!1),e.AddBoolean(i.Tag,!1,"是否显示签名",!0,!0),e.AddDDLEntities(i.FK_DBSrc,"local","数据库",new s,!0,null,!1),e.AddTBString(i.Doc,null,"搜索数据源",!0,!1,0,50,200,!0,this.DescDoc),e.AddTBString(i.Tag1,null,"列表数据源",!0,!1,0,50,200,!0,this.DescTag1),e.ParaFields=",Title,SearchTip,",e.AddTBAtParas(),this._enMap=e,this._enMap}}export{I as MultipleChoiceSearchEn2};
