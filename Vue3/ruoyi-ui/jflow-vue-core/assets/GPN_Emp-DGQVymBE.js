var h=Object.defineProperty;var x=(i,a,e)=>a in i?h(i,a,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[a]=e;var m=(i,a,e)=>(x(i,typeof a!="symbol"?a+"":a,e),e);var c=(i,a,e)=>new Promise((N,n)=>{var l=t=>{try{p(e.next(t))}catch(o){n(o)}},w=t=>{try{p(e.throw(t))}catch(o){n(o)}},p=t=>t.done?N(t.value):Promise.resolve(t.value).then(l,w);p((e=e.apply(i,a)).next())});import{aX as G,W as u,c1 as f,ay as y,aq as E,ar as d,x as P,C as R,A as _}from"./entry/index-DWGGoYRS-1717460562400.js";import{GloComm as B}from"./GloComm-B8Kshjnl.js";import{f as F}from"./antd-CAq2h-hM.js";import"./vue-BELWaG5H.js";import"./FrmTrack-mZPJJXjQ.js";import"./DBAccess-Ddd0_14Y.js";class O extends G{constructor(){super("GPN_Emp");m(this,"Daily",`
  #### 帮助
   - 有科目作为明细，记账人员都可以记账，有项目组人员范围。
   - 没有时限要求，每个人的工作按照时间段记账，可以按照科目汇总项目成本，比如研发类项目，日常持续的投入。
 
  `);m(this,"Section",`
  #### 帮助
   - 有先后顺序，不同工种协作完成，有一定的时限要求 
   - 比如开发类项目 技术支持类项目，有一定的明确的目标，类似于，project项目管理。 
   
  `);m(this,"Nondeterminacy",`
  #### 帮助 
  - 有目标，没有时限，多人协作，有项目里程碑，完成度. 
  - 比如，客户跟踪类型项目，项目组有明确的人员分工，但是没有顺序，没有时限。不同的角色协助完成一个客户的跟踪，有完成度，概率，有阶段。
  `);m(this,"Task",`
  #### 帮助
   - 也称为简单项目或者不确定性项目，没有模式的临时性任务，
    - 比如 申报知识产权，找几个人协作完成，可以有固定时限，每个子任务分给不同的人，处理完毕后需要汇报，认可，确认，可以树形结构的分发收回，子任务数不确定。
  `);this.PageTitle="新建人员"}Init(){return c(this,null,function*(){if(u.IsAdmin==!1){F.error("err@您好:"+u.Name+",非管理员用户不能查看.");return}const e=this.RequestVal("DeptNo");yield new f(e).Retrieve(),this.AddGroup("A","选择方式"),this.TextBox2_NameNo("Emp","新建人员",this.Daily,"","登录账号","人员名称",""),this.SelectItemsByTreeEns("Imp","导入其他部门人员",this.Daily,!0,y.srcDeptLazily,"0",y.srcEmpLazily,"@No=账号@Name=名称@Tel=电话"),this.AddGroup("B","批量导入"),this.FileUpload("ImpExcel","导入Excel","请上传符合格式的Excel文件.",this.HelpTodo)})}GenerSorts(){return c(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,N,n,l,w){return c(this,null,function*(){const p=this.RequestVal("DeptNo"),t=new f(p);if((yield t.RetrieveFromDBSources())==0)return new E(d.Error,"部门编号["+p+"]错误或不存在.");if(e==="Emp"){const o=l,D=n,r=new P(o);if(u.CCBPMRunModel==R.SAAS&&(r.UserID=o,r.OrgNo=t.OrgNo,r.No=t.OrgNo+"_"+o),(yield r.IsExits())==!0)return new E(d.Error,"人员编号["+o+"],已经存在.");r.FK_Dept=p,r.Name=D,yield r.Insert();const s=new _;return s.MyPK=t.No+"_"+r.No,(yield s.RetrieveFromDBSources())==0&&(s.FK_Dept=p,s.FK_Emp=o,s.OrgNo=t.OrgNo,yield s.Insert()),new E(d.GoToUrl,B.UrlEn("TS.Port.Emp",r.No))}if(e==="Imp"){const o=this.RequestVal("DeptNo");n.split(",").forEach(r=>c(this,null,function*(){const s=new _(o+"_"+r);(yield s.RetrieveFromDBSources())==0&&(s.FK_Dept=o,s.FK_Emp=r,yield s.Insert())}))}})}}export{O as GPN_Emp};
