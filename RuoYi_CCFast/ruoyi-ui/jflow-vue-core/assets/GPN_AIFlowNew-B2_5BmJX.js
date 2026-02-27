var p=Object.defineProperty;var P=(l,o,t)=>o in l?p(l,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):l[o]=t;var i=(l,o,t)=>P(l,typeof o!="symbol"?o+"":o,t);var A=(l,o,t)=>new Promise((e,d)=>{var m=r=>{try{a(t.next(r))}catch(n){d(n)}},W=r=>{try{a(t.throw(r))}catch(n){d(n)}},a=r=>r.done?e(r.value):Promise.resolve(r.value).then(m,W);a((t=t.apply(l,o)).next())});import{X as S,r as N,G as h,k as w}from"./entry/index-D1KiW6Ye-1772173619516.js";import c from"./HttpHandler-BXXYgg3R.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";class f extends S{constructor(){super("GPN_AIFlowNew");i(this,"AlertCar",`
    我要做一个车辆申请流程，如
    员工审批路线： 填写申请、部门审批、办公室审批、反馈给申请人.
    `);i(this,"AlertEmp",`
    我要做一个员工入职流程。
    `);i(this,"AlertQingJia0",`
    请假流程，流程节点包括，填写申请单、部门审批、人力资源审批、反馈给申请人节点等，请补齐。
    `);i(this,"AlertQingJia1",`
    请假表单内容包括，请假日期从，到，请假天数，请假原因，请假类型等内容。
   `);i(this,"AlertWenShouFlow",`
#### 收文流程（示例）
- **提示词示例**: 我要创建一个收文流程，流程节点包括：拟稿、部门审批、办公室审批、归档、反馈给申请人等，请补齐。
`);i(this,"WordAlert",`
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
`);i(this,"HelpFile",`
#### 帮助
- 请上传excel，word,表单图片文件，AI将会根据内容，自动生成内容.
`);i(this,"SelectAttrs",`
#### 帮助
- 系统根据提示词，生成如下字段.
#### 数据存储
- int类型的枚举值是常用的数据类型，ccfrom是格式化的存储到数据表里.
- 创建一个int类型的字段，用于存储枚举的数据.
`);this.PageTitle="AI流程"}Init(){return A(this,null,function*(){this.AddGroup("A","AI流程"),this.TextArea("AIFlow","输入提示词",this.WordAlert,"提示词","我要创建一个请假流程，包括但不限于：填写申请单、部门审批、人力资源审批等节点。","请点击帮助参考如何输入提示词？"),this.TextArea("AIFlow.Frm","输入表单要求",this.WordAlert,"提示词","创建请假表单，包括但不限于如下字段：请假日期从、到、请假天数、请假原因。","请点击帮助参考如何输入提示词？"),this.FileUpload("File","根据文件生成流程","请上传Excel,word,图片文件.",this.HelpFile),this.AddGroup("B","提示词参考"),this.TextArea("Demo1","用车审批流程",this.WordAlert,"提示词",this.AlertCar,"请点击帮助参考如何输入提示词？"),this.Table("Demo1.SelectedAttrs","选择字段",this.SelectAttrs,!0,this.GenerNodes),this.TextArea("QingJia","请假流程",this.WordAlert,"请输入流程要求",this.AlertQingJia0,"请点击帮助参考如何输入提示词？"),this.TextArea("QingJia.Frm","表单要求",this.WordAlert,"表单要求",this.AlertQingJia1,"请点击帮助参考如何输入提示词？"),this.TextArea("Demo3","收文流程",this.WordAlert,"提示词",this.AlertWenShouFlow,"请点击帮助参考如何输入提示词？"),this.Table("Demo3.SelectedAttrs","选择字段",this.SelectAttrs,!0,this.GenerNodes)})}GenerNodes(){return A(this,null,function*(){const t=new c("BP.WF.HttpHandler.WF_Admin_AI");t.AddPara("FlowNo",this.RequestVal("FlowNo"));let e=this.RequestVal("tb1","AIFlow");e||(e=this.RequestVal("tb1","Demo1")),e||(e=this.RequestVal("tb1","QingJia")),e||(e=this.RequestVal("tb1","Demo3")),t.AddPara("Words",e);const d=yield t.DoMethodReturnJson("AiFlow_GenerNodes");return JSON.stringify(d)})}GenerSorts(){return A(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,e,d,m,W){return A(this,null,function*(){const a=t||"";if(a==="AIFlow.Frm"){const r=this.RequestVal("tb1","AIFlow"),n=this.RequestVal("tb1","AIFlow.Frm"),s=new c("BP.WF.HttpHandler.WF_Admin_AI");s.AddPara("SortNo",this.RequestVal("SortNo")),s.AddPara("FlowWords",r),s.AddPara("FrmWords",n);const F=yield s.DoMethodReturnString("AiFlow_SaveFlow"),u=N.UrlFlowD(F);return new h(w.OpenUrlByNewWindow,u)}if(a==="QingJia.Frm"){const r=this.RequestVal("tb1","QingJia"),n=this.RequestVal("tb1","QingJia.Frm"),s=new c("BP.WF.HttpHandler.WF_Admin_AI");s.AddPara("SortNo",this.RequestVal("SortNo")),s.AddPara("FlowWords",r),s.AddPara("FrmWords",n);const F=yield s.DoMethodReturnString("AiFlow_SaveFlow"),u=N.UrlFlowD(F);return new h(w.OpenUrlByNewWindow,u)}return a==="File"?new h(w.Error,"该功能规划中：根据文件生成流程。"):new h(w.DoNothing,"")})}}export{f as GPN_AIFlowNew};
