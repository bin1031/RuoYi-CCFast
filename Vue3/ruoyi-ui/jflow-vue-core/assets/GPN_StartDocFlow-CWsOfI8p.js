var F=Object.defineProperty;var N=(a,o,t)=>o in a?F(a,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[o]=t;var m=(a,o,t)=>(N(a,typeof o!="symbol"?o+"":o,t),t);var c=(a,o,t)=>new Promise((d,s)=>{var n=e=>{try{l(t.next(e))}catch(i){s(i)}},p=e=>{try{l(t.throw(e))}catch(i){s(i)}},l=e=>e.done?d(e.value):Promise.resolve(e.value).then(n,p);l((t=t.apply(a,o)).next())});import{PageBaseGroupNew as P,GPNReturnObj as h,GPNReturnType as u}from"./PageBaseGroupNew-C1f2Dqas.js";import D from"./HttpHandler-DiV-Tj7X.js";import{f as I}from"./antd-CNeq-Lum.js";import"./Group-D-E0jV6Y.js";import"./Page-BJaEdL3h.js";import"./EnumLab-mdeofZu2.js";import"./entry/index-BSHCvnYS-1715227668914.js";import"./vue-BELWaG5H.js";import"./Events-D9tOL1Ad.js";class y extends P{constructor(){super("GPN_StartDocFlow");m(this,"DocHelp",`
  #### 帮助
  - 字段附件，附件以字段名的形式在页面中显示; 
  #### 图例
  ![输入图片说明](/resource/WF/Admin/FrmLogic/SFTable/Img/Ath1.png "屏幕截图.png") 
  #### 数据存储
  - 附件的默认保存在web服务器上。
  - 可以保存到ftp服务器上, ftp的服务器的连接配置在全局的配置文件中。
  - 如果需要保存到数据库，就需要考虑数据库的存储与备份的问题，文件将会存储在 Sys_FrmAttachmentDB 表中。
 
    `);m(this,"HelpLocal",`
  #### 帮助
  - 填写格式1: 团员,党员,群众
  - 系统解析为: 0是团员，1是党员，2是群众.
  - 填写格式2: @0=团员@1=党员@2=群众
  - 系统解析为: 0是团员，1是党员，2是群众，这样就可以自己定义枚举值.
  #### 数据存储
  - int类型的枚举值是常用的数据类型，ccfrom是格式化的存储到数据表里.
  - 创建一个int类型的字段，用于存储枚举的数据.
    `);this.PageTitle="发起公文流程"}Init(){return c(this,null,function*(){this.AddGroup("A","公文模板"),this.Table("SelectOne","选择模板",this.DocHelp,!1,yield this.SelectOne()),this.FileUpload("ImpFile","导入模板","请导入本机的文件.",this.HelpLocal)})}SelectOne(){return c(this,null,function*(){const t=this.RequestVal("FlowNo"),d=this.RequestVal("WorkID"),s=this.RequestVal("NodeID"),n=new D("BP.WF.HttpHandler.WF_WorkOpt");n.AddPara("WorkID",d),n.AddPara("FlowNo",t),n.AddPara("NodeID",s);const p=yield n.DoMethodReturnJson("GPN_DocTemplates");return JSON.stringify(p)})}GenerSorts(){return c(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,d,s,n,p){return c(this,null,function*(){const l=this.RequestVal("FlowNo"),e=this.RequestVal("WorkID"),i=this.RequestVal("NodeID");if(t==="SelectOne"){const r="";return new h(u.GoToUrl,r)}if(t=="ImpOrgExcel")try{const r=new D("BP.WF.HttpHandler.WF_WorkOpt");r.AddFile(this.UploadFile),r.AddPara("FlowNo",l),r.AddPara("WorkID",e),r.AddPara("nodeID",i);const f=yield r.DoMethodReturnString("GPN_DocUpload"),w="";return new h(u.GoToUrl,w)}catch(r){I.error(r)}})}}export{y as GPN_StartDocFlow};
