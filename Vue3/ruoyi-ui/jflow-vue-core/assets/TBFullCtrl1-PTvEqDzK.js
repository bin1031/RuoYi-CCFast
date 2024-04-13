var i=Object.defineProperty;var m=(e,r,t)=>r in e?i(e,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[r]=t;var p=(e,r,t)=>(m(e,typeof r!="symbol"?r+"":r,t),t);import{UAC as s}from"./UAC-VFI77870.js";import{e as o,h as a,M as n}from"./Map-CV7g1c7m.js";import{EntityMyPK as l}from"./EntityMyPK-CRo-VxAb.js";import"./entry/index-DYiKYbb9-1712995621163.js";import"./vue-D_JyjWda.js";import"./antd-BpIQzwDt.js";import"./Attrs-BJGdUTzy.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-Co6YmCWq.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-D34y_6Wk.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-BTQWhsy5.js";import"./Attr-DcpvuTNZ.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D_U-k6Wz.js";import"./EnMapExt-CZrMjlo3.js";import"./EntityNoName-BwMautX2.js";import"./Entities-Cvq59Y9g.js";import"./BSEntity-DPXERJ0s.js";import"./Events-D9tOL1Ad.js";class w extends l{constructor(t){super("TS.MapExt.TBFullCtrl1");p(this,"Desc1",`
  #### 说明
   - 填充SQL帮助
   1. 设置一个查询的SQL语句，该SQL必须包含 No, Name 列, 用与展示快速补全的部分。
   1. 该SQL必须包含 @Key 关键字，@Key 输入文本框的值.
   1. SQL返回的列与其他字段名称保持一致，就可以完成控件数据的自动填充。
   1. 比如: SELECT No,Name FROM WF_Emp WHERE No LIKE '@Key%'
   1. 为防止URL编码规定like的第一个%写成[%],如果like '%@Key%' 写成'[%]@Key%'
   - 填充Url帮助
   1. 设置URL，返回的必须是json格式。
   1. 比如: /App/Handler.ashx?DoType=Emps&Key=@Key
   1. @Key 是输入的关键字

 
  `);this.RefEnName="TS.Sys.MapExt",t&&(this.MyPK=t)}get HisUAC(){const t=new s;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){const t=new n("Sys_MapExt","文本框自动完成");return t.AddMyPK(),t.AddDDLEntities(o.FK_DBSrc,"local","数据源",new a,!0,null,!1),t.AddTBStringDoc(o.Tag4,null,"搜索列表数据源配置:",!0,!1,!0,this.Desc1),this._enMap=t,this._enMap}}export{w as TBFullCtrl1};
