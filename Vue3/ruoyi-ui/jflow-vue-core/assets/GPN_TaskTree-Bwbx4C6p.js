var D=Object.defineProperty;var h=(a,o,e)=>o in a?D(a,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[o]=e;var s=(a,o,e)=>(h(a,typeof o!="symbol"?o+"":o,e),e);var N=(a,o,e)=>new Promise((l,n)=>{var c=r=>{try{i(e.next(r))}catch(m){n(m)}},S=r=>{try{i(e.throw(r))}catch(m){n(m)}},i=r=>r.done?l(r.value):Promise.resolve(r.value).then(c,S);i((e=e.apply(a,o)).next())});import{PageBaseGroupNew as w,GPNReturnObj as E,GPNReturnType as j}from"./PageBaseGroupNew-CKe3hy1Y.js";import{Template as y}from"./Template-Urawy1CV.js";import{GloComm as u}from"./GloComm-DfQApfOM.js";import{Project as R}from"./Project-0CVmX_ah.js";import{TaskAPI as G}from"./TaskAPI-BSUduBgx.js";import{G as T,D as f}from"./DataType-C5GXGwio.js";import{W as p}from"./entry/index-BPOj_xeY-1710129341684.js";import"./Group-D-E0jV6Y.js";import"./Page-VNcEBa-D.js";import"./EnumLab-mdeofZu2.js";import"./vue-B0MSvQD-.js";import"./antd-VpienqVS.js";import"./EntityNoName-EBlid65I.js";import"./Entities-DavnJT3l.js";import"./ParamsUtils-BD2HO9t6.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-8n-EjYlj.js";import"./bignumber-Di2xnmyd.js";import"./UAC-CJnUDkUl.js";import"./Map-CLwG4W0y.js";import"./Attrs-dcm49MEw.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-pupUsr-v.js";import"./RefMethod-CMdZNb9i.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-CR_tcwpR.js";import"./EnMapExt-MUEw1q_z.js";import"./TemplateNode-OFd7SyvF.js";import"./EntityTree-Dk9txq0a.js";import"./assign-Cjc3SW_l.js";import"./_createAssigner-UVKQ9Gzf.js";import"./FrmTrack-Dr9CQKlX.js";import"./DBAccess--t_dwML8.js";import"./EntityMyPK-BnqUziEV.js";import"./Track-CLJ43tfn.js";import"./ProjectTask-DJ_OnPpj.js";import"./EntityOID-DBA0cHr2.js";class Tt extends w{constructor(){super("GPN_TaskTree");s(this,"Daily",`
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
  `);this.PageTitle="新建任务树"}Init(){return N(this,null,function*(){const e=this.RequestVal("TemplateNo");yield new y(e).Retrieve(),this.AddGroup("A","模板类型"),this.TextBox1_Name("Section","新建任务树",this.Daily,"项目名称","收文任务"),this.SelectItemsByTreeEns("Section.Starter","负责人",this.Daily,!1,T.srcDeptLazily,"0",T.srcEmpLazily,"@No=账号@Name=名称@Tel=电话"),this.SelectItemsByTreeEns("Section.Starter.Emps","参与人",this.Daily,!0,T.srcDeptLazily,"0",T.srcEmpLazily,"@No=账号@Name=名称@Tel=电话")})}GenerSorts(){return N(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,l,n,c,S){return N(this,null,function*(){if(e==="Section.Starter.Emps"){const i=this.RequestVal("TemplateNo"),r=new y(i);yield r.Retrieve();const m=yield G.Prj_CreateNo(i),t=new R(m);t.No=m,yield t.Retrieve(),t.Name=this.RequestVal("tb1","Section"),t.Manager=this.RequestVal("tb1","Section.Starter"),t.ManagerT=this.RequestVal("tb2","Section.Starter"),t.StarterNo=p.No,t.StarterName=p.Name,t.DeptNo=p.DeptNo,t.DeptName=p.DeptName,t.OrgNo=p.OrgNo,t.Emps=n,t.EmpsT=c,t.TemplateNo=r.No,t.TemplateName=r.Name,t.RDT=f.CurrentDate,t.PrjSta=2,t.SetPara("EnName","TS.TA.PrjTaskTree"),yield t.Update(),yield u.WriteFrmTrack("TS.TA.PrjTaskTree",t.No,"StartPrj","启动项目",p.Name+"启动项目.");const P=u.UrlEn("TS.TA.PrjTaskTree",t.No);return new E(j.OpenUrlByDrawer75,P)}})}}export{Tt as GPN_TaskTree};
