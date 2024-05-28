var c=Object.defineProperty;var h=(s,r,e)=>r in s?c(s,r,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[r]=e;var n=(s,r,e)=>(h(s,typeof r!="symbol"?r+"":r,e),e);var m=(s,r,e)=>new Promise((p,a)=>{var d=t=>{try{o(e.next(t))}catch(i){a(i)}},l=t=>{try{o(e.throw(t))}catch(i){a(i)}},o=t=>t.done?p(t.value):Promise.resolve(t.value).then(d,l);o((e=e.apply(s,r)).next())});import{aX as N,H as x,aq as _,ar as g}from"./entry/index-BMprQAxk-1716860382361.js";import{f as I}from"./antd-Bp9C0Vyj.js";import"./vue-BELWaG5H.js";class T extends N{constructor(){super("GPN_ImpOrg");n(this,"Imp",`
  #### 帮助
   - 上传模板、选择模式进行导入流程操作.
  ##### 选择模式说明
   - 作为新流程导入1：由ccbpm自动生成新的流程编号
   - 作为新流程导入2：使用流程模版里面的流程编号，如果该编号已经存在系统则会提示错误
   - 作为新流程导入3：使用流程模版里面的流程编号，如果该编号已经存在系统则会覆盖此流程
  `);n(this,"BPMN2",`
  #### 帮助
  - 导入符合bpmn2.0格式的文件.
  `);this.PageTitle="导入组织数据"}Init(){this.AddGroup("A","导入"),this.FileUpload("ImpOrgExcel","导入本机Excel模板","请上传符合ccbpm组织结构格式的模板数据",this.Imp),this.TextBox3_NameNoNote("ImpDingDing","钉钉组织",this.HelpTodo,"","规划中","Key2","Key3",""),this.TextBox3_NameNoNote("ImpWeiXin","企业组织",this.HelpTodo,"","规划中","Key2","Key3",""),this.TextBox3_NameNoNote("ImpHongShu","小红书",this.HelpTodo,"","规划中","Key2","Key3","")}GenerSorts(){return m(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,p,a,d,l){return m(this,null,function*(){if(e=="ImpOrgExcel")try{const o=new x("BP.WF.HttpHandler.WF_Admin_AttrFlow");o.AddFile(this.UploadFile),o.AddPara("FK_Sort",p),o.AddPara("ImpWay",a);const t=yield o.DoMethodReturnString("Imp_Done");return new _(g.Message,(t==null?void 0:t.Msg)||"导入成功")}catch(o){I.error(o)}})}}export{T as GPN_ImpOrg};
