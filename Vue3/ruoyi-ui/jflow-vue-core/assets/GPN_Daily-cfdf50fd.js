var E=Object.defineProperty;var R=(o,r,t)=>r in o?E(o,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[r]=t;var l=(o,r,t)=>(R(o,typeof r!="symbol"?r+"":r,t),t);var n=(o,r,t)=>new Promise((y,p)=>{var D=a=>{try{i(t.next(a))}catch(s){p(s)}},P=a=>{try{i(t.throw(a))}catch(s){p(s)}},i=a=>a.done?y(a.value):Promise.resolve(a.value).then(D,P);i((t=t.apply(o,r)).next())});import{fc as f,eX as N,ab as m,bS as d,eZ as G,ad as b}from"./index-68beeb37.js";import{Template as u}from"./Template-0ab60e5d.js";import{GloComm as w}from"./GloComm-98065291.js";import{Project as x}from"./Project-aaf32d7a.js";import{TaskAPI as g}from"./TaskAPI-90394d11.js";import{DailyItems as I}from"./DailyItem-9a35826b.js";import{PrjDailyDtl as v}from"./PrjDailyDtl-c946ac5d.js";import"./TemplateNode-59931f4b.js";import"./EntityTree-6e9638ce.js";import"./assign-960eb551.js";import"./_createAssigner-bd5a8e39.js";import"./FrmTrack-e5ed3376.js";import"./Track-65fdfe3f.js";import"./ProjectTask-10d2ae76.js";import"./EntityOID-2501db27.js";class H extends f{constructor(){super("GPN_Daily");l(this,"Daily",`
  #### 帮助
   - 有科目作为明细，记账人员都可以记账，有项目组人员范围。
   - 没有时限要求，每个人的工作按照时间段记账，可以按照科目汇总项目成本，比如研发类项目，日常持续的投入。
 
  `);l(this,"Section",`
  #### 帮助
   - 有先后顺序，不同工种协作完成，有一定的时限要求 
   - 比如开发类项目 技术支持类项目，有一定的明确的目标，类似于，project项目管理。 
   
  `);l(this,"Nondeterminacy",`
  #### 帮助 
  - 有目标，没有时限，多人协作，有项目里程碑，完成度. 
  - 比如，客户跟踪类型项目，项目组有明确的人员分工，但是没有顺序，没有时限。不同的角色协助完成一个客户的跟踪，有完成度，概率，有阶段。
  `);l(this,"Task",`
  #### 帮助
   - 也称为简单项目或者不确定性项目，没有模式的临时性任务，
    - 比如 申报知识产权，找几个人协作完成，可以有固定时限，每个子任务分给不同的人，处理完毕后需要汇报，认可，确认，可以树形结构的分发收回，子任务数不确定。
  `);this.PageTitle="新建项目"}Init(){return n(this,null,function*(){const t=this.RequestVal("TemplateNo");yield new u(t).Retrieve(),this.AddGroup("A","模板类型"),this.TextBox1_Name("Daily","新建项目",this.Daily,"项目名称","产品研发"),this.SelectItemsByTreeEns("Daily.Starter","项目负责人",this.Daily,!1,N.srcDeptLazily,"0",N.srcEmpLazily,"@No=账号@Name=名称@Tel=电话"),this.SelectItemsByTreeEns("Daily.Starter.Emps","参与人",this.Daily,!0,N.srcDeptLazily,"0",N.srcEmpLazily,"@No=账号@Name=名称@Tel=电话")})}GenerSorts(){return n(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,y,p,D,P){return n(this,null,function*(){if(t==="Daily.Starter.Emps"){const i=this.RequestVal("TemplateNo"),a=new u(i);yield a.Retrieve();const s=yield g.Prj_CreateNo(i),e=new x(s);e.No=s,yield e.Retrieve(),e.Name=this.RequestVal("tb1","Daily"),e.Manager=this.RequestVal("tb1","Daily.Starter"),e.ManagerT=this.RequestVal("tb2","Daily.Starter"),e.StarterNo=m.No,e.StarterName=m.Name,e.DeptNo=m.DeptNo,e.DeptName=m.DeptName,e.OrgNo=m.OrgNo,e.Emps=p,e.EmpsT=D,e.TemplateNo=a.No,e.TemplateName=a.Name,e.RDT=d.CurrentDate,e.PrjSta=2,e.SetPara("EnName","TS.TA.PrjDaily"),yield e.Update();const c=new I;yield c.Retrieve("TemplateNo",i,"Idx");for(let T=0;T<c.length;T++){const j=c[T],S=new v;S.Name=j.Name,S.PrjNo=e.No,yield S.Insert()}yield w.WriteFrmTrack("TS.TA.PrjDaily",e.No,"StartPrj","启动项目",m.Name+"启动项目.");const h=w.UrlEn("TS.TA.PrjDaily",e.No);return new G(b.OpenUrlByDrawer75,h)}})}}export{H as GPN_Daily};
