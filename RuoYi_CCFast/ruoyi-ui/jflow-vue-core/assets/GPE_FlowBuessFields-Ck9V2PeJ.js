var d=Object.defineProperty;var F=(t,s,e)=>s in t?d(t,s,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[s]=e;var a=(t,s,e)=>F(t,typeof s!="symbol"?s+"":s,e);var n=(t,s,e)=>new Promise((o,r)=>{var m=i=>{try{l(e.next(i))}catch(p){r(p)}},c=i=>{try{l(e.throw(i))}catch(p){r(p)}},l=i=>i.done?o(i.value):Promise.resolve(i.value).then(m,c);l((e=e.apply(t,s)).next())});import{y as u}from"./entry/index-D1KiW6Ye-1772173619516.js";import{Flow as h}from"./Flow-TIiSVH0F.js";import{PageBaseGroupEdit as B}from"./PageBaseGroupEdit-XA5NiGIs.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Help-D0bDMZWg.js";class w extends B{constructor(){super("GPE_FlowBuessFields");a(this,"Desc0",`

  #### 概念
   - 业务字段是流程引擎系统字段以外的，用户自定义的表单字段.
   - 比如：请假日期从、到、请假人、请假原因等.
   - 流程引擎系统字段包括： 标题、发起人、发起日期、发起人部门、停留节点、当前处理人、流程状态等.
  #### 设置作用
   - 通用的待办列表显示的是系统字段, 比如：标题、发起人、发起日期、状态、停留节点.
   - 如果显示指定流程的待办、在途、抄送、就可以使用业务字段显示.
   - 点发起菜单，转到流程一户式操作,就可以查看该流程的信息.
`);this.PageTitle="业务字段"}Init(){return n(this,null,function*(){this.entity=new h,this.KeyOfEn="BuessFieldRole",this.AddGroup("A","显示列"),this.Blank("0","不启用",this.Desc0);let e="";e==""&&(e="ND"+parseInt(this.PKVal)+"01");const o=u.SQLOfGpnMethodGroupSQL(e),r=u.SQLOfGpeFlowBuessFields(e);this.SelectItemsByGroupList("1","选择字段",this.Desc0,!0,o,r,"BuessFields","BuessFieldNames")})}AfterSave(e,o){}BtnClick(e,o,r){}}export{w as GPE_FlowBuessFields};
