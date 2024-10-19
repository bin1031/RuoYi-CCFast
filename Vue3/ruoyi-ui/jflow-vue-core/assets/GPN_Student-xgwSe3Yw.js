var D=Object.defineProperty;var S=(r,s,e)=>s in r?D(r,s,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[s]=e;var a=(r,s,e)=>S(r,typeof s!="symbol"?s+"":s,e);var p=(r,s,e)=>new Promise((l,m)=>{var n=i=>{try{o(e.next(i))}catch(t){m(t)}},u=i=>{try{o(e.throw(i))}catch(t){m(t)}},o=i=>i.done?l(i.value):Promise.resolve(i.value).then(n,u);o((e=e.apply(r,s)).next())});import{b3 as R,G as T,l as d,D as G,W as c,a2 as f}from"./entry/index-DP0_HBWS-1729348513419.js";import{GloComm as E}from"./GloComm-LubVU4Tp.js";import{Student as h}from"./Student-CLVBfLd0.js";import"./vue-DGeTOT5N.js";import"./antd-DTUppLOT.js";import"./FrmTrack-Dg_p8-L8.js";import"./DBAccess-BN6KXAxF.js";import"./SFTable-CDCitgij.js";import"./SFDBSrc-BKUggsgR.js";import"./SFPara-BGM5mU4P.js";import"./SFColumn-DF3Ii5m3.js";import"./MapAttr-D0muQFTf.js";import"./Events-D9tOL1Ad.js";import"./Resume-8Q_WMLGV.js";import"./ShengFen-C9GNfJyI.js";import"./City-CUsAN52i.js";import"./BanJi-CBZrrWwn.js";import"./Honor-CyPcVVfs.js";import"./StudentKeMu-C801PIdB.js";import"./KeMu-BYf4QKbw.js";import"./GL_Todolist-BpeGOAv1.js";import"./PageBaseGenerList-CHBnWkFL.js";import"./WebConfig-NhzPoz8g.js";import"./Flow-CCxJIQC8.js";import"./index-DXstHMUb.js";class Q extends R{constructor(){super("GPN_Student");a(this,"Daily",`
  #### 帮助
   - 有科目作为明细，记账人员都可以记账，有项目组人员范围。
   - 没有时限要求，每个人的工作按照时间段记账，可以按照科目汇总项目成本，比如研发类项目，日常持续的投入。
 
  `);a(this,"Section",`
  #### 帮助
   - 有先后顺序，不同工种协作完成，有一定的时限要求 
   - 比如开发类项目 技术支持类项目，有一定的明确的目标，类似于，project项目管理。 
   
  `);a(this,"Nondeterminacy",`
  #### 帮助 
  - 有目标，没有时限，多人协作，有项目里程碑，完成度. 
  - 比如，客户跟踪类型项目，项目组有明确的人员分工，但是没有顺序，没有时限。不同的角色协助完成一个客户的跟踪，有完成度，概率，有阶段。
  `);a(this,"Task",`
  #### 帮助
   - 也称为简单项目或者不确定性项目，没有模式的临时性任务，
    - 比如 申报知识产权，找几个人协作完成，可以有固定时限，每个子任务分给不同的人，处理完毕后需要汇报，认可，确认，可以树形结构的分发收回，子任务数不确定。
  `);this.PageTitle="新建学生",this.ForEntityClassID="TS.Demo.Student"}Init(){return p(this,null,function*(){this.AddGroup("A","选择方式"),this.TextBox2_NameNo("NoName","输入账号",this.Daily,"","学生编号","学生名称",""),this.SelectItemsByList("NoName.BanJi","选择班级",this.HelpTodo,!1,"SELECT * FROM Demo_BanJi "),this.SelectItemsByList("EmpList","单选-账户列表",this.HelpTodo,!1,"SELECT * FROM Port_Emp "),this.Table("EmpListTable","Table-账户列表",this.HelpTodo,!1,"SELECT * FROM Port_Emp "),this.AddGoToUrl("GoTo","转到新建页面",E.UrlEn("TS.Demo.Student","")),this.AddGroup("B","批量导入"),this.FileUpload("ImpExcel","导入Excel","请上传符合格式的Excel文件.",this.HelpTodo)})}GenerSorts(){return p(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,l,m,n,u){return p(this,null,function*(){if(e==="NoName"){const o=n;if((yield new h(o).IsExits())==!0)return new T(d.Error,"学生人员编号["+o+"],已经存在.")}if(e==="NoName.BanJi"){const o=this.RequestVal("tb2","NoName"),i=this.RequestVal("tb1","NoName"),t=new h(o);return t.BanJiNo=m,t.BanJiNoT=n,t.Name=i,t.No=o,t.RDT=G.CurrentDateTime,t.RecNo=c.No,t.RecName=c.Name,t.RecDeptNo=c.DeptNo,t.RecDeptName=c.DeptNoText,yield t.DirectInsert(),new T(d.GoToUrl,E.UrlEn("TS.Demo.Student",o))}if(e==="Imp"){const o=this.RequestVal("DeptNo");m.split(",").forEach(t=>p(this,null,function*(){const N=new f(o+"_"+t);(yield N.RetrieveFromDBSources())==0&&(N.FK_Dept=o,N.FK_Emp=t,yield N.Insert())}))}})}}export{Q as GPN_Student};
