var l=Object.defineProperty;var o=(a,t,e)=>t in a?l(a,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[t]=e;var r=(a,t,e)=>o(a,typeof t!="symbol"?t+"":t,e);import{p as n,U as u,h as i,t as p,k as d}from"./entry/index-CAik1gEW-1761303463927.js";import{a as E}from"./MapExt-Dy57cvkN.js";import"./vue-DTi-L95t.js";import"./antd-COCqnrzr.js";class T extends n{constructor(e){super("TS.MapExt.TBFullCtrl2");r(this,"Desc2",`
  #### 说明
   
  1. 设置一个查询的SQL语句，该SQL必须包含 No, Name 列, 用与展示快速补全的部分。
  1. 该SQL必须包含 @Key 关键字，@Key 输入文本框的值.
  1. SQL返回的列与其他字段名称保持一致，就可以完成控件数据的自动填充。
  1. 比如:SELECT No,Name,Name as CaoZuoYuanMingCheng,Tel as DianHua,Email,FK_Dept FROM WF_Emp WHERE No LIKE '%@Key%'
  1. 为防止URL编码规定like的第一个%写成[%],如果like '%@Key%' 写成'[%]@Key%'
  `);r(this,"Desc1",`
  #### 说明
   
  1. 该选项可以为空,在右上角的列表里查询或点树树干的数据源出现的列表,需要用中文显示列头.
  1. 例如: No=编号,Name=名称,Addr=地址,Tel=电话,Email=邮件
  
  `);this.RefEnName="TS.Sys.MapExt",e&&(this.MyPK=e)}get HisUAC(){const e=new u;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new i("Sys_MapExt","文本框自动完成2");e.AddMyPK(),e.AddTBStringDoc(E.Tag3,null,"数据列名与中文意思对照 ",!0,!1,!0,this.Desc1),e.AddDDLSysEnum("ShowModel",0,"显示内容",!0,!0,"TBFullShowModel","@0=显示编号@1=显示名称",null,!1),e.SetHelperAlert("ShowModel","当选择一个Item时候，把那个数据填充到当前文本框里?"),e.AddTBAtParas(4e3),e.ParaFields=",ShowModel,";const s=p.UrlGPEExt("GPE_GenerDBSrcSearch","@MyPK","&MarkID=TBFullCtrl");return e.AddLink("Tag4","设置-搜索列表数据源配置",s,!0,d.OpenUrlByDrawer50,this.Desc2,"icon-settings"),this._enMap=e,this._enMap}}export{T as TBFullCtrl2};
