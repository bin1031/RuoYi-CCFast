var P=Object.defineProperty;var f=(a,s,t)=>s in a?P(a,s,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[s]=t;var i=(a,s,t)=>f(a,typeof s!="symbol"?s+"":s,t);var F=(a,s,t)=>new Promise((e,h)=>{var p=o=>{try{n(t.next(o))}catch(d){h(d)}},S=o=>{try{n(t.throw(o))}catch(d){h(d)}},n=o=>o.done?e(o.value):Promise.resolve(o.value).then(p,S);n((t=t.apply(a,s)).next())});import{X as I,r as R,G as m,k as u}from"./entry/index-D1KiW6Ye-1772173619516.js";import W from"./HttpHandler-BXXYgg3R.js";import{Menu as _}from"./Menu-DgDx9NPD.js";import{Flow as g}from"./Flow-TIiSVH0F.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./PCenter-lBIa8GRF.js";import"./PowerCenter-BpNmIED5.js";class H extends I{constructor(){super("GPN_AIFlow");i(this,"AlertCar",`
#### 用车审批流程（示例）
- **功能说明**: 参考示例提示词，可用于快速生成流程节点与表单字段草稿。
- **提示词示例**: 我要做一个车辆申请流程，员工审批路线：填写申请、部门审批、办公室审批、反馈给申请人等。
`);i(this,"AlertEmp",`
#### 员工入职流程（示例）
- **提示词示例**: 我要做一个员工入职流程，流程节点包括：填写申请单、部门审批、人力资源审批、反馈给申请人等，请补齐。
`);i(this,"AlertQingJia0",`
#### 请假流程（示例）
- **提示词示例**: 请假流程，流程节点包括：填写申请单、部门审批、人力资源审批、反馈给申请人节点等，请补齐。
`);i(this,"AlertQingJia1",`
#### 请假表单（示例）
- **提示词示例**: 请假表单内容包括：请假日期（从/到）、请假天数、请假原因、请假类型等内容。
`);i(this,"AlertWenShouFlow",`
#### 收文流程（示例）
- **提示词示例**: 我要创建一个收文流程，流程节点包括：拟稿、部门审批、办公室审批、归档、反馈给申请人等，请补齐。
`);i(this,"WordAlert",`
#### 帮助
- **功能说明**: 输入提示词后，系统将调用 AI 生成流程与表单内容草稿。
- **操作步骤**:
  1. 在“输入提示词/输入表单要求”填写需求描述。
  2. 点击保存/下一步，系统将生成流程与表单草稿。
- **提示词示例**:
  - 我要创建一个请假流程，包括但不限于：填写申请单、部门审批、人力资源审批等节点。
  - 创建请假表单，包括但不限于如下字段：请假日期（从/到）、请假天数、请假原因。
  - 我要做一个车辆申请流程，员工审批路线：填写申请、部门审批、办公室审批、反馈给申请人等。
  - 创建车辆表单，包括但不限于如下字段：车辆类型、使用时间、使用事由、申请人等内容。
`);i(this,"HelpFile",`
#### 帮助
  - **功能说明**: 上传 Excel/Word/图片等文件，AI 将根据文件内容生成表单草稿（规划中）。
  - **注意事项**: 该功能当前未开放，上传后会提示“规划中”。
`);i(this,"SelectAttrs",`
#### 帮助
- **功能说明**: 选择字段后，系统将输出 AI 建议的字段列表，便于快速创建表单字段。
- **操作步骤**:
  1. 先在上方输入提示词。
  2. 点击“选择字段”，勾选需要的字段。
  3. 保存后系统将生成字段草稿。
`);this.PageTitle="AI流程"}Init(){return F(this,null,function*(){this.AddGroup("A","AI流程"),this.TextArea("AIFlow","输入提示词",this.WordAlert,"提示词","我要创建一个请假流程，包括但不限于：填写申请单、部门审批、人力资源审批等节点。","请点击帮助参考如何输入提示词？"),this.TextArea("AIFlow.Frm","输入表单要求",this.WordAlert,"提示词","创建请假表单，包括但不限于如下字段：请假日期（从/到）、请假天数、请假原因。","请点击帮助参考如何输入提示词？"),this.FileUpload("File","根据文件生成表单","请上传Excel,word,图片文件.",this.HelpFile),this.AddGroup("B","提示词参考"),this.TextArea("Demo1","用车审批流程",this.WordAlert,"提示词",this.AlertCar,"请点击帮助参考如何输入提示词？"),this.Table("Demo1.SelectedAttrs","选择字段",this.SelectAttrs,!0,this.GenerNodes),this.TextArea("QingJia","请假流程",this.WordAlert,"请输入流程要求",this.AlertQingJia0,"请点击帮助参考如何输入提示词？"),this.TextArea("QingJia.Frm","表单要求",this.WordAlert,"表单要求",this.AlertQingJia1,"请点击帮助参考如何输入提示词？"),this.TextArea("Demo3","收文流程",this.WordAlert,"提示词",this.AlertWenShouFlow,"请点击帮助参考如何输入提示词？"),this.Table("Demo3.SelectedAttrs","选择字段",this.SelectAttrs,!0,this.GenerNodes)})}GenerNodes(){return F(this,null,function*(){const t=new W("BP.WF.HttpHandler.WF_Admin_AI");t.AddPara("FlowNo",this.RequestVal("FlowNo"));let e=this.RequestVal("tb1","AIFlow");e||(e=this.RequestVal("tb1","Demo1")),e||(e=this.RequestVal("tb1","QingJia")),e||(e=this.RequestVal("tb1","Demo3")),t.AddPara("Words",e);const h=yield t.DoMethodReturnJson("AiFlow_GenerNodes");return JSON.stringify(h)})}GenerSorts(){return F(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,e,h,p,S){return F(this,null,function*(){const n=t||"";if(n==="AIFlow.Frm"){const o=this.RequestVal("tb1","AIFlow"),d=this.RequestVal("tb1","AIFlow.Frm"),l=new W("BP.WF.HttpHandler.WF_Admin_AI");l.AddPara("SortNo",this.RequestVal("SortNo")),l.AddPara("FlowWords",o),l.AddPara("FrmWords",d);const A=yield l.DoMethodReturnString("AiFlow_SaveFlow");if(this.RequestVal("SystemNo")!=""){const N=new g(A);N.No=A;const w=A;yield N.RetrieveFromDBSources();const r=new _;r.Name=N.Name,r.Alias="SearchFlow"+w,r.UrlPath="/src/WF/Rpt/SearchFlow.vue?FlowNo="+w,r.UrlExt=`/SearchFlow_${w}?FlowNo=${w}`,r.ModuleNo=this.RequestVal("ModelNo"),r.SystemNo=this.RequestVal("SystemNo"),r.MenuModel="RefFlow",r.FlowNo=w,r.IsEnable=1,r.SetPara("FlowNo",w),yield r.Insert()}const c=R.UrlFlowD(A);return new m(u.OpenUrlByNewWindow,c)}if(n==="QingJia.Frm"){const o=this.RequestVal("tb1","QingJia"),d=this.RequestVal("tb1","QingJia.Frm"),l=new W("BP.WF.HttpHandler.WF_Admin_AI");l.AddPara("SortNo",this.RequestVal("SortNo")),l.AddPara("FlowWords",o),l.AddPara("FrmWords",d);const A=yield l.DoMethodReturnString("AiFlow_SaveFlow"),c=R.UrlFlowD(A);return new m(u.OpenUrlByNewWindow,c)}return n==="File"?new m(u.Error,"该功能规划中：根据文件生成表单。"):new m(u.DoNothing,"")})}}export{H as GPN_AIFlow};
