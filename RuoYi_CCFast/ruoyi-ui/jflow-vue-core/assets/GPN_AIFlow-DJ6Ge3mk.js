var R=Object.defineProperty;var f=(a,i,t)=>i in a?R(a,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[i]=t;var n=(a,i,t)=>f(a,typeof i!="symbol"?i+"":i,t);var F=(a,i,t)=>new Promise((e,w)=>{var p=o=>{try{s(t.next(o))}catch(r){w(r)}},W=o=>{try{s(t.throw(o))}catch(r){w(r)}},s=o=>o.done?e(o.value):Promise.resolve(o.value).then(p,W);s((t=t.apply(a,i)).next())});import{V as P,t as S,G as c,k as N}from"./entry/index-B6rqEUac-1763899207088.js";import h from"./HttpHandler-DJfCaiUL.js";import{Menu as I}from"./Menu-DJtVAzY7.js";import{Flow as _}from"./Flow-DHgj1yey.js";import"./vue-D0O2LKXO.js";import"./antd-BlWSGu0I.js";import"./PCenter-D9pSBoot.js";import"./PowerCenter-CJiX6DtS.js";class J extends P{constructor(){super("GPN_AIFlow");n(this,"AlertCar",`
    我要做一个车辆申请流程，如
    员工审批路线： 填写申请、部门审批、办公室审批、反馈给申请人.
    `);n(this,"AlertEmp",`
    我要做一个员工入职流程。
    `);n(this,"AlertQingJia0",`
    请假流程，流程节点包括，填写申请单、部门审批、人力资源审批、反馈给申请人节点等，请补齐。
    `);n(this,"AlertQingJia1",`
    请假表单内容包括，请假日期从，到，请假天数，请假原因，请假类型等内容。
   `);n(this,"WordAlert",`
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
`);n(this,"HelpFile",`
#### 帮助
  - 请上传excel，word,表单图片文件，AI将会根据内容，自动生成内容.
  `);n(this,"SelectAttrs",`
#### 帮助
- 系统根据提示词，生成如下字段.
#### 数据存储
- int类型的枚举值是常用的数据类型，ccfrom是格式化的存储到数据表里.
- 创建一个int类型的字段，用于存储枚举的数据.
  `);this.PageTitle="AI流程"}Init(){return F(this,null,function*(){this.AddGroup("A","AI流程"),this.TextArea("AIFlow","输入提示词",this.WordAlert,"提示词","我要创建一个请假流程 包括但不限于：填写申请单，部门审批，人力资源审批等节点。","请点击帮助参考如何输入提示词?"),this.TextArea("AIFlow.Frm","输入表单要求",this.WordAlert,"提示词","创建请假表单，包括但不限于如下字段：请假日期从、到、请假天数请假原因。","请点击帮助参考如何输入提示词?"),this.FileUpload("File","根据文件生成表单","请上传Excel,word,图片文件.",this.HelpFile),this.AddGroup("B","提示词参考"),this.TextArea("Demo1","用车审批流程",this.WordAlert,"提示词",this.AlertCar,"请点击帮助参考如何输入提示词?"),this.Table("Demo1.SelectedAttrs","选择字段",this.SelectAttrs,!0,this.GenerNodes),this.TextArea("QingJia","请假流程",this.WordAlert,"请输入流程要求",this.AlertQingJia0,"请点击帮助参考如何输入提示词?"),this.TextArea("QingJia.Frm","表单要求",this.WordAlert,"表单要求",this.AlertQingJia1,"请点击帮助参考如何输入提示词?"),this.TextArea("Demo3","收文流程",this.WordAlert,"提示词",this.AlertQingJia1,"请点击帮助参考如何输入提示词?"),this.Table("Demo3.SelectedAttrs","选择字段",this.SelectAttrs,!0,this.GenerNodes)})}GenerNodes(){return F(this,null,function*(){const t=new h("BP.WF.HttpHandler.WF_Admin_AI");t.AddPara("FlowNo",this.RequestVal("FlowNo"));let e=this.RequestVal("tb1","AIFlow");(e==null||e==null||e=="")&&(e=this.RequestVal("tb1","Demo1")),(e==null||e==null||e=="")&&(e=this.RequestVal("tb1","Demo2")),(e==null||e==null||e=="")&&(e=this.RequestVal("tb1","Demo3")),t.AddPara("Words",e);const w=yield t.DoMethodReturnJson("AiFlow_GenerNodes");return JSON.stringify(w)})}GenerSorts(){return F(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,e,w,p,W){return F(this,null,function*(){if(t=="AIFlow.Frm"){const s=this.RequestVal("tb1","AIFlow"),o=this.RequestVal("tb1","AIFlow.Frm"),r=new h("BP.WF.HttpHandler.WF_Admin_AI");r.AddPara("SortNo",this.RequestVal("SortNo")),r.AddPara("FlowWords",s),r.AddPara("FrmWords",o);const d=yield r.DoMethodReturnString("AiFlow_SaveFlow");if(this.RequestVal("SystemNo")!=""){const m=new _(d);m.No=d;const A=d;yield m.RetrieveFromDBSources();const l=new I;l.Name=m.Name,l.Alias="SearchFlow"+A,l.UrlPath="/src/WF/Rpt/SearchFlow.vue?FlowNo="+A,l.UrlExt=`/SearchFlow_${A}?FlowNo=${A}`,l.ModuleNo=this.RequestVal("ModelNo"),l.SystemNo=this.RequestVal("SystemNo"),l.MenuModel="RefFlow",l.FlowNo=A,l.IsEnable=1,l.SetPara("FlowNo",A),yield l.Insert()}const u=S.UrlFlowD(d);return new c(N.OpenUrlByNewWindow,u)}if(t.includes("QingJia.Frm")){const s=this.RequestVal("tb1","QingJia"),o=this.RequestVal("tb1","QingJia.Frm"),r=new h("BP.WF.HttpHandler.WF_Admin_AI");r.AddPara("SortNo",this.RequestVal("SortNo")),r.AddPara("FlowWords",s),r.AddPara("FrmWords",o);const d=yield r.DoMethodReturnString("AiFlow_SaveFlow"),u=S.UrlFlowD(d);return new c(N.OpenUrlByNewWindow,u)}if(t=="File"){alert("开发中.");const s=new h("BP.WF.HttpHandler.Admin_AI");s.AddFile(this.UploadFile),s.AddPara("FlowNo",this.RequestVal("FlowNo"));let o=yield s.DoMethodReturnString("AiFlow_File");return typeof o=="string"&&o.includes("@")&&(o=o.split("@").join(`
`)),new c(N.Message,o)}})}}export{J as GPN_AIFlow};
