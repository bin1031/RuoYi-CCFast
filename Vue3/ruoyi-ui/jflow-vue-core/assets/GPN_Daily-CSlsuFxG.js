var E=Object.defineProperty;var R=(o,a,e)=>a in o?E(o,a,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[a]=e;var s=(o,a,e)=>(R(o,typeof a!="symbol"?a+"":a,e),e);var n=(o,a,e)=>new Promise((y,l)=>{var D=r=>{try{i(e.next(r))}catch(m){l(m)}},S=r=>{try{i(e.throw(r))}catch(m){l(m)}},i=r=>r.done?y(r.value):Promise.resolve(r.value).then(D,S);i((e=e.apply(o,a)).next())});import{PageBaseGroupNew as f,GPNReturnObj as G,GPNReturnType as d}from"./PageBaseGroupNew-DgcZ1OfC.js";import{Template as u}from"./Template-BR4WZcld.js";import{GloComm as w}from"./GloComm-BXU11LA9.js";import{Project as x}from"./Project-Ca0ymiKu.js";import{TaskAPI as g}from"./TaskAPI-B2M0pZ4r.js";import{G as N,W as p,D as I}from"./entry/index-DAbfIRJ9-1713492720770.js";import{DailyItems as b}from"./DailyItem-B8rE5Gef.js";import{PrjDailyDtl as v}from"./PrjDailyDtl-CA36-u6M.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";import"./vue-D_JyjWda.js";import"./antd-CCCkxUT9.js";import"./EntityNoName-BofygSJI.js";import"./Entities-uf4CcVER.js";import"./UAC-va2iRNfK.js";import"./Map-BDrNqjlo.js";import"./Attrs-UKZio8KW.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-BZra1JAd.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-DBXeaxMM.js";import"./EnMapExt-CaGanTpk.js";import"./EntityMyPK-DUW6R2Dr.js";import"./BSEntity-PnMnp-tP.js";import"./Events-D9tOL1Ad.js";import"./TemplateNode-Cnh1mFCJ.js";import"./EntityTree-CdrjFeHI.js";import"./assign-BRwIJea_.js";import"./FrmTrack-DAnEuqsK.js";import"./DBAccess-DZpKPA8k.js";import"./Track-BUsN50M6.js";import"./ProjectTask-BrFI8XXF.js";import"./EntityOID-C6Nd8iFL.js";class Tt extends f{constructor(){super("GPN_Daily");s(this,"Daily",`
  #### 帮助
   - 有科目作为明细，记账人员都可以记账，有项目组人员范围。
   - 没有时限要求，每个人的工作按照时间段记账，可以按照科目汇总项目成本，比如研发类项目，日常持续的投入。
 
  `);s(this,"Section",`
  #### 帮助
   - 有先后顺序，不同工种协作完成，有一定的时限要求 
   - 比如开发类项目 技术支持类项目，有一定的明确的目标，类似于，project项目管理。 
   
  `);s(this,"Nondeterminacy",`
  #### 帮助 
  - 有目标，没有时限，多人协作，有项目里程碑，完成度. 
  - 比如，客户跟踪类型项目，项目组有明确的人员分工，但是没有顺序，没有时限。不同的角色协助完成一个客户的跟踪，有完成度，概率，有阶段。
  `);s(this,"Task",`
  #### 帮助
   - 也称为简单项目或者不确定性项目，没有模式的临时性任务，
    - 比如 申报知识产权，找几个人协作完成，可以有固定时限，每个子任务分给不同的人，处理完毕后需要汇报，认可，确认，可以树形结构的分发收回，子任务数不确定。
  `);this.PageTitle="新建项目"}Init(){return n(this,null,function*(){const e=this.RequestVal("TemplateNo");yield new u(e).Retrieve(),this.AddGroup("A","模板类型"),this.TextBox1_Name("Daily","新建项目",this.Daily,"项目名称","产品研发"),this.SelectItemsByTreeEns("Daily.Starter","项目负责人",this.Daily,!1,N.srcDeptLazily,"0",N.srcEmpLazily,"@No=账号@Name=名称@Tel=电话"),this.SelectItemsByTreeEns("Daily.Starter.Emps","参与人",this.Daily,!0,N.srcDeptLazily,"0",N.srcEmpLazily,"@No=账号@Name=名称@Tel=电话")})}GenerSorts(){return n(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,y,l,D,S){return n(this,null,function*(){if(e==="Daily.Starter.Emps"){const i=this.RequestVal("TemplateNo"),r=new u(i);yield r.Retrieve();const m=yield g.Prj_CreateNo(i),t=new x(m);t.No=m,yield t.Retrieve(),t.Name=this.RequestVal("tb1","Daily"),t.Manager=this.RequestVal("tb1","Daily.Starter"),t.ManagerT=this.RequestVal("tb2","Daily.Starter"),t.StarterNo=p.No,t.StarterName=p.Name,t.DeptNo=p.DeptNo,t.DeptName=p.DeptName,t.OrgNo=p.OrgNo,t.Emps=l,t.EmpsT=D,t.TemplateNo=r.No,t.TemplateName=r.Name,t.RDT=I.CurrentDate,t.PrjSta=2,t.SetPara("EnName","TS.TA.PrjDaily"),yield t.Update();const c=new b;yield c.Retrieve("TemplateNo",i,"Idx");for(let T=0;T<c.length;T++){const j=c[T],P=new v;P.Name=j.Name,P.PrjNo=t.No,yield P.Insert()}yield w.WriteFrmTrack("TS.TA.PrjDaily",t.No,"StartPrj","启动项目",p.Name+"启动项目.");const h=w.UrlEn("TS.TA.PrjDaily",t.No);return new G(d.OpenUrlByDrawer75,h)}})}}export{Tt as GPN_Daily};
