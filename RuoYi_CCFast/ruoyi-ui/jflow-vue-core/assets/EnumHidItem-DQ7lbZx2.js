var n=Object.defineProperty;var u=(s,e,t)=>e in s?n(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var a=(s,e,t)=>u(s,typeof e!="symbol"?e+"":e,t);import{m as i,U as m,f as p,K as l}from"./entry/index-LSLZDryC-1760315960165.js";import{a as r}from"./MapExt-CFXNjiDj.js";import"./vue-DTi-L95t.js";import"./antd-Dt_EHnxm.js";class c extends i{constructor(t){super("TS.MapExt.EnumHidItem");a(this,"Desc1",`
  #### 说明
   - 设置格式
   - @0=1,2,3
   - @1=4,5
   - 标识当选项是0的时候,枚举值隐藏1,2,3 当选项=1的时候，隐藏4,5.
   #### 枚举值
   - 请打开枚举库查看, 对应的IntKey.
   - 也可以通过,select * from sys_enum WHERE EnumKey='xxxxx' 查看 枚举的键值.
  `);this.RefEnName="TS.Sys.MapExt",t&&(this.MyPK=t)}get HisUAC(){const t=new m;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){const t=new p("Sys_MapExt","点击事件隐藏选项");return t.AddMyPK(),t.AddTBString(r.FK_MapData,null,"表单ID",!0,!0,100),t.AddDDLSQL(r.Tag,null,"联动的控件",l.SQLOfEnumHidItem,!0,null,!1,100),t.AddTBStringDoc(r.Tag4,null,"配置项",!0,!1,!0,this.Desc1),this._enMap=t,this._enMap}}export{c as EnumHidItem};
