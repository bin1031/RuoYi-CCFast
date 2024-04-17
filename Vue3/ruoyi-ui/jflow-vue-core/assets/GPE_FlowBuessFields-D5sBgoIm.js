var E=Object.defineProperty;var F=(r,o,t)=>o in r?E(r,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[o]=t;var l=(r,o,t)=>(F(r,typeof o!="symbol"?o+"":o,t),t);var a=(r,o,t)=>new Promise((i,p)=>{var n=e=>{try{s(t.next(e))}catch(m){p(m)}},D=e=>{try{s(t.throw(e))}catch(m){p(m)}},s=e=>e.done?i(e.value):Promise.resolve(e.value).then(n,D);s((t=t.apply(r,o)).next())});import{Flow as d}from"./Flow-D71F9dPh.js";import{PageBaseGroupEdit as u}from"./PageBaseGroupEdit-6O7bUXcT.js";import"./EntityNoName-Dlr8WPKc.js";import"./DataType-D4WUbkqR.js";import"./entry/index-CQmH7rRW-1713343369009.js";import"./vue-D_JyjWda.js";import"./antd-CCCkxUT9.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-Dz9IKQHU.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-CewCwZkY.js";import"./Entities-Dh922teF.js";import"./UAC-CDxo8lnT.js";import"./Map-R7LKWN_C.js";import"./Attrs-BfoAXiGu.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-BHMeXQ49.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-5S60Bf7R.js";import"./EnMapExt-CUbHpOJ7.js";import"./EntityMyPK-DhpZMrPv.js";import"./BSEntity-BP3vbkx3.js";import"./Events-D9tOL1Ad.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";class Y extends u{constructor(){super("GPE_FlowBuessFields");l(this,"Desc0",`

  #### 概念
   - 业务字段是流程引擎系统字段以外的，用户自定义的表单字段.
   - 比如：请假日期从、到、请假人、请假原因等.
   - 流程引擎系统字段包括： 标题、发起人、发起日期、发起人部门、停留节点、当前处理人、流程状态等.
  #### 设置作用
   - 通用的待办列表显示的是系统字段, 比如：标题、发起人、发起日期、状态、停留节点.
   - 如果显示指定流程的待办、在途、抄送、就可以使用业务字段显示.
   - 点发起菜单，转到流程一户式操作,就可以查看该流程的信息.
`);this.PageTitle="业务字段"}Init(){return a(this,null,function*(){this.entity=new d,this.KeyOfEn="BuessFieldRole",this.AddGroup("A","显示列"),this.Blank("0","不启用",this.Desc0);let t="";t==""&&(t="ND"+parseInt(this.PKVal)+"01");const i=`SELECT OID as No, Lab as Name FROM Sys_GroupField WHERE FrmID='${t}' AND CtrlID='' `,p=` SELECT KeyOfEn AS No, Name, GroupID FROM Sys_MapAttr WHERE FK_MapData='${t}' 
      AND UIContralType <=4 AND KeyOfEn NOT IN ('OID','Rec','RDT','FID','Title','BillNo','BillState','FlowStarter',
      'FlowEmps','FlowStartRDT','WFState','Emps')
      AND UIVisible=1 ORDER BY GroupID,Idx
      `;this.SelectItemsByGroupList("1","选择字段",this.Desc0,!0,i,p,"BuessFields","BuessFieldNames")})}AfterSave(t,i){if(t==i)throw new Error("Method not implemented.")}BtnClick(t,i,p){if(t==i||t===p)throw new Error("Method not implemented.")}}export{Y as GPE_FlowBuessFields};
