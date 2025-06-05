var l=Object.defineProperty;var o=(r,t,e)=>t in r?l(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var a=(r,t,e)=>o(r,typeof t!="symbol"?t+"":t,e);import{n as u,U as i,i as n}from"./entry/index-BYomc_Fl-1749084528906.js";import{a as s}from"./MapExt-DZeFodAN.js";import"./vue-DEq9IAYv.js";import"./antd-KleDYVtK.js";import"./MapAttr-D8CQNjNz.js";import"./Events-D9tOL1Ad.js";import"./form-pA-UwV0J.js";import"./SFTable-Tn99I9ym.js";import"./SFDBSrc-W835P7Ex.js";class A extends u{constructor(e){super("TS.MapExt.TBFullCtrl2");a(this,"Desc2",`
  #### 说明
   
  1. 设置一个查询的SQL语句，该SQL必须包含 No, Name 列, 用与展示快速补全的部分。
  1. 该SQL必须包含 @Key 关键字，@Key 输入文本框的值.
  1. SQL返回的列与其他字段名称保持一致，就可以完成控件数据的自动填充。
  1. 比如:SELECT No,Name,Name as CaoZuoYuanMingCheng,Tel as DianHua,Email,FK_Dept FROM WF_Emp WHERE No LIKE '%@Key%'
  1. 为防止URL编码规定like的第一个%写成[%],如果like '%@Key%' 写成'[%]@Key%'
  `);a(this,"Desc1",`
  #### 说明
   
  1. 该选项可以为空,在右上角的列表里查询或点树树干的数据源出现的列表,需要用中文显示列头.
  1. 例如: No=编号,Name=名称,Addr=地址,Tel=电话,Email=邮件
  
  `);this.RefEnName="TS.Sys.MapExt",e&&(this.MyPK=e)}get HisUAC(){const e=new i;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new n("Sys_MapExt","文本框自动完成2");return e.AddMyPK(),e.AddDDLSysEnum(s.DBType,0,"数据源类型",!0,!0,"DBType","@0=执行SQL@1=执行url返回JSON@2=执行CCFromRef.js返回JSON",null,!1),e.AddTBStringDoc(s.Tag4,null,"数据源:",!0,!1,!0,this.Desc2),e.AddTBStringDoc(s.Tag3,null,"数据列名与中文意思对照 ",!0,!1,!0,this.Desc1),e.AddDDLSysEnum("ShowModel",0,"显示内容",!0,!0,"TBFullShowModel","@0=显示编号@1=显示名称",null,!1),e.SetHelperAlert("ShowModel","当选择一个Item时候，把那个数据填充到当前文本框里?"),e.AddTBAtParas(4e3),e.ParaFields=",ShowModel,",this._enMap=e,this._enMap}}export{A as TBFullCtrl2};
