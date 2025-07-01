var f=Object.defineProperty;var y=(a,e,t)=>e in a?f(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var l=(a,e,t)=>y(a,typeof e!="symbol"?e+"":e,t);var o=(a,e,t)=>new Promise((d,p)=>{var i=s=>{try{n(t.next(s))}catch(u){p(u)}},c=s=>{try{n(t.throw(s))}catch(u){p(u)}},n=s=>s.done?d(s.value):Promise.resolve(s.value).then(i,c);n((t=t.apply(a,e)).next())});import{o as M,U as A,j as E,N as D}from"./entry/index-Br7ZFFRK-1751329685562.js";import{a as r}from"./MapExt-BrdOk0Xb.js";import"./vue-BGZ6ssbR.js";import"./antd-rNwP4Z5g.js";class m extends M{constructor(t){super("TS.MapExt.GPEReqDays");l(this,"DescTag1",` 
   #### 说明
   - 在表单中选择日期计算的终止值字段，比如：请假日期到 
    `);l(this,"DescDoc",` 
  #### 说明
  - 在表单中选择日期计算的起始值字段，比如：请假日期从 
   `);t&&(this.MyPK=t)}get HisUAC(){const t=new A;return t.IsDelete=!1,t.IsUpdate=!0,t.IsInsert=!1,t}get EnMap(){const t=new E("Sys_MapExt","两个日期之差");return t.AddGroupAttr("基本设置"),t.AddMyPK(),t.AddTBString(r.FK_MapData,null,"表单ID",!1,!1,0,50,200,!0),t.AddDDLSQL(r.Doc,null,"日期从",D.SQLOfGPEReqDays,!0,null,!0),t.AddDDLSQL(r.Tag1,null,"到",D.SQLOfGPEReqDays,!0,null,!0),t.AddDDLSQL(r.Tag,null,"节假日",D.SQLOfReqDaysHolidays,!0,null,!0),this._enMap=t,this._enMap}beforeInsert(){return o(this,null,function*(){return this.FK_MapData="ND1Rpt",!0})}beforeUpdateInsertAction(){return o(this,null,function*(){return!0})}}export{m as GPEReqDays};
