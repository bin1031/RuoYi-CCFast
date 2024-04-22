var E=Object.defineProperty;var R=(i,o,e)=>o in i?E(i,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[o]=e;var s=(i,o,e)=>(R(i,typeof o!="symbol"?o+"":o,e),e);var N=(i,o,e)=>new Promise((l,n)=>{var S=r=>{try{a(e.next(r))}catch(m){n(m)}},u=r=>{try{a(e.throw(r))}catch(m){n(m)}},a=r=>r.done?l(r.value):Promise.resolve(r.value).then(S,u);a((e=e.apply(i,o)).next())});import{PageBaseGroupNew as f,GPNReturnObj as G,GPNReturnType as d}from"./PageBaseGroupNew-C98cbsB7.js";import{Template as w}from"./Template-BeO5PsC9.js";import{GloComm as D}from"./GloComm-DQKIee4q.js";import{Project as x}from"./Project-DGPeFJ-T.js";import{TaskAPI as g}from"./TaskAPI-QVtijtAZ.js";import{G as c,W as p,D as I}from"./entry/index-Cd3mirsX-1713775451301.js";import{SectionItems as b}from"./SectionItem-F6xB0o98.js";import{PrjSectionDtl as v}from"./PrjSectionDtl-CzymDlMA.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";import"./vue-D_JyjWda.js";import"./antd-C_yzycpo.js";import"./EntityNoName-VgCDnIhS.js";import"./Entities-CpXplQzw.js";import"./UAC-Bf0Kp6Qe.js";import"./Map-DTegMGFL.js";import"./Attrs-DIeNkkQx.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-DaPlIJbU.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D18E1nqa.js";import"./EnMapExt-BqT6MgMp.js";import"./EntityMyPK-CpIVflHZ.js";import"./BSEntity-CuNDulLz.js";import"./Events-D9tOL1Ad.js";import"./TemplateNode-pWr0-D34.js";import"./EntityTree-BE8qQ-6T.js";import"./assign-GKfo7aZ9.js";import"./FrmTrack-Dgf7qntE.js";import"./DBAccess-DA3mfcIE.js";import"./Track-Dzl4B3xC.js";import"./ProjectTask-D0h_cy9B.js";import"./EntityOID-Bf3I3hNr.js";class Pt extends f{constructor(){super("GPN_Section");s(this,"Daily",`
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
  `);this.PageTitle="新建固定项目"}Init(){return N(this,null,function*(){const e=this.RequestVal("TemplateNo");yield new w(e).Retrieve(),this.AddGroup("A","模板类型"),this.TextBox1_Name("Section","新建固定项目",this.Daily,"项目名称","技术支持项目"),this.SelectItemsByTreeEns("Section.Starter","项目负责人",this.Daily,!1,c.srcDeptLazily,"0",c.srcEmpLazily,"@No=账号@Name=名称@Tel=电话"),this.SelectItemsByTreeEns("Section.Starter.Emps","参与人",this.Daily,!0,c.srcDeptLazily,"0",c.srcEmpLazily,"@No=账号@Name=名称@Tel=电话")})}GenerSorts(){return N(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,l,n,S,u){return N(this,null,function*(){if(e==="Section.Starter.Emps"){const a=this.RequestVal("TemplateNo"),r=new w(a);yield r.Retrieve();const m=yield g.Prj_CreateNo(a),t=new x(m);t.No=m,yield t.Retrieve(),t.Name=this.RequestVal("tb1","Section"),t.Manager=this.RequestVal("tb1","Section.Starter"),t.ManagerT=this.RequestVal("tb2","Section.Starter"),t.StarterNo=p.No,t.StarterName=p.Name,t.DeptNo=p.DeptNo,t.DeptName=p.DeptName,t.OrgNo=p.OrgNo,t.Emps=n,t.EmpsT=S,t.TemplateNo=r.No,t.TemplateName=r.Name,t.RDT=I.CurrentDate,t.PrjSta=2,t.SetPara("EnName","TS.TA.PrjSection"),yield t.Update();const T=new b;yield T.Retrieve("TemplateNo",a,"Idx");for(let P=0;P<T.length;P++){const j=T[P],y=new v;y.Name=j.Name,y.PrjNo=t.No,yield y.Insert()}yield D.WriteFrmTrack("TS.TA.PrjSection",t.No,"StartPrj","启动项目",p.Name+"启动项目.");const h=D.UrlEn("TS.TA.PrjSection",t.No);return new G(d.OpenUrlByDrawer75,h)}})}}export{Pt as GPN_Section};
