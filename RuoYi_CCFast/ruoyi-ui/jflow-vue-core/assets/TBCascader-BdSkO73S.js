var i=Object.defineProperty;var S=(t,r,e)=>r in t?i(t,r,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[r]=e;var a=(t,r,e)=>S(t,typeof r!="symbol"?r+"":r,e);import{o as N,U as M,h as p,r as s,k as n}from"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";class T extends N{constructor(e){super("TS.MapExt.TBCascader");a(this,"Desc1",`
  #### 说明
   - 设置一个数据源：必须包含No,Name两个列. 
   - 数据源支持ccbpm表达式,比如: SELECT * FROM Port_Dept WHERE ParentNo='@WebUser.DeptNo'
   - 比如: SELECT No,Name FROM CN_ShengFen 
   - 关于ccbpm表达式: @WebUser.No,@WebUser.Name,@WebUser.DeptNo 是当前用户登录信息.
   - 暂时不支持字典.
  `);a(this,"Desc2",`
  #### 说明
   1. 设置一个查询的SQL语句，该SQL必须包No,Name 两个列。
   1. 该SQL必须包含 @Key 关键字，@Key 就是上次选择的第1级数据项的编号.
   1. 比如: SELECT No,Name FROM CN_City WHERE ShengFenNo='@Key'
  `);a(this,"Desc3",`
  #### 说明
   1. 设置一个查询的SQL语句，该SQL必须包No,Name 两个列。  
   1. 该SQL必须包含 @Key 关键字，@Key 就是上次选择的第2级数据项的编号.
   1. 比如: SELECT No,Name FROM CN_QuXian WHERE CityNo='@Key'
  `);this.RefEnName="TS.Sys.MapExt",e&&(this.MyPK=e)}get HisUAC(){const e=new M;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new p("Sys_MapExt","级联数据源");e.AddMyPK();const o=s.UrlGPEExt("GPE_GenerDBSrcSearch","@MyPK","&MarkID=TBCascader.L1&DBModel=SFTable");e.AddLink("Tag1","设置-1级数据源",o,!0,n.OpenUrlByDrawer50,this.Desc1,"icon-settings");const c=s.UrlGPEExt("GPE_GenerDBSrcSearch","@MyPK","&MarkID=TBCascader.L2&DBModel=SFTable");e.AddLink("Tag2","设置-2级数据源",c,!0,n.OpenUrlByDrawer50,this.Desc2,"icon-settings");const E=s.UrlGPEExt("GPE_GenerDBSrcSearch","@MyPK","&MarkID=TBCascader.L3&DBModel=SFTable");return e.AddLink("Tag3","设置-3级数据源",E,!0,n.OpenUrlByDrawer50,this.Desc3,"icon-settings"),this._enMap=e,this._enMap}}export{T as TBCascader};
