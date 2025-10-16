var i=Object.defineProperty;var N=(t,r,e)=>r in t?i(t,r,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[r]=e;var s=(t,r,e)=>N(t,typeof r!="symbol"?r+"":r,e);import{m as p,U as S,f as y,p as a,i as n}from"./entry/index-BMZcAQo7-1760608356090.js";import"./vue-BLfRiYCM.js";import"./antd-cEIZCWN5.js";class u extends p{constructor(e){super("TS.MapExt.TBCascader");s(this,"Desc1",`
  #### 说明
   - 设置一个数据源：必须包含No,Name两个列. 
   - 数据源支持ccbpm表达式,比如: SELECT * FROM Port_Dept WHERE ParentNo='@WebUser.DeptNo'
   - 比如: SELECT No,Name FROM CN_ShengFen 
   - 关于ccbpm表达式: @WebUser.No,@WebUser.Name,@WebUser.DeptNo 是当前用户登录信息.
   - 暂时不支持字典.
  `);s(this,"Desc2",`
  #### 说明
   1. 设置一个查询的SQL语句，该SQL必须包No,Name 两个列。
   1. 该SQL必须包含 @Key 关键字，@Key 就是上次选择的第1级数据项的编号.
   1. 比如: SELECT No,Name FROM CN_City WHERE ShengFenNo='@Key'
   1. 暂时不支持字典.
  `);s(this,"Desc3",`
  #### 说明
   1. 设置一个查询的SQL语句，该SQL必须包No,Name 两个列。  
   1. 该SQL必须包含 @Key 关键字，@Key 就是上次选择的第2级数据项的编号.
   1. 比如: SELECT No,Name FROM CN_QuXian WHERE CityNo='@Key'
   1. 暂时不支持字典.
  `);this.RefEnName="TS.Sys.MapExt",e&&(this.MyPK=e)}get HisUAC(){const e=new S;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new y("Sys_MapExt","级联数据源");e.AddMyPK();const c=a.UrlGPEExt("GPE_GenerDBSrcSearch","@MyPK","&MarkID=TBCascader.L1");e.AddLink("Tag1","设置-1级数据源",c,!0,n.OpenUrlByDrawer50,this.Desc1,"icon-settings");const o=a.UrlGPEExt("GPE_GenerDBSrcSearch","@MyPK","&MarkID=TBCascader.L2");e.AddLink("Tag2","设置-2级数据源",o,!0,n.OpenUrlByDrawer50,this.Desc2,"icon-settings");const E=a.UrlGPEExt("GPE_GenerDBSrcSearch","@MyPK","&MarkID=TBCascader.L3");return e.AddLink("Tag3","设置-3级数据源",E,!0,n.OpenUrlByDrawer50,this.Desc3,"icon-settings"),this._enMap=e,this._enMap}}export{u as TBCascader};
