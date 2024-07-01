var G=Object.defineProperty;var P=(i,a,e)=>a in i?G(i,a,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[a]=e;var m=(i,a,e)=>P(i,typeof a!="symbol"?a+"":a,e);var c=(i,a,e)=>new Promise((l,n)=>{var u=t=>{try{p(e.next(t))}catch(r){n(r)}},w=t=>{try{p(e.throw(t))}catch(r){n(r)}},p=t=>t.done?l(t.value):Promise.resolve(t.value).then(u,w);p((e=e.apply(i,a)).next())});import{aY as R,W as N,c2 as D,ay as y,aq as E,ar as d,x,C as _,A as h}from"./entry/index-PnJsYBI7-1719817586061.js";import{GloComm as B}from"./GloComm-CY6qV_Vy.js";import{f as I}from"./antd-ixASq6Bd.js";import"./vue-C-gSZsqJ.js";import"./FrmTrack-E5NqcaFZ.js";import"./DBAccess-CCBVzFRp.js";class v extends R{constructor(){super("GPN_Emp");m(this,"Daily",`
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
  `);this.PageTitle="新建人员"}Init(){return c(this,null,function*(){if(N.IsAdmin==!1){I.error("err@您好:"+N.Name+",非管理员用户不能查看.");return}const e=this.RequestVal("DeptNo");yield new D(e).Retrieve(),this.AddGroup("A","选择方式"),this.TextBox2_NameNo("Emp","新建人员",this.Daily,"","登录账号","人员名称",""),this.SelectItemsByTreeEns("Imp","导入其他部门人员",this.Daily,!0,y.srcDeptLazily,"0",y.srcEmpLazily,"@No=账号@Name=名称@Tel=电话"),this.AddGroup("B","批量导入"),this.FileUpload("ImpExcel","导入Excel","请上传符合格式的Excel文件.",this.HelpTodo)})}GenerSorts(){return c(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,l,n,u,w){return c(this,null,function*(){const p=this.RequestVal("DeptNo"),t=new D(p);if((yield t.RetrieveFromDBSources())==0)return new E(d.Error,"部门编号["+p+"]错误或不存在.");if(e==="Emp"){const r=u,f=n,o=new x(r);if(N.CCBPMRunModel==_.SAAS&&(o.UserID=r,o.OrgNo=t.OrgNo,o.No=t.OrgNo+"_"+r),N.CCBPMRunModel==_.GroupInc&&(o.OrgNo=t.OrgNo),(yield o.IsExits())==!0)return new E(d.Error,"人员编号["+r+"],已经存在.");o.FK_Dept=p,o.Name=f,yield o.Insert();const s=new h;return s.MyPK=t.No+"_"+o.No,(yield s.RetrieveFromDBSources())==0&&(s.FK_Dept=p,s.FK_Emp=r,s.OrgNo=t.OrgNo,yield s.Insert()),new E(d.GoToUrl,B.UrlEn("TS.Port.Emp",o.No))}if(e==="Imp"){const r=this.RequestVal("DeptNo");n.split(",").forEach(o=>c(this,null,function*(){const s=new h(r+"_"+o);(yield s.RetrieveFromDBSources())==0&&(s.FK_Dept=r,s.FK_Emp=o,yield s.Insert())}))}})}}export{v as GPN_Emp};
