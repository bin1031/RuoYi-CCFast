var p=Object.defineProperty;var o=(r,e,t)=>e in r?p(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var a=(r,e,t)=>o(r,typeof e!="symbol"?e+"":e,t);import{p as n,U as i,h as d}from"./entry/index-CAik1gEW-1761303463927.js";import{a as s}from"./MapExt-Dy57cvkN.js";import"./vue-DTi-L95t.js";import"./antd-COCqnrzr.js";class g extends n{constructor(t){super("TS.MapExt.FieldPopShowDtl");a(this,"DescTag1",` 
   #### 说明
   - 请输入SQL表达式，
   - 表达式里支持@字段名变量.
    `);t&&(this.MyPK=t)}get HisUAC(){const t=new i;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){const t=new d("Sys_MapExt","Pop数据撰取");return t.AddGroupAttr("基本设置"),t.AddMyPK(),t.AddTBString(s.FK_MapData,null,"FrmID",!1,!1,0,50,200,!0,this.DescDoc),t.AddTBStringDoc(s.Doc,null,"数据源SQL",!0,!1,!0,this.DescTag1),t.AddTBString(s.Tag1,"70%","窗体宽度px",!0,!1,0,50,200),t.AddTBString(s.Tag2,"100%","窗体高度px",!0,!1,0,50,200),this._enMap=t,this._enMap}}export{g as FieldPopShowDtl};
