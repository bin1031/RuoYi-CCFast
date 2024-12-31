var E=Object.defineProperty;var D=(r,s,e)=>s in r?E(r,s,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[s]=e;var n=(r,s,e)=>D(r,typeof s!="symbol"?s+"":s,e);var m=(r,s,e)=>new Promise((c,a)=>{var N=i=>{try{o(e.next(i))}catch(t){a(t)}},u=i=>{try{o(e.throw(i))}catch(t){a(t)}},o=i=>i.done?c(i.value):Promise.resolve(i.value).then(N,u);o((e=e.apply(r,s)).next())});import{ba as B,G as T,l as d,D as f,W as p,a4 as y}from"./entry/index-ETNacvIp-1735630793213.js";import{GloComm as h}from"./GloComm-D1DvRoAG.js";import{Student as S}from"./Student-4fKns4EX.js";import R from"./Dev2InterfaceCCBill-BL1IFtgp.js";import"./vue-Gs2A-FTJ.js";import"./antd-CYjn0DaE.js";import"./FrmTrack-DucIIQay.js";import"./DBAccess-BHQ0U-35.js";import"./SFTable-CAzEMmvh.js";import"./SFDBSrc-D0vphJWE.js";import"./SFPara-D9in35Yl.js";import"./SFColumn-C6oyQB22.js";import"./MapAttr-BpV4KZOP.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-BTToeB0W.js";import"./Resume-BmEBemRz.js";import"./ShengFen-DkIxTd7Y.js";import"./City-r6csmF3M.js";import"./BanJi-B5TdwJjC.js";import"./Honor-CVh3x-zN.js";import"./StudentKeMu-CKGFMGUz.js";import"./KeMu-BXxEDv4a.js";import"./GL_Todolist-BmtRKKo9.js";import"./PageBaseGenerList-DfXintRj.js";import"./Flow-w6WNQh_-.js";import"./index-DAJhy0PT.js";import"./Dev2Interface-B91Jj2TF.js";import"./Member-DFU4e2-y.js";class tt extends B{constructor(){super("GPN_Student");n(this,"Daily",`
  #### 帮助
   - 有科目作为明细，记账人员都可以记账，有项目组人员范围。
   - 没有时限要求，每个人的工作按照时间段记账，可以按照科目汇总项目成本，比如研发类项目，日常持续的投入。
 
  `);n(this,"Section",`
  #### 帮助
   - 有先后顺序，不同工种协作完成，有一定的时限要求 
   - 比如开发类项目 技术支持类项目，有一定的明确的目标，类似于，project项目管理。 
   
  `);n(this,"Nondeterminacy",`
  #### 帮助 
  - 有目标，没有时限，多人协作，有项目里程碑，完成度. 
  - 比如，客户跟踪类型项目，项目组有明确的人员分工，但是没有顺序，没有时限。不同的角色协助完成一个客户的跟踪，有完成度，概率，有阶段。
  `);n(this,"Task",`
  #### 帮助
   - 也称为简单项目或者不确定性项目，没有模式的临时性任务，
    - 比如 申报知识产权，找几个人协作完成，可以有固定时限，每个子任务分给不同的人，处理完毕后需要汇报，认可，确认，可以树形结构的分发收回，子任务数不确定。
  `);this.PageTitle="新建学生",this.ForEntityClassID="TS.Demo.Student"}getZZMM(){return m(this,null,function*(){return JSON.stringify([{No:"0",Name:"团员"},{No:"1",Name:"党员"}])})}Init(){return m(this,null,function*(){this.AddGroup("A","选择方式"),this.TextBox2_NameNo("NoName","输入账号",this.Daily,"","学生编号","学生名称",""),this.SelectItemsByList("NoName.BanJi","选择班级",this.HelpTodo,!1,"SELECT No,Name FROM Demo_BanJi ");const e=[{No:"0",Name:"男"},{No:"1",Name:"女"},{No:"2",Name:"未知"}];this.SelectItemsByList("NoName.BanJi.XB","性别",this.HelpTodo,!1,JSON.stringify(e)),this.SelectItemsByList("NoName.BanJi.XB.ZZMM","政治面貌",this.HelpTodo,!1,this.getZZMM),this.SelectItemsByList("EmpList","单选-账户列表",this.HelpTodo,!1,"SELECT * FROM Port_Emp "),this.Table("EmpListTable","Table-账户列表",this.HelpTodo,!1,"SELECT * FROM Port_Emp "),this.AddGoToUrl("GoTo","转到新建页面",h.UrlEn("TS.Demo.Student","")),this.AddGroup("B","批量导入"),this.FileUpload("ImpExcel","导入Excel","请上传符合格式的Excel文件.",this.HelpTodo)})}GenerSorts(){return m(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,c,a,N,u){return m(this,null,function*(){if(e==="NoName"){const o=N;if((yield new S(o).IsExits())==!0)return new T(d.Error,"学生人员编号["+o+"],已经存在.")}if(e==="NoName.BanJi"){const o=this.RequestVal("tb2","NoName"),i=this.RequestVal("tb1","NoName"),t=new S(o);return t.BanJiNo=a,t.BanJiNoT=N,t.Name=i,t.No=o,t.RDT=f.CurrentDateTime,t.RecNo=p.No,t.RecName=p.Name,t.RecDeptNo=p.DeptNo,t.RecDeptName=p.DeptName,t.OrgNo=p.OrgNo,yield t.DirectInsert(),yield R.WriteTrack("Demo_Student",t.No,"创建记录."),new T(d.GoToUrl,h.UrlEn("TS.Demo.Student",o))}if(e==="Imp"){const o=this.RequestVal("DeptNo");a.split(",").forEach(t=>m(this,null,function*(){const l=new y(o+"_"+t);(yield l.RetrieveFromDBSources())==0&&(l.FK_Dept=o,l.FK_Emp=t,yield l.Insert())}))}})}}export{tt as GPN_Student};
