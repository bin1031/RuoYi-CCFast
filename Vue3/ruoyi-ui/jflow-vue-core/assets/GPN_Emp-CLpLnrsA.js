var y=Object.defineProperty;var G=(m,p,t)=>p in m?y(m,p,{enumerable:!0,configurable:!0,writable:!0,value:t}):m[p]=t;var a=(m,p,t)=>(G(m,typeof p!="symbol"?p+"":p,t),t);var c=(m,p,t)=>new Promise((N,n)=>{var l=o=>{try{s(t.next(o))}catch(r){n(r)}},d=o=>{try{s(t.throw(o))}catch(r){n(r)}},s=o=>o.done?N(o.value):Promise.resolve(o.value).then(l,d);s((t=t.apply(m,p)).next())});import{PageBaseGroupNew as P,GPNReturnObj as u,GPNReturnType as E}from"./PageBaseGroupNew-_TgO8CbL.js";import{GloComm as R}from"./GloComm-CJkZNLHr.js";import{G as D}from"./DataType-DpTs4Ny-.js";import{Dept as _}from"./Dept-Bco-N_4F.js";import{E as x}from"./Emp-BLUDqjCC.js";import{W as f}from"./entry/index-BvRMAq0p-1712492094059.js";import{DeptEmp as h}from"./DeptEmp-BqVZy7NA.js";import{CCBPMRunModel as B}from"./SystemConfig-N-n8JtmH.js";import{f as F}from"./antd-DOCjsV4W.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";import"./vue-D_JyjWda.js";import"./FrmTrack-JKCjHXSu.js";import"./UAC-DLBlKWjS.js";import"./Map-BkyVcPMS.js";import"./Attrs-W9NDTQLV.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-DYBneIdb.js";import"./ParamUtils-CdePk7Gp.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./RefMethod-D-Xns3Pa.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Dka5PQlu.js";import"./EnMapExt-BT0shwX0.js";import"./DBAccess-D5vxlfsn.js";import"./EntityMyPK-D0wMUuTS.js";import"./Entities-4-e8iIgz.js";import"./EntityTree-CCMkPh5z.js";import"./assign-CD5KGM_a.js";import"./BSEntity-Bv1K2Onq.js";import"./EntityNoName-C09S8NE-.js";import"./DeptEmpStation-BXKJakHg.js";class lt extends P{constructor(){super("GPN_Emp");a(this,"Daily",`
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
  `);this.PageTitle="新建人员"}Init(){return c(this,null,function*(){if(f.IsAdmin==!1){F.error("err@您好:"+f.Name+",非管理员用户不能查看.");return}const t=this.RequestVal("DeptNo");yield new _(t).Retrieve(),this.AddGroup("A","选择方式"),this.TextBox2_NameNo("Emp","新建人员",this.Daily,"","登录账号","人员名称",""),this.SelectItemsByTreeEns("Imp","导入其他部门人员",this.Daily,!0,D.srcDeptLazily,"0",D.srcEmpLazily,"@No=账号@Name=名称@Tel=电话"),this.AddGroup("B","批量导入"),this.FileUpload("ImpExcel","导入Excel","请上传符合格式的Excel文件.",this.HelpTodo)})}GenerSorts(){return c(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,N,n,l,d){return c(this,null,function*(){const s=this.RequestVal("DeptNo"),o=new _(s);if((yield o.RetrieveFromDBSources())==0)return new u(E.Error,"部门编号["+s+"]错误或不存在.");if(t==="Emp"){const r=l,w=n,e=new x(r);if(f.CCBPMRunModel==B.SAAS&&(e.UserID=r,e.OrgNo=o.OrgNo,e.No=o.OrgNo+"_"+r),(yield e.IsExits())==!0)return new u(E.Error,"人员编号["+r+"],已经存在.");e.FK_Dept=s,e.Name=w,yield e.Insert();const i=new h;return i.MyPK=o.No+"_"+e.No,(yield i.RetrieveFromDBSources())==0&&(i.FK_Dept=s,i.FK_Emp=r,i.OrgNo=o.OrgNo,yield i.Insert()),new u(E.GoToUrl,R.UrlEn("TS.Port.Emp",e.No))}if(t==="Imp"){const r=this.RequestVal("DeptNo");n.split(",").forEach(e=>c(this,null,function*(){const i=new h(r+"_"+e);(yield i.RetrieveFromDBSources())==0&&(i.FK_Dept=r,i.FK_Emp=e,yield i.Insert())}))}})}}export{lt as GPN_Emp};
