var E=Object.defineProperty;var R=(o,r,e)=>r in o?E(o,r,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[r]=e;var p=(o,r,e)=>R(o,typeof r!="symbol"?r+"":r,e);var n=(o,r,e)=>new Promise((y,l)=>{var D=a=>{try{i(e.next(a))}catch(m){l(m)}},P=a=>{try{i(e.throw(a))}catch(m){l(m)}},i=a=>a.done?y(a.value):Promise.resolve(a.value).then(D,P);i((e=e.apply(o,r)).next())});import{bb as f,aS as N,W as s,D as G,G as b,l as d}from"./entry/index-C_RM7np7-1736749489674.js";import{Template as u}from"./Template-D8vuLcZJ.js";import{GloComm as w}from"./GloComm-CLviCZho.js";import{Project as x}from"./Project-DfvlowkZ.js";import{TaskAPI as g}from"./TaskAPI-Jis1t7G4.js";import{DailyItems as I}from"./DailyItem-bGtYmJwh.js";import{PrjDailyDtl as v}from"./PrjDailyDtl-BrkP50Dn.js";import"./vue-CFLg8W-6.js";import"./antd-Bx0gJLvA.js";import"./TemplateNode-DgWEMmbH.js";import"./FrmTrack-Drld-fOL.js";import"./DBAccess-09yUeO86.js";import"./SFTable-CVRf2lVj.js";import"./SFDBSrc-EUpGZjhG.js";import"./SFPara-BpQKt-U1.js";import"./SFColumn-379yQWjj.js";import"./MapAttr-DpxWWG8_.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-BTToeB0W.js";import"./Track-Bxvba-SC.js";import"./ProjectTask-DPYcf5If.js";import"./EntityOID-N0qCy9om.js";class et extends f{constructor(){super("GPN_Daily");p(this,"Daily",`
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
  `);this.PageTitle="新建项目"}Init(){return n(this,null,function*(){const e=this.RequestVal("TemplateNo");yield new u(e).Retrieve(),this.AddGroup("A","模板类型"),this.TextBox1_Name("Daily","新建项目",this.Daily,"项目名称","产品研发"),this.SelectItemsByTreeEns("Daily.Starter","项目负责人",this.Daily,!1,N.srcDeptLazily,"0",N.srcEmpLazily,"@No=账号@Name=名称@Tel=电话"),this.SelectItemsByTreeEns("Daily.Starter.Emps","参与人",this.Daily,!0,N.srcDeptLazily,"0",N.srcEmpLazily,"@No=账号@Name=名称@Tel=电话")})}GenerSorts(){return n(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,y,l,D,P){return n(this,null,function*(){if(e==="Daily.Starter.Emps"){const i=this.RequestVal("TemplateNo"),a=new u(i);yield a.Retrieve();const m=yield g.Prj_CreateNo(i),t=new x(m);t.No=m,yield t.Retrieve(),t.Name=this.RequestVal("tb1","Daily"),t.Manager=this.RequestVal("tb1","Daily.Starter"),t.ManagerT=this.RequestVal("tb2","Daily.Starter"),t.StarterNo=s.No,t.StarterName=s.Name,t.DeptNo=s.DeptNo,t.DeptName=s.DeptName,t.OrgNo=s.OrgNo,t.Emps=l,t.EmpsT=D,t.TemplateNo=a.No,t.TemplateName=a.Name,t.RDT=G.CurrentDate,t.PrjSta=2,t.SetPara("EnName","TS.TA.PrjDaily"),yield t.Update();const c=new I;yield c.Retrieve("TemplateNo",i,"Idx");for(let T=0;T<c.length;T++){const j=c[T],S=new v;S.Name=j.Name,S.PrjNo=t.No,yield S.Insert()}yield w.WriteFrmTrack("TS.TA.PrjDaily",t.No,"StartPrj","启动项目",s.Name+"启动项目.");const h=w.UrlEn("TS.TA.PrjDaily",t.No);return new b(d.OpenUrlByDrawer75,h)}})}}export{et as GPN_Daily};
