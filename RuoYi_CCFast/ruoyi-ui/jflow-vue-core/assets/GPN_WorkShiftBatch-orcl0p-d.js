var m=Object.defineProperty;var u=(o,e,t)=>e in o?m(o,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[e]=t;var h=(o,e,t)=>u(o,typeof e!="symbol"?e+"":e,t);var p=(o,e,t)=>new Promise((c,n)=>{var f=s=>{try{i(t.next(s))}catch(a){n(a)}},S=s=>{try{i(t.throw(s))}catch(a){n(a)}},i=s=>s.done?c(s.value):Promise.resolve(s.value).then(f,S);i((t=t.apply(o,e)).next())});import{X as w,y as r,H as F,G as d,k as N}from"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";class B extends w{constructor(){super("GPN_WorkShiftBatch");h(this,"Shift_Help",`
#### 选择当事人
- **功能说明**: 选择要移交工作的当事人（原负责人）
- **操作步骤**:
  1. 从部门树中选择部门
  2. 从人员列表中选择当事人
  3. 系统会自动列出该人员的所有待办流程
- **注意事项**: 
  - 只能选择已存在的人员
  - 系统会显示该人员的所有待办和退回流程
`);h(this,"Shift_Flows_Help",`
#### 要移交的流程实例
- **功能说明**: 选择要移交的流程实例
- **操作说明**: 
  - 系统会自动列出当事人的所有待办和退回流程
  - 可以多选流程实例
  - 选择后可以批量移交给其他人员
- **注意事项**: 
  - 只能选择待办或退回状态的流程
  - 支持多选
  - 移交后原负责人将不再负责这些流程
`);h(this,"Shift_Flows_ToEmp_Help",`
#### 移交给
- **功能说明**: 选择接收工作的人员（新负责人）
- **操作步骤**:
  1. 从部门树中选择部门
  2. 从人员列表中选择接收人员
  3. 系统会自动执行移交操作
- **注意事项**: 
  - 只能选择已存在的人员
  - 移交操作不可撤销
  - 移交后新负责人会收到通知
`);this.PageTitle="工作批量移交"}Init(){this.AddGroup("A","请选择规则"),this.SelectItemsByTreeEns("Shift","选择当事人",this.Shift_Help,!1,r.srcDeptLazily,r.srcDeptRoot,r.srcEmpLazily,"@No=账号@Name=名称@Tel=电话",!0),this.SelectItemsByList("Shift.Flows","要移交的流程实例",this.Shift_Flows_Help,!0,()=>"Flow_WorkShiftBatchFlows@Key="+this.RequestVal("tb1","Shift")),this.SelectItemsByTreeEns("Shift.Flows.ToEmp","移交给",this.Shift_Flows_ToEmp_Help,!1,r.srcDeptLazily,r.srcDeptRoot,r.srcEmpLazily,"@No=账号@Name=名称@Tel=电话",!0)}GenerSorts(){return p(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,c,n,f,S){return p(this,null,function*(){if(t!="Shift.Flows.ToEmp")return;const i=this.RequestVal("tb1","Shift"),s=this.RequestVal("tb1","Shift.Flows"),a=this.RequestVal("tb1","Shift.Flows.ToEmp"),l=new F("BP.WF.HttpHandler.WF");l.AddPara("FromOneUserNo",i),l.AddPara("WorkIDs",s),l.AddPara("ToOneUserNo",a);const _=yield l.DoMethodReturnJson("Batch_Shift");return new d(N.Message,_)})}}export{B as GPN_WorkShiftBatch};
