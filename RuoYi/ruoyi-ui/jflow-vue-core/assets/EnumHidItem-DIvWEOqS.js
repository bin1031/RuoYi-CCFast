var a=Object.defineProperty;var i=(r,e,t)=>e in r?a(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var n=(r,e,t)=>i(r,typeof e!="symbol"?e+"":e,t);import{n as u,U as m,i as p,K as o}from"./entry/index-CpK4w3HG-1748052766720.js";import{a as s}from"./MapExt-Cw2Lxfut.js";import"./vue-DEq9IAYv.js";import"./antd-KleDYVtK.js";import"./MapAttr-CPZ-uFgb.js";import"./Events-D9tOL1Ad.js";import"./form-pA-UwV0J.js";import"./SFTable-DVSQaRAf.js";import"./SFDBSrc-EvtW794K.js";class S extends u{constructor(t){super("TS.MapExt.EnumHidItem");n(this,"Desc1",`
  #### 说明
   - 设置格式
   - @0=1,2,3
   - @1=4,5
   - 标识当选项是0的时候,枚举值隐藏1,2,3 当选项=1的时候，隐藏4,5.
   #### 枚举值
   - 请打开枚举库查看, 对应的IntKey.
   - 也可以通过,select * from sys_enum WHERE EnumKey='xxxxx' 查看 枚举的键值.
  `);this.RefEnName="TS.Sys.MapExt",t&&(this.MyPK=t)}get HisUAC(){const t=new m;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){const t=new p("Sys_MapExt","点击事件隐藏选项");return t.AddMyPK(),t.AddTBString(s.FK_MapData,null,"表单ID",!0,!0,100),t.AddDDLSQL(s.Tag,null,"联动的控件",o.SQLOfEnumHidItem,!0,null,!1,100),t.AddTBStringDoc(s.Tag4,null,"配置项",!0,!1,!0,this.Desc1),this._enMap=t,this._enMap}}export{S as EnumHidItem};
