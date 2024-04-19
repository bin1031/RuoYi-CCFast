var y=Object.defineProperty;var G=(m,p,t)=>p in m?y(m,p,{enumerable:!0,configurable:!0,writable:!0,value:t}):m[p]=t;var n=(m,p,t)=>(G(m,typeof p!="symbol"?p+"":p,t),t);var c=(m,p,t)=>new Promise((N,a)=>{var l=e=>{try{s(t.next(e))}catch(o){a(o)}},d=e=>{try{s(t.throw(e))}catch(o){a(o)}},s=e=>e.done?N(e.value):Promise.resolve(e.value).then(l,d);s((t=t.apply(m,p)).next())});import{PageBaseGroupNew as P,GPNReturnObj as u,GPNReturnType as E}from"./PageBaseGroupNew-DgcZ1OfC.js";import{GloComm as R}from"./GloComm-BXU11LA9.js";import{W as f,G as D,C as x}from"./entry/index-DAbfIRJ9-1713492720770.js";import{Dept as _}from"./Dept-NUXKurtK.js";import{E as B}from"./Emp-CbhpsUw7.js";import{DeptEmp as h}from"./DeptEmp-CwZhc9Vf.js";import{f as F}from"./antd-CCCkxUT9.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";import"./vue-D_JyjWda.js";import"./FrmTrack-DAnEuqsK.js";import"./UAC-va2iRNfK.js";import"./Map-BDrNqjlo.js";import"./Attrs-UKZio8KW.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-BZra1JAd.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-DBXeaxMM.js";import"./EnMapExt-CaGanTpk.js";import"./EntityMyPK-DUW6R2Dr.js";import"./Entities-uf4CcVER.js";import"./EntityNoName-BofygSJI.js";import"./BSEntity-PnMnp-tP.js";import"./Events-D9tOL1Ad.js";import"./DBAccess-DZpKPA8k.js";import"./EntityTree-CdrjFeHI.js";import"./assign-BRwIJea_.js";import"./DeptEmpStation-Dv6XzSRV.js";class st extends P{constructor(){super("GPN_Emp");n(this,"Daily",`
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
  `);this.PageTitle="新建人员"}Init(){return c(this,null,function*(){if(f.IsAdmin==!1){F.error("err@您好:"+f.Name+",非管理员用户不能查看.");return}const t=this.RequestVal("DeptNo");yield new _(t).Retrieve(),this.AddGroup("A","选择方式"),this.TextBox2_NameNo("Emp","新建人员",this.Daily,"","登录账号","人员名称",""),this.SelectItemsByTreeEns("Imp","导入其他部门人员",this.Daily,!0,D.srcDeptLazily,"0",D.srcEmpLazily,"@No=账号@Name=名称@Tel=电话"),this.AddGroup("B","批量导入"),this.FileUpload("ImpExcel","导入Excel","请上传符合格式的Excel文件.",this.HelpTodo)})}GenerSorts(){return c(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,N,a,l,d){return c(this,null,function*(){const s=this.RequestVal("DeptNo"),e=new _(s);if((yield e.RetrieveFromDBSources())==0)return new u(E.Error,"部门编号["+s+"]错误或不存在.");if(t==="Emp"){const o=l,w=a,r=new B(o);if(f.CCBPMRunModel==x.SAAS&&(r.UserID=o,r.OrgNo=e.OrgNo,r.No=e.OrgNo+"_"+o),(yield r.IsExits())==!0)return new u(E.Error,"人员编号["+o+"],已经存在.");r.FK_Dept=s,r.Name=w,yield r.Insert();const i=new h;return i.MyPK=e.No+"_"+r.No,(yield i.RetrieveFromDBSources())==0&&(i.FK_Dept=s,i.FK_Emp=o,i.OrgNo=e.OrgNo,yield i.Insert()),new u(E.GoToUrl,R.UrlEn("TS.Port.Emp",r.No))}if(t==="Imp"){const o=this.RequestVal("DeptNo");a.split(",").forEach(r=>c(this,null,function*(){const i=new h(o+"_"+r);(yield i.RetrieveFromDBSources())==0&&(i.FK_Dept=o,i.FK_Emp=r,yield i.Insert())}))}})}}export{st as GPN_Emp};
