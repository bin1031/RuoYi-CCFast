var n=Object.defineProperty;var h=(s,e,t)=>e in s?n(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var i=(s,e,t)=>h(s,typeof e!="symbol"?e+"":e,t);var r=(s,e,t)=>new Promise((a,c)=>{var x=o=>{try{p(t.next(o))}catch(l){c(l)}},m=o=>{try{p(t.throw(o))}catch(l){c(l)}},p=o=>o.done?a(o.value):Promise.resolve(o.value).then(x,m);p((t=t.apply(s,e)).next())});import{P as I}from"./entry/index-Bji4p783-1752833097746.js";import"./vue-Csu46N3s.js";import"./antd-B3yMtpc6.js";class _ extends I{constructor(){super("GPN_KMDtl");i(this,"Imp",`
  #### 帮助
   - 从其他部门的人员里导入人员，放入本部门中.
   - 一个人拥有多个部门.
  `);i(this,"ImpExcel",`
  #### 帮助
   - 从excel导入数据.
   - 按照ccbpm的excel格式要求.
   - 格式文件位于 . 完善测试该方法.
  `);this.PageTitle="新建知识"}Init(){return r(this,null,function*(){this.AddGroup("A","知识类别"),this.TextBox2_NameNo("Docs","文章",this.HelpUn,"","登录账号","人员名称",""),this.FileUpload("ImpExcel","文档附件","请上传符合格式的Excel文件.",this.ImpExcel)})}GenerSorts(){return r(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,a,c,x,m){return r(this,null,function*(){})}}export{_ as GPN_KMDtl};
