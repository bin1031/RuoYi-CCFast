var D=Object.defineProperty;var B=(i,a,e)=>a in i?D(i,a,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[a]=e;var N=(i,a,e)=>B(i,typeof a!="symbol"?a+"":a,e);var n=(i,a,e)=>new Promise((l,r)=>{var c=s=>{try{o(e.next(s))}catch(t){r(t)}},u=s=>{try{o(e.throw(s))}catch(t){r(t)}},o=s=>s.done?l(s.value):Promise.resolve(s.value).then(c,u);o((e=e.apply(i,a)).next())});import{P as y,p as d,G as S,k as h,o as f,W as m,am as G}from"./entry/index-Bji4p783-1752833097746.js";import{Student as T}from"./Student-CQgrFAH5.js";import _ from"./Dev2InterfaceCCBill-DzCVIXcF.js";import"./vue-Csu46N3s.js";import"./antd-B3yMtpc6.js";import"./BanJi-CEYQCiP5.js";import"./FrmAttachmentDB-BlKinpvD.js";import"./KeMu-B8gFciT1.js";class Z extends y{constructor(){super("GPN_Student");N(this,"Daily",`
  #### 帮助
   - 有科目作为明细，记账人员都可以记账，有项目组人员范围。
   - 没有时限要求，每个人的工作按照时间段记账，可以按照科目汇总项目成本，比如研发类项目，日常持续的投入。
  `);N(this,"Section",`
  #### 帮助
   - 有先后顺序，不同工种协作完成，有一定的时限要求。
   - 比如开发类项目、技术支持类项目，有一定的明确的目标，类似于project项目管理。 
  `);N(this,"Nondeterminacy",`
  #### 帮助 
  - 有目标，没有时限，多人协作，有项目里程碑、完成度。
  - 比如：客户跟踪类型项目，项目组有明确的人员分工，但是没有顺序，没有时限。不同的角色协助完成一个客户的跟踪，有完成度、概率，有阶段。
  `);N(this,"Task",`
  #### 帮助
  - 也称为简单项目或者不确定性项目，没有模式的临时性任务。
  - 比如：申报知识产权，找几个人协作完成，可以有固定时限，每个子任务分给不同的人，处理完毕后需要汇报、认可、确认，可以树形结构的分发收回，子任务数不确定。
  `);this.PageTitle="新建学生",this.ForEntityClassID="TS.Demo.Student"}getZZMM(){return n(this,null,function*(){return JSON.stringify([{No:"0",Name:"团员"},{No:"1",Name:"党员"}])})}Init(){return n(this,null,function*(){this.AddGroup("A","选择方式"),this.TextBox2_NameNo("NoName","输入账号模式新建",this.Daily,"","学生编号","学生名称",""),this.SelectItemsByList("NoName.BanJi","选择班级",this.HelpTodo,!1,"DemoStudent_Student_BanJi");const e=[{No:"0",Name:"男"},{No:"1",Name:"女"},{No:"2",Name:"未知"}];this.SelectItemsByList("NoName.BanJi.XB","性别",this.HelpTodo,!1,JSON.stringify(e)),this.SelectItemsByList("NoName.BanJi.XB.ZZMM","政治面貌",this.HelpTodo,!1,this.getZZMM),this.AddGoToUrl("GoTo","默认模式新建",d.UrlEn("TS.Demo.Student","","")),this.AddGroup("B","批量导入"),this.FileUpload("ImpExcel","导入Excel","请上传符合格式的Excel文件.",this.HelpTodo)})}GenerSorts(){return n(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,l,r,c,u){return n(this,null,function*(){if(e==="NoName"){const o=c;if((yield new T(o).IsExits())==!0)return new S(h.Error,"学生人员编号["+o+"],已经存在.")}if(e==="NoName.BanJi"){const o=this.RequestVal("tb2","NoName"),s=this.RequestVal("tb1","NoName"),t=new T(o);return t.BanJiNo=r,t.BanJiNoT=c,t.Name=s,t.No=o,t.RDT=f.CurrentDateTime,t.RecNo=m.No,t.RecName=m.Name,t.RecDeptNo=m.DeptNo,t.RecDeptName=m.DeptName,t.OrgNo=m.OrgNo,yield t.DirectInsert(),yield _.WriteTrack("Demo_Student",t.No,"创建记录."),new S(h.GoToUrl,d.UrlEn("TS.Demo.Student",o))}if(e==="Imp"){const o=this.RequestVal("DeptNo");r.split(",").forEach(t=>n(this,null,function*(){const p=new G(o+"_"+t);(yield p.RetrieveFromDBSources())==0&&(p.FK_Dept=o,p.FK_Emp=t,yield p.Insert())}))}})}}export{Z as GPN_Student};
