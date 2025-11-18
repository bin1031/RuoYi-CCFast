var p=Object.defineProperty;var N=(l,s,t)=>s in l?p(l,s,{enumerable:!0,configurable:!0,writable:!0,value:t}):l[s]=t;var a=(l,s,t)=>N(l,typeof s!="symbol"?s+"":s,t);var d=(l,s,t)=>new Promise((e,n)=>{var c=r=>{try{i(t.next(r))}catch(o){n(o)}},m=r=>{try{i(t.throw(r))}catch(o){n(o)}},i=r=>r.done?e(r.value):Promise.resolve(r.value).then(c,m);i((t=t.apply(l,s)).next())});import{V as P,t as W,G as F,k as u}from"./entry/index-DY8n7aG7-1763381859104.js";import A from"./HttpHandler-DQVyOxyJ.js";import"./vue-D0O2LKXO.js";import"./antd-BlWSGu0I.js";class g extends P{constructor(){super("GPN_AIFlowNew");a(this,"AlertCar",`
    我要做一个车辆申请流程，如
    员工审批路线： 填写申请、部门审批、办公室审批、反馈给申请人.
    `);a(this,"AlertEmp",`
    我要做一个员工入职流程。
    `);a(this,"AlertQingJia0",`
    请假流程，流程节点包括，填写申请单、部门审批、人力资源审批、反馈给申请人节点等，请补齐。
    `);a(this,"AlertQingJia1",`
    请假表单内容包括，请假日期从，到，请假天数，请假原因，请假类型等内容。
   `);a(this,"WordAlert",`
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
`);a(this,"HelpFile",`
#### 帮助
- 请上传excel，word,表单图片文件，AI将会根据内容，自动生成内容.
`);a(this,"SelectAttrs",`
#### 帮助
- 系统根据提示词，生成如下字段.
#### 数据存储
- int类型的枚举值是常用的数据类型，ccfrom是格式化的存储到数据表里.
- 创建一个int类型的字段，用于存储枚举的数据.
`);this.PageTitle="AI流程"}Init(){return d(this,null,function*(){this.AddGroup("A","AI流程"),this.TextArea("AIFlow","输入提示词",this.WordAlert,"提示词","我要创建一个请假流程 包括但不限于：填写申请单、部门审批、人力资源审批等节点。","请点击帮助参考如何输入提示词?"),this.TextArea("AIFlow.Frm","输入表单要求",this.WordAlert,"提示词","创建请假表单，包括但不限于如下字段：请假日期从、到、请假天数、请假原因。","请点击帮助参考如何输入提示词?"),this.FileUpload("File","根据文件生成流程","请上传Excel,word,图片文件.",this.HelpFile),this.AddGroup("B","提示词参考"),this.TextArea("Demo1","用车审批流程",this.WordAlert,"提示词",this.AlertCar,"请点击帮助参考如何输入提示词?"),this.Table("Demo1.SelectedAttrs","选择字段",this.SelectAttrs,!0,this.GenerNodes),this.TextArea("QingJia","请假流程",this.WordAlert,"请输入流程要求",this.AlertQingJia0,"请点击帮助参考如何输入提示词?"),this.TextArea("QingJia.Frm","表单要求",this.WordAlert,"表单要求",this.AlertQingJia1,"请点击帮助参考如何输入提示词?"),this.TextArea("Demo3","收文流程",this.WordAlert,"提示词",this.AlertQingJia1,"请点击帮助参考如何输入提示词?"),this.Table("Demo3.SelectedAttrs","选择字段",this.SelectAttrs,!0,this.GenerNodes)})}GenerNodes(){return d(this,null,function*(){const t=new A("BP.WF.HttpHandler.WF_Admin_AI");t.AddPara("FlowNo",this.RequestVal("FlowNo"));let e=this.RequestVal("tb1","AIFlow");(e==null||e==null||e=="")&&(e=this.RequestVal("tb1","Demo1")),(e==null||e==null||e=="")&&(e=this.RequestVal("tb1","Demo2")),(e==null||e==null||e=="")&&(e=this.RequestVal("tb1","Demo3")),t.AddPara("Words",e);const n=yield t.DoMethodReturnJson("AiFlow_GenerNodes");return JSON.stringify(n)})}GenerSorts(){return d(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,e,n,c,m){return d(this,null,function*(){if(t=="AIFlow.Frm"){const i=this.RequestVal("tb1","AIFlow"),r=this.RequestVal("tb1","AIFlow.Frm"),o=new A("BP.WF.HttpHandler.WF_Admin_AI");o.AddPara("SortNo",this.RequestVal("SortNo")),o.AddPara("FlowWords",i),o.AddPara("FrmWords",r);const h=yield o.DoMethodReturnString("AiFlow_SaveFlow"),w=W.UrlFlowD(h);return new F(u.OpenUrlByNewWindow,w)}if(t.includes("QingJia.Frm")){const i=this.RequestVal("tb1","QingJia"),r=this.RequestVal("tb1","QingJia.Frm"),o=new A("BP.WF.HttpHandler.WF_Admin_AI");o.AddPara("SortNo",this.RequestVal("SortNo")),o.AddPara("FlowWords",i),o.AddPara("FrmWords",r);const h=yield o.DoMethodReturnString("AiFlow_SaveFlow"),w=W.UrlFlowD(h);return new F(u.OpenUrlByNewWindow,w)}if(t=="File"){alert("开发中.");const i=new A("BP.WF.HttpHandler.Admin_AI");i.AddFile(this.UploadFile),i.AddPara("FlowNo",this.RequestVal("FlowNo"));let r=yield i.DoMethodReturnString("AiFlow_File");return typeof r=="string"&&r.includes("@")&&(r=r.split("@").join(`
`)),new F(u.Message,r)}})}}export{g as GPN_AIFlowNew};
