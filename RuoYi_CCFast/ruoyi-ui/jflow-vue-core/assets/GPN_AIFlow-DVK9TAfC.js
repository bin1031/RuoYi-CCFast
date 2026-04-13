import{Bu as e,GM as t,af as n,dP as r,fP as i,gj as a,rF as o}from"./mobile-app-CtoiDAbU.js";var s=class extends i{constructor(){super(`GPN_AIFlow`),this.PageTitle=`AI流程`}async Init(){this.AddGroup(`A`,`AI流程`),this.TextAreaAndAth(`AIFlow2026`,`文字+图片`,`请参考默认提示词`,`提示词`,this.JiJianFlow,`请点击帮助参考如何输入提示词？`),this.AddGroup(`B`,`提示词参考`),this.TextArea(`Demo1`,`用车审批流程`,this.WordAlert,`提示词`,this.AlertCar,`请点击帮助参考如何输入提示词？`),this.Table(`Demo1.SelectedAttrs`,`选择字段`,this.SelectAttrs,!0,this.GenerNodes),this.TextArea(`QingJia`,`请假流程`,this.WordAlert,`请输入流程要求`,this.AlertQingJia0,`请点击帮助参考如何输入提示词？`),this.TextArea(`QingJia.Frm`,`表单要求`,this.WordAlert,`表单要求`,this.AlertQingJia1,`请点击帮助参考如何输入提示词？`),this.TextArea(`Demo3`,`收文流程`,this.WordAlert,`提示词`,this.AlertWenShouFlow,`请点击帮助参考如何输入提示词？`),this.Table(`Demo3.SelectedAttrs`,`选择字段`,this.SelectAttrs,!0,this.GenerNodes)}async GenerNodes(){let e=new a(`BP.WF.HttpHandler.WF_Admin_AI`);e.AddPara(`FlowNo`,this.RequestVal(`FlowNo`));let t=this.RequestVal(`tb1`,`AIFlow`);t||=this.RequestVal(`tb1`,`Demo1`),t||=this.RequestVal(`tb1`,`QingJia`),t||=this.RequestVal(`tb1`,`Demo3`),e.AddPara(`Words`,t);let n=await e.DoMethodReturnJson(`AiFlow_GenerNodes`);return JSON.stringify(n)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(i,s,c,l,u){let d=i||``;if(d===`AIFlow2026`||d==`AIFlow2026Ext`){let e=new a(`BP.WF.HttpHandler.WF_Admin_AIFlow`);e.AddPara(`SortNo`,this.RequestVal(`SortNo`));let n=(c||``).trim(),i=!!this.UploadFile,s=n||(i?`请根据上传图片中的业务信息，生成对应流程与表单。`:``);if(!s)return new r(o.Error,`请输入提示词或上传图片。`);e.AddPara(`Prompt`,s),i&&e.AddFile(this.UploadFile);let l=await e.DoMethodReturnString(`Gener`),u=t.UrlFlowD(l);return new r(o.OpenUrlByNewWindow,u)}if(d===`AIFlow.Frm`){let i=this.RequestVal(`tb1`,`AIFlow`),s=this.RequestVal(`tb1`,`AIFlow.Frm`),c=new a(`BP.WF.HttpHandler.WF_Admin_AI`);c.AddPara(`SortNo`,this.RequestVal(`SortNo`)),c.AddPara(`FlowWords`,i),c.AddPara(`FrmWords`,s);let l=await c.DoMethodReturnString(`AiFlow_SaveFlow`);if(this.RequestVal(`SystemNo`)!=``){let t=new e(l);t.No=l;let r=l;await t.RetrieveFromDBSources();let i=new n;i.Name=t.Name,i.Alias=`SearchFlow`+r,i.UrlPath=`/src/WF/Rpt/SearchFlow.vue?FlowNo=`+r,i.UrlExt=`/SearchFlow_${r}?FlowNo=${r}`,i.ModuleNo=this.RequestVal(`ModelNo`),i.SystemNo=this.RequestVal(`SystemNo`),i.MenuModel=`RefFlow`,i.FlowNo=r,i.IsEnable=1,i.SetPara(`FlowNo`,r),await i.Insert()}let u=t.UrlFlowD(l);return new r(o.OpenUrlByNewWindow,u)}if(d===`QingJia.Frm`){let e=this.RequestVal(`tb1`,`QingJia`),n=this.RequestVal(`tb1`,`QingJia.Frm`),i=new a(`BP.WF.HttpHandler.WF_Admin_AI`);i.AddPara(`SortNo`,this.RequestVal(`SortNo`)),i.AddPara(`FlowWords`,e),i.AddPara(`FrmWords`,n);let s=await i.DoMethodReturnString(`AiFlow_SaveFlow`),c=t.UrlFlowD(s);return new r(o.OpenUrlByNewWindow,c)}return d===`File`?new r(o.Error,`该功能规划中：根据文件生成表单。`):new r(o.DoNothing,``)}JiJianFlow=`
## 请假流程业务需求
- 为了解决手工请假的纸质单的繁琐。
### 流程节点
1. 节点：填写申请单、部门领导审批、人力资源备案、总经理审批、反馈给申请人。

### 流程发起范围
1. 所有人都可以发起.

### 节点转向条件
1. 部门经理审批后：如果是请假天数大于5天，就让总经理审批，总经理审批后让人力资源审批。

### 表单
1. 请假申请单：请假类型、请假日期从、到、请假天数、请假原因、附件。
1. 请假类型：病假、婚假、事假。
`;AlertCar=`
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