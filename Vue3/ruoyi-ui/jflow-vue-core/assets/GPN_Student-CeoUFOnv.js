var E=Object.defineProperty;var D=(r,s,e)=>s in r?E(r,s,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[s]=e;var p=(r,s,e)=>D(r,typeof s!="symbol"?s+"":s,e);var m=(r,s,e)=>new Promise((c,a)=>{var N=i=>{try{o(e.next(i))}catch(t){a(t)}},u=i=>{try{o(e.throw(i))}catch(t){a(t)}},o=i=>i.done?c(i.value):Promise.resolve(i.value).then(N,u);o((e=e.apply(r,s)).next())});import{bb as B,G as T,l as d,D as f,W as n,a4 as y}from"./entry/index-C_RM7np7-1736749489674.js";import{GloComm as h}from"./GloComm-CLviCZho.js";import{Student as S}from"./Student-CICAgjZb.js";import R from"./Dev2InterfaceCCBill-CY-H8-v_.js";import"./vue-CFLg8W-6.js";import"./antd-Bx0gJLvA.js";import"./FrmTrack-Drld-fOL.js";import"./DBAccess-09yUeO86.js";import"./SFTable-CVRf2lVj.js";import"./SFDBSrc-EUpGZjhG.js";import"./SFPara-BpQKt-U1.js";import"./SFColumn-379yQWjj.js";import"./MapAttr-DpxWWG8_.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-BTToeB0W.js";import"./Resume-BNxLyEGO.js";import"./ShengFen-DZxQ6wK6.js";import"./City-CLhSEQdY.js";import"./Dev2Interface-B83P9T6I.js";import"./BanJi-DocC7uVZ.js";import"./Honor-DetB9ZVn.js";import"./StudentKeMu-DZ3Vkc-b.js";import"./KeMu-CAxhhywu.js";import"./GL_Todolist-Cc3DMfRm.js";import"./PageBaseGenerList-BsNvn0uE.js";import"./Flow-BaDZ1W-u.js";import"./index-CI98-JVy.js";import"./Member-p8fG48Q7.js";import"./FrmAttachmentDB-DOlh_sU-.js";class et extends B{constructor(){super("GPN_Student");p(this,"Daily",`
  #### 帮助
   - 有科目作为明细，记账人员都可以记账，有项目组人员范围。
   - 没有时限要求，每个人的工作按照时间段记账，可以按照科目汇总项目成本，比如研发类项目，日常持续的投入。
 
  `);p(this,"Section",`
  #### 帮助
   - 有先后顺序，不同工种协作完成，有一定的时限要求 
   - 比如开发类项目 技术支持类项目，有一定的明确的目标，类似于，project项目管理。 
   
  `);p(this,"Nondeterminacy",`
  #### 帮助 
  - 有目标，没有时限，多人协作，有项目里程碑，完成度. 
  - 比如，客户跟踪类型项目，项目组有明确的人员分工，但是没有顺序，没有时限。不同的角色协助完成一个客户的跟踪，有完成度，概率，有阶段。
  `);p(this,"Task",`
  #### 帮助
   - 也称为简单项目或者不确定性项目，没有模式的临时性任务，
    - 比如 申报知识产权，找几个人协作完成，可以有固定时限，每个子任务分给不同的人，处理完毕后需要汇报，认可，确认，可以树形结构的分发收回，子任务数不确定。
  `);this.PageTitle="新建学生",this.ForEntityClassID="TS.Demo.Student"}getZZMM(){return m(this,null,function*(){return JSON.stringify([{No:"0",Name:"团员"},{No:"1",Name:"党员"}])})}Init(){return m(this,null,function*(){this.AddGroup("A","选择方式"),this.TextBox2_NameNo("NoName","输入账号",this.Daily,"","学生编号","学生名称",""),this.SelectItemsByList("NoName.BanJi","选择班级",this.HelpTodo,!1,"SELECT No,Name FROM Demo_BanJi ");const e=[{No:"0",Name:"男"},{No:"1",Name:"女"},{No:"2",Name:"未知"}];this.SelectItemsByList("NoName.BanJi.XB","性别",this.HelpTodo,!1,JSON.stringify(e)),this.SelectItemsByList("NoName.BanJi.XB.ZZMM","政治面貌",this.HelpTodo,!1,this.getZZMM),this.SelectItemsByList("EmpList","单选-账户列表",this.HelpTodo,!1,"SELECT * FROM Port_Emp "),this.Table("EmpListTable","Table-账户列表",this.HelpTodo,!1,"SELECT * FROM Port_Emp "),this.AddGoToUrl("GoTo","转到新建页面",h.UrlEn("TS.Demo.Student","")),this.AddGroup("B","批量导入"),this.FileUpload("ImpExcel","导入Excel","请上传符合格式的Excel文件.",this.HelpTodo)})}GenerSorts(){return m(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,c,a,N,u){return m(this,null,function*(){if(e==="NoName"){const o=N;if((yield new S(o).IsExits())==!0)return new T(d.Error,"学生人员编号["+o+"],已经存在.")}if(e==="NoName.BanJi"){const o=this.RequestVal("tb2","NoName"),i=this.RequestVal("tb1","NoName"),t=new S(o);return t.BanJiNo=a,t.BanJiNoT=N,t.Name=i,t.No=o,t.RDT=f.CurrentDateTime,t.RecNo=n.No,t.RecName=n.Name,t.RecDeptNo=n.DeptNo,t.RecDeptName=n.DeptName,t.OrgNo=n.OrgNo,yield t.DirectInsert(),yield R.WriteTrack("Demo_Student",t.No,"创建记录."),new T(d.GoToUrl,h.UrlEn("TS.Demo.Student",o))}if(e==="Imp"){const o=this.RequestVal("DeptNo");a.split(",").forEach(t=>m(this,null,function*(){const l=new y(o+"_"+t);(yield l.RetrieveFromDBSources())==0&&(l.FK_Dept=o,l.FK_Emp=t,yield l.Insert())}))}})}}export{et as GPN_Student};
