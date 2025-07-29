var a=Object.defineProperty;var u=(s,e,t)=>e in s?a(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var r=(s,e,t)=>u(s,typeof e!="symbol"?e+"":e,t);import{n as i,U as m,h as p,J as l}from"./entry/index-UGeOqSxJ-1753747838344.js";import{a as n}from"./MapExt-BduPeYKG.js";import"./vue-Csu46N3s.js";import"./antd-BDYKjsnJ.js";class c extends i{constructor(t){super("TS.MapExt.EnumHidItem");r(this,"Desc1",`
  #### 说明
   - 设置格式
   - @0=1,2,3
   - @1=4,5
   - 标识当选项是0的时候,枚举值隐藏1,2,3 当选项=1的时候，隐藏4,5.
   #### 枚举值
   - 请打开枚举库查看, 对应的IntKey.
   - 也可以通过,select * from sys_enum WHERE EnumKey='xxxxx' 查看 枚举的键值.
  `);this.RefEnName="TS.Sys.MapExt",t&&(this.MyPK=t)}get HisUAC(){const t=new m;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){const t=new p("Sys_MapExt","点击事件隐藏选项");return t.AddMyPK(),t.AddTBString(n.FK_MapData,null,"表单ID",!0,!0,100),t.AddDDLSQL(n.Tag,null,"联动的控件",l.SQLOfEnumHidItem,!0,null,!1,100),t.AddTBStringDoc(n.Tag4,null,"配置项",!0,!1,!0,this.Desc1),this._enMap=t,this._enMap}}export{c as EnumHidItem};
