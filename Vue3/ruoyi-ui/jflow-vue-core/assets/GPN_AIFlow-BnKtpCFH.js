var W=Object.defineProperty;var p=(l,s,t)=>s in l?W(l,s,{enumerable:!0,configurable:!0,writable:!0,value:t}):l[s]=t;var a=(l,s,t)=>(p(l,typeof s!="symbol"?s+"":s,t),t);var d=(l,s,t)=>new Promise((r,n)=>{var u=e=>{try{i(t.next(e))}catch(o){n(o)}},c=e=>{try{i(t.throw(e))}catch(o){n(o)}},i=e=>e.done?r(e.value):Promise.resolve(e.value).then(u,c);i((t=t.apply(l,s)).next())});import{aX as g,aq as h,ar as w}from"./entry/index-BMprQAxk-1716860382361.js";import A from"./HttpHandler-ynazP8yd.js";import"./vue-BELWaG5H.js";import"./antd-Bp9C0Vyj.js";class _ extends g{constructor(){super("GPN_AIFlow");a(this,"AlertCar",`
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
  - 字段附件，附件以字段名的形式在页面中显示; 
  #### 图例
  ![输入图片说明](/resource/WF/Admin/FrmLogic/SFTable/Img/Ath1.png "屏幕截图.png") 
  #### 数据存储
  - 附件的默认保存在web服务器上。
  - 可以保存到ftp服务器上, ftp的服务器的连接配置在全局的配置文件中。
  - 如果需要保存到数据库，就需要考虑数据库的存储与备份的问题，文件将会存储在 Sys_FrmAttachmentDB 表中。
    `);a(this,"HelpFile",`
    #### 帮助
    - 请上传excel，word,表单图片文件，AI将会根据内容，自动生成内容.
  `);a(this,"SelectAttrs",`
  #### 帮助
  - 系统根据提示词，生成如下字段.
  #### 数据存储
  - int类型的枚举值是常用的数据类型，ccfrom是格式化的存储到数据表里.
  - 创建一个int类型的字段，用于存储枚举的数据.
    `);this.PageTitle="AI流程"}Init(){return d(this,null,function*(){this.AddGroup("A","AI流程");const t="我要创建一个: 请假流程, 包含：填写申请单，部门审批，人力资源审批，等节点。";this.TextArea("AIFlow","输入提示词",this.WordAlert,"提示词",t,"请点击帮助参考如何输入提示词?"),this.TextArea("AIFlow.Frm","输入表单要求",this.WordAlert,"提示词",t,"请点击帮助参考如何输入提示词?"),this.FileUpload("File","根据文件生成表单","请上传Excel,word,图片文件.",this.HelpFile),this.AddGroup("B","提示词参考"),this.TextArea("Demo1","用车审批流程",this.WordAlert,"提示词",this.AlertCar,"请点击帮助参考如何输入提示词?"),this.Table("Demo1.SelectedAttrs","选择字段",this.SelectAttrs,!0,this.GenerNodes),this.TextArea("QingJia","请假流程",this.WordAlert,"请输入流程要求",this.AlertQingJia0,"请点击帮助参考如何输入提示词?"),this.TextArea("QingJia.Frm","表单要求",this.WordAlert,"表单要求",this.AlertQingJia1,"请点击帮助参考如何输入提示词?"),this.TextArea("Demo3","收文流程",this.WordAlert,"提示词",this.AlertQingJia1,"请点击帮助参考如何输入提示词?"),this.Table("Demo3.SelectedAttrs","选择字段",this.SelectAttrs,!0,this.GenerNodes)})}GenerNodes(){return d(this,null,function*(){const t=new A("BP.WF.HttpHandler.WF_Admin_AI");t.AddPara("FlowNo",this.RequestVal("FlowNo"));let r=this.RequestVal("tb1","AIFlow");(r==null||r==null||r=="")&&(r=this.RequestVal("tb1","Demo1")),(r==null||r==null||r=="")&&(r=this.RequestVal("tb1","Demo2")),(r==null||r==null||r=="")&&(r=this.RequestVal("tb1","Demo3")),t.AddPara("Words",r);const n=yield t.DoMethodReturnJson("AiFlow_GenerNodes");return JSON.stringify(n)})}GenerSorts(){return d(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,r,n,u,c){return d(this,null,function*(){if(t=="AIFlow.Frm"){const i=this.RequestVal("tb1","AIFlow"),e=this.RequestVal("tb1","AIFlow.Frm"),o=new A("BP.WF.HttpHandler.WF_Admin_AI");o.AddPara("SortNo",this.RequestVal("SortNo")),o.AddPara("FlowWords",i),o.AddPara("FrmWords",e);const F="/#/WF/Designer/EditFlow?FlowNo="+(yield o.DoMethodReturnString("AiFlow_SaveFlow"));return new h(w.OpenUrlByNewWindow,F)}if(t.includes("QingJia.Frm")){const i=this.RequestVal("tb1","QingJia"),e=this.RequestVal("tb1","QingJia.Frm"),o=new A("BP.WF.HttpHandler.WF_Admin_AI");o.AddPara("SortNo",this.RequestVal("SortNo")),o.AddPara("FlowWords",i),o.AddPara("FrmWords",e);const F="/#/WF/Designer/EditFlow?FlowNo="+(yield o.DoMethodReturnString("AiFlow_SaveFlow"));return new h(w.OpenUrlByNewWindow,F)}if(t=="File"){alert("开发中.");const i=new A("BP.WF.HttpHandler.Admin_AI");i.AddFile(this.UploadFile),i.AddPara("FlowNo",this.RequestVal("FlowNo"));let e=yield i.DoMethodReturnString("AiFlow_File");return typeof e=="string"&&e.includes("@")&&(e=e.split("@").join(`
`)),new h(w.Message,e)}})}}export{_ as GPN_AIFlow};
