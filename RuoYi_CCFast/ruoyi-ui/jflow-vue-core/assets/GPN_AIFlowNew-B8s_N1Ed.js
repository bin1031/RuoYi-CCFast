import{Eu as e,GM as t,dP as n,fP as r,rF as i}from"./mobile-app-CtoiDAbU.js";var a=class extends r{constructor(){super(`GPN_AIFlowNew`),this.PageTitle=`AI流程`}async Init(){this.AddGroup(`A`,`AI流程`),this.TextArea(`AIFlow`,`输入提示词`,this.WordAlert,`提示词`,`我要创建一个请假流程，包括但不限于：填写申请单、部门审批、人力资源审批等节点。`,`请点击帮助参考如何输入提示词？`),this.TextArea(`AIFlow.Frm`,`输入表单要求`,this.WordAlert,`提示词`,`创建请假表单，包括但不限于如下字段：请假日期从、到、请假天数、请假原因。`,`请点击帮助参考如何输入提示词？`),this.FileUpload(`File`,`根据文件生成流程`,`请上传Excel,word,图片文件.`,this.HelpFile),this.AddGroup(`B`,`提示词参考`),this.TextArea(`Demo1`,`用车审批流程`,this.WordAlert,`提示词`,this.AlertCar,`请点击帮助参考如何输入提示词？`),this.Table(`Demo1.SelectedAttrs`,`选择字段`,this.SelectAttrs,!0,this.GenerNodes),this.TextArea(`QingJia`,`请假流程`,this.WordAlert,`请输入流程要求`,this.AlertQingJia0,`请点击帮助参考如何输入提示词？`),this.TextArea(`QingJia.Frm`,`表单要求`,this.WordAlert,`表单要求`,this.AlertQingJia1,`请点击帮助参考如何输入提示词？`),this.TextArea(`Demo3`,`收文流程`,this.WordAlert,`提示词`,this.AlertWenShouFlow,`请点击帮助参考如何输入提示词？`),this.Table(`Demo3.SelectedAttrs`,`选择字段`,this.SelectAttrs,!0,this.GenerNodes)}async GenerNodes(){let t=new e(`BP.WF.HttpHandler.WF_Admin_AIFlow`);t.AddPara(`FlowNo`,this.RequestVal(`FlowNo`));let n=this.RequestVal(`tb1`,`AIFlow`);n||=this.RequestVal(`tb1`,`Demo1`),n||=this.RequestVal(`tb1`,`QingJia`),n||=this.RequestVal(`tb1`,`Demo3`),t.AddPara(`Prompt`,n);let r=await t.DoMethodReturnJson(`AiFlow_GenerNodes`);return JSON.stringify(r)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(r,a,o,s,c){let l=r||``;if(l===`AIFlow.Frm`){let r=this.RequestVal(`tb1`,`AIFlow`),a=this.RequestVal(`tb1`,`AIFlow.Frm`),o=new e(`BP.WF.HttpHandler.WF_Admin_AIFlow`);o.AddPara(`SortNo`,this.RequestVal(`SortNo`)),o.AddPara(`FlowWords`,r),o.AddPara(`FrmWords`,a);let s=await o.DoMethodReturnString(`AiFlow_SaveFlow`),c=t.UrlFlowD(s);return new n(i.OpenUrlByNewWindow,c)}if(l===`QingJia.Frm`){let r=this.RequestVal(`tb1`,`QingJia`),a=this.RequestVal(`tb1`,`QingJia.Frm`),o=new e(`BP.WF.HttpHandler.WF_Admin_AIFlow`);o.AddPara(`SortNo`,this.RequestVal(`SortNo`)),o.AddPara(`FlowWords`,r),o.AddPara(`FrmWords`,a);let s=await o.DoMethodReturnString(`AiFlow_SaveFlow`),c=t.UrlFlowD(s);return new n(i.OpenUrlByNewWindow,c)}return l===`File`?new n(i.Error,`该功能规划中：根据文件生成流程。`):new n(i.DoNothing,``)}AlertCar=`
    我要做一个车辆申请流程，如
    员工审批路线： 填写申请、部门审批、办公室审批、反馈给申请人.
    `;AlertEmp=`
    我要做一个员工入职流程。
    `;AlertQingJia0=`
    请假流程，流程节点包括，填写申请单、部门审批、人力资源审批、反馈给申请人节点等，请补齐。
    `;AlertQingJia1=`
    请假表单内容包括，请假日期从，到，请假天数，请假原因，请假类型等内容。
   `;AlertWenShouFlow=`
#### 收文流程（示例）
- **提示词示例**: 我要创建一个收文流程，流程节点包括：拟稿、部门审批、办公室审批、归档、反馈给申请人等，请补齐。
`;WordAlert=`
#### 帮助
- 请填写提示词，AI将会根据提示词，自动生成流程和表单内容.
- 例如：我要创建一个请假流程 包括但不限于：填写申请单、部门审批、人力资源审批等节点。
- 例如：创建请假表单，包括但不限于如下字段：请假日期从、到、请假天数、请假原因。
- 例如：我要做一个车辆申请流程，如员工审批路线：填写申请、部门审批、办公室审批、反馈给申请人等。
- 例如：创建车辆表单，包括但不限于如下字段：车辆类型、使用时间、使用事由、申请人等内容.
- 例如：我要创建一个收文流程，流程节点包括：填写申请单、部门审批、办公室审批、反馈给申请人等，请补齐。
- 例如：创建收文表单，包括但不限于如下字段：收文日期、收文单位、收文标题、收文内容等内容.
- 例如：我要创建一个员工入职流程，流程节点包括：填写申请单、部门审批、人力资源审批、反馈给申请人等，请补齐。
- 例如：创建员工入职表单，包括但不限于如下字段：姓名、性别、年龄、入职日期、部门等内容.
`;HelpFile=`
#### 帮助
- 请上传excel，word,表单图片文件，AI将会根据内容，自动生成内容.
`;SelectAttrs=`
#### 帮助
- 系统根据提示词，生成如下字段.
#### 数据存储
- int类型的枚举值是常用的数据类型，ccfrom是格式化的存储到数据表里.
- 创建一个int类型的字段，用于存储枚举的数据.
`};export{a as GPN_AIFlowNew};