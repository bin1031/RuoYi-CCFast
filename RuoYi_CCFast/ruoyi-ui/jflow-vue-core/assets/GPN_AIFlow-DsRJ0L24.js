import{Dl as e,Rl as t,Sj as n,_A as r,aM as i,id as a,xj as o}from"./mobile-app-B7PGQM-Z.js";var s=class extends n{constructor(){super(`GPN_AIFlow`),this.PageTitle=`AI流程`}async Init(){this.AddGroup(`A`,`AI流程`),this.TextArea(`AIFlow`,`输入提示词`,this.WordAlert,`提示词`,`我要创建一个请假流程，包括但不限于：填写申请单、部门审批、人力资源审批等节点。`,`请点击帮助参考如何输入提示词？`),this.TextArea(`AIFlow.Frm`,`输入表单要求`,this.WordAlert,`提示词`,`创建请假表单，包括但不限于如下字段：请假日期（从/到）、请假天数、请假原因。`,`请点击帮助参考如何输入提示词？`),this.FileUpload(`File`,`根据文件生成表单`,`请上传Excel,word,图片文件.`,this.HelpFile),this.AddGroup(`B`,`提示词参考`),this.TextArea(`Demo1`,`用车审批流程`,this.WordAlert,`提示词`,this.AlertCar,`请点击帮助参考如何输入提示词？`),this.Table(`Demo1.SelectedAttrs`,`选择字段`,this.SelectAttrs,!0,this.GenerNodes),this.TextArea(`QingJia`,`请假流程`,this.WordAlert,`请输入流程要求`,this.AlertQingJia0,`请点击帮助参考如何输入提示词？`),this.TextArea(`QingJia.Frm`,`表单要求`,this.WordAlert,`表单要求`,this.AlertQingJia1,`请点击帮助参考如何输入提示词？`),this.TextArea(`Demo3`,`收文流程`,this.WordAlert,`提示词`,this.AlertWenShouFlow,`请点击帮助参考如何输入提示词？`),this.Table(`Demo3.SelectedAttrs`,`选择字段`,this.SelectAttrs,!0,this.GenerNodes)}async GenerNodes(){let t=new e(`BP.WF.HttpHandler.WF_Admin_AI`);t.AddPara(`FlowNo`,this.RequestVal(`FlowNo`));let n=this.RequestVal(`tb1`,`AIFlow`);n||=this.RequestVal(`tb1`,`Demo1`),n||=this.RequestVal(`tb1`,`QingJia`),n||=this.RequestVal(`tb1`,`Demo3`),t.AddPara(`Words`,n);let r=await t.DoMethodReturnJson(`AiFlow_GenerNodes`);return JSON.stringify(r)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(n,s,c,l,u){let d=n||``;if(d===`AIFlow.Frm`){let n=this.RequestVal(`tb1`,`AIFlow`),s=this.RequestVal(`tb1`,`AIFlow.Frm`),c=new e(`BP.WF.HttpHandler.WF_Admin_AI`);c.AddPara(`SortNo`,this.RequestVal(`SortNo`)),c.AddPara(`FlowWords`,n),c.AddPara(`FrmWords`,s);let l=await c.DoMethodReturnString(`AiFlow_SaveFlow`);if(this.RequestVal(`SystemNo`)!=``){let e=new t(l);e.No=l;let n=l;await e.RetrieveFromDBSources();let r=new a;r.Name=e.Name,r.Alias=`SearchFlow`+n,r.UrlPath=`/src/WF/Rpt/SearchFlow.vue?FlowNo=`+n,r.UrlExt=`/SearchFlow_${n}?FlowNo=${n}`,r.ModuleNo=this.RequestVal(`ModelNo`),r.SystemNo=this.RequestVal(`SystemNo`),r.MenuModel=`RefFlow`,r.FlowNo=n,r.IsEnable=1,r.SetPara(`FlowNo`,n),await r.Insert()}let u=r.UrlFlowD(l);return new o(i.OpenUrlByNewWindow,u)}if(d===`QingJia.Frm`){let t=this.RequestVal(`tb1`,`QingJia`),n=this.RequestVal(`tb1`,`QingJia.Frm`),a=new e(`BP.WF.HttpHandler.WF_Admin_AI`);a.AddPara(`SortNo`,this.RequestVal(`SortNo`)),a.AddPara(`FlowWords`,t),a.AddPara(`FrmWords`,n);let s=await a.DoMethodReturnString(`AiFlow_SaveFlow`),c=r.UrlFlowD(s);return new o(i.OpenUrlByNewWindow,c)}return d===`File`?new o(i.Error,`该功能规划中：根据文件生成表单。`):new o(i.DoNothing,``)}AlertCar=`
#### 用车审批流程（示例）
- **功能说明**: 参考示例提示词，可用于快速生成流程节点与表单字段草稿。
- **提示词示例**: 我要做一个车辆申请流程，员工审批路线：填写申请、部门审批、办公室审批、反馈给申请人等。
`;AlertEmp=`
#### 员工入职流程（示例）
- **提示词示例**: 我要做一个员工入职流程，流程节点包括：填写申请单、部门审批、人力资源审批、反馈给申请人等，请补齐。
`;AlertQingJia0=`
#### 请假流程（示例）
- **提示词示例**: 请假流程，流程节点包括：填写申请单、部门审批、人力资源审批、反馈给申请人节点等，请补齐。
`;AlertQingJia1=`
#### 请假表单（示例）
- **提示词示例**: 请假表单内容包括：请假日期（从/到）、请假天数、请假原因、请假类型等内容。
`;AlertWenShouFlow=`
#### 收文流程（示例）
- **提示词示例**: 我要创建一个收文流程，流程节点包括：拟稿、部门审批、办公室审批、归档、反馈给申请人等，请补齐。
`;WordAlert=`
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
`;HelpFile=`
#### 帮助
  - **功能说明**: 上传 Excel/Word/图片等文件，AI 将根据文件内容生成表单草稿（规划中）。
  - **注意事项**: 该功能当前未开放，上传后会提示“规划中”。
`;SelectAttrs=`
#### 帮助
- **功能说明**: 选择字段后，系统将输出 AI 建议的字段列表，便于快速创建表单字段。
- **操作步骤**:
  1. 先在上方输入提示词。
  2. 点击“选择字段”，勾选需要的字段。
  3. 保存后系统将生成字段草稿。
`};export{s as GPN_AIFlow};