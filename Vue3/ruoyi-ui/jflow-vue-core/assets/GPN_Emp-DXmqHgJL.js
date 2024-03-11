var y=Object.defineProperty;var w=(i,e,t)=>e in i?y(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var n=(i,e,t)=>(w(i,typeof e!="symbol"?e+"":e,t),t);var c=(i,e,t)=>new Promise((N,a)=>{var l=o=>{try{m(t.next(o))}catch(p){a(p)}},u=o=>{try{m(t.throw(o))}catch(p){a(p)}},m=o=>o.done?N(o.value):Promise.resolve(o.value).then(l,u);m((t=t.apply(i,e)).next())});import{PageBaseGroupNew as D,GPNReturnObj as f,GPNReturnType as E}from"./PageBaseGroupNew-CKe3hy1Y.js";import{GloComm as G}from"./GloComm-DfQApfOM.js";import{G as d}from"./DataType-C5GXGwio.js";import{Dept as _}from"./Dept-CGvZWuCi.js";import{E as h}from"./Emp-DkrOw24a.js";import{W as s}from"./entry/index-BPOj_xeY-1710129341684.js";import{DeptEmp as P}from"./DeptEmp-Clfc5TK6.js";import{f as R}from"./antd-VpienqVS.js";import"./Group-D-E0jV6Y.js";import"./Page-VNcEBa-D.js";import"./EnumLab-mdeofZu2.js";import"./vue-B0MSvQD-.js";import"./FrmTrack-Dr9CQKlX.js";import"./UAC-CJnUDkUl.js";import"./Map-CLwG4W0y.js";import"./Attrs-dcm49MEw.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-pupUsr-v.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-8n-EjYlj.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./RefMethod-CMdZNb9i.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-CR_tcwpR.js";import"./EnMapExt-MUEw1q_z.js";import"./DBAccess--t_dwML8.js";import"./EntityMyPK-BnqUziEV.js";import"./Entities-DavnJT3l.js";import"./EntityTree-Dk9txq0a.js";import"./assign-Cjc3SW_l.js";import"./_createAssigner-UVKQ9Gzf.js";import"./BSEntity-BTZV6UXd.js";import"./EntityNoName-EBlid65I.js";import"./DeptEmpStation-CKUjjYDS.js";class nt extends D{constructor(){super("GPN_Emp");n(this,"Daily",`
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
  `);this.PageTitle="新建人员"}Init(){return c(this,null,function*(){if(s.IsAdmin==!1){R.error("err@您好:"+s.Name+",非管理员用户不能查看.");return}const t=this.RequestVal("DeptNo");yield new _(t).Retrieve(),this.AddGroup("A","选择方式"),this.TextBox2_NameNo("Emp","新建人员",this.Daily,"","登录账号","人员名称",""),this.SelectItemsByTreeEns("Imp","导入人员",this.Daily,!0,d.srcDeptLazily,"0",d.srcEmpLazily,"@No=账号@Name=名称@Tel=电话")})}GenerSorts(){return c(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,N,a,l,u){return c(this,null,function*(){if(t==="Emp"){const m=this.RequestVal("DeptNo");let o=l;const p=a,r=new h(o);return s.CCBPMRunModel==2&&(r.UserId=o,r.OrgNo=s.OrgNo),(yield r.IsExits())==!0?new f(E.Error,"人员编号["+o+"],已经存在."):(r.FK_Dept=m,r.Name=p,yield r.Insert(),s.CCBPMRunModel==2&&(o=s.OrgNo+"_"+o),new f(E.GoToUrl,G.UrlEn("TS.Port.Emp",o)))}if(t==="Imp"){const m=this.RequestVal("DeptNo");a.split(",").forEach(p=>c(this,null,function*(){const r=new P(m+"_"+p);(yield r.RetrieveFromDBSources())==0&&(r.FK_Dept=m,r.FK_Emp=p,yield r.Insert())}))}})}}export{nt as GPN_Emp};
