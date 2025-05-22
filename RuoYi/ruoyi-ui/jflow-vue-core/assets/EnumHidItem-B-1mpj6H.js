var n=Object.defineProperty;var u=(r,e,t)=>e in r?n(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var a=(r,e,t)=>u(r,typeof e!="symbol"?e+"":e,t);import{m as i,J as m,U as p,k as o}from"./entry/index-pT62r08q-1747883269758.js";import{a as s}from"./MapExt-DRECzViH.js";import"./vue-Cq3Pb0-u.js";import"./antd-CBKdbJw_.js";import"./MapAttr-Hcfp0v4H.js";import"./Events-BL1bqY0F.js";import"./SFTable-B9B7tBa4.js";import"./SFDBSrc-BPwpgXHy.js";class D extends i{constructor(t){super("TS.MapExt.EnumHidItem");a(this,"Desc1",`
  #### 说明
   - 设置格式
   - @0=1,2,3
   - @1=4,5
   - 标识当选项是0的时候,枚举值隐藏1,2,3 当选项=1的时候，隐藏4,5.
   #### 枚举值
   - 请打开枚举库查看, 对应的IntKey.
   - 也可以通过,select * from sys_enum WHERE EnumKey='xxxxx' 查看 枚举的键值.
  `);this.RefEnName="TS.Sys.MapExt",t&&(this.MyPK=t)}get HisUAC(){const t=new p;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){const t=new o("Sys_MapExt","点击事件隐藏选项");return t.AddMyPK(),t.AddTBString(s.FK_MapData,null,"表单ID",!0,!0,100),t.AddDDLSQL(s.Tag,null,"联动的控件",m.SQLOfEnumHidItem,!0,null,!1,100),t.AddTBStringDoc(s.Tag4,null,"配置项",!0,!1,!0,this.Desc1),this._enMap=t,this._enMap}}export{D as EnumHidItem};
