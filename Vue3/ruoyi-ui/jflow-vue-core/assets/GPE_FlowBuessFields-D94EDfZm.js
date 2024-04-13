var E=Object.defineProperty;var F=(r,o,t)=>o in r?E(r,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[o]=t;var l=(r,o,t)=>(F(r,typeof o!="symbol"?o+"":o,t),t);var a=(r,o,t)=>new Promise((i,p)=>{var n=e=>{try{s(t.next(e))}catch(m){p(m)}},D=e=>{try{s(t.throw(e))}catch(m){p(m)}},s=e=>e.done?i(e.value):Promise.resolve(e.value).then(n,D);s((t=t.apply(r,o)).next())});import{Flow as d}from"./Flow-D0TBTmod.js";import{PageBaseGroupEdit as u}from"./PageBaseGroupEdit-DMFJHAQk.js";import"./EntityNoName-BwMautX2.js";import"./DataType-Co6YmCWq.js";import"./entry/index-DYiKYbb9-1712995621163.js";import"./vue-D_JyjWda.js";import"./antd-BpIQzwDt.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-D34y_6Wk.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-BTQWhsy5.js";import"./Entities-Cvq59Y9g.js";import"./UAC-VFI77870.js";import"./Map-CV7g1c7m.js";import"./Attrs-BJGdUTzy.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-DcpvuTNZ.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D_U-k6Wz.js";import"./EnMapExt-CZrMjlo3.js";import"./EntityMyPK-CRo-VxAb.js";import"./BSEntity-DPXERJ0s.js";import"./Events-D9tOL1Ad.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";class Y extends u{constructor(){super("GPE_FlowBuessFields");l(this,"Desc0",`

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
