var _=Object.defineProperty;var h=(p,r,o)=>r in p?_(p,r,{enumerable:!0,configurable:!0,writable:!0,value:o}):p[r]=o;var c=(p,r,o)=>(h(p,typeof r!="symbol"?r+"":r,o),o);var l=(p,r,o)=>new Promise((N,n)=>{var u=t=>{try{m(o.next(t))}catch(a){n(a)}},E=t=>{try{m(o.throw(t))}catch(a){n(a)}},m=t=>t.done?N(t.value):Promise.resolve(t.value).then(u,E);m((o=o.apply(p,r)).next())});import{PageBaseGroupNew as y,GPNReturnObj as f,GPNReturnType as d}from"./PageBaseGroupNew-BOCbk3bG.js";import{GloComm as G}from"./GloComm-W7B2VZs4.js";import{G as w}from"./DataType-DAH1XG6G.js";import{Dept as P}from"./Dept-PbcP6arh.js";import{E as x}from"./Emp-CQ6TzZzw.js";import{W as s}from"./entry/index-B8LV66Yq-1711106914228.js";import{DeptEmp as D}from"./DeptEmp-YMV2JbfH.js";import{f as I}from"./antd-bxgYqXvL.js";import"./Group-D-E0jV6Y.js";import"./Page-VNcEBa-D.js";import"./EnumLab-mdeofZu2.js";import"./vue-DQhlw3Fp.js";import"./FrmTrack-FrdbTF7t.js";import"./UAC-CQQW0w-B.js";import"./Map-B3DQZdLL.js";import"./Attrs-BA5LgYJz.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-DeGrIgTa.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-BIkSBShB.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./RefMethod-pkK99_Sa.js";import"./Config-B_WBn3-T.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Cc8NRwXN.js";import"./EnMapExt-25wET449.js";import"./DBAccess-5fTp1u51.js";import"./EntityMyPK-mZ7_lwI_.js";import"./Entities-B_wY8bsy.js";import"./EntityTree-B39VBb6E.js";import"./assign-FZO2hmTD.js";import"./BSEntity-NhA5yziU.js";import"./EntityNoName-BfU375Wb.js";import"./DeptEmpStation-D_3IztTy.js";class ct extends y{constructor(){super("GPN_Emp");c(this,"Daily",`
  #### 帮助
   - 有科目作为明细，记账人员都可以记账，有项目组人员范围。
   - 没有时限要求，每个人的工作按照时间段记账，可以按照科目汇总项目成本，比如研发类项目，日常持续的投入。
 
  `);c(this,"Section",`
  #### 帮助
   - 有先后顺序，不同工种协作完成，有一定的时限要求 
   - 比如开发类项目 技术支持类项目，有一定的明确的目标，类似于，project项目管理。 
   
  `);c(this,"Nondeterminacy",`
  #### 帮助 
  - 有目标，没有时限，多人协作，有项目里程碑，完成度. 
  - 比如，客户跟踪类型项目，项目组有明确的人员分工，但是没有顺序，没有时限。不同的角色协助完成一个客户的跟踪，有完成度，概率，有阶段。
  `);c(this,"Task",`
  #### 帮助
   - 也称为简单项目或者不确定性项目，没有模式的临时性任务，
    - 比如 申报知识产权，找几个人协作完成，可以有固定时限，每个子任务分给不同的人，处理完毕后需要汇报，认可，确认，可以树形结构的分发收回，子任务数不确定。
  `);this.PageTitle="新建人员"}Init(){return l(this,null,function*(){if(s.IsAdmin==!1){I.error("err@您好:"+s.Name+",非管理员用户不能查看.");return}const o=this.RequestVal("DeptNo");yield new P(o).Retrieve(),this.AddGroup("A","选择方式"),this.TextBox2_NameNo("Emp","新建人员",this.Daily,"","登录账号","人员名称",""),this.SelectItemsByTreeEns("Imp","导入其他部门人员",this.Daily,!0,w.srcDeptLazily,"0",w.srcEmpLazily,"@No=账号@Name=名称@Tel=电话"),this.AddGroup("B","批量导入"),this.FileUpload("ImpExcel","导入Excel","请上传符合格式的Excel文件.",this.HelpTodo)})}GenerSorts(){return l(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(o,N,n,u,E){return l(this,null,function*(){const m=this.RequestVal("DeptNo");if(o==="Emp"){let t=u;const a=n,i=new x(t);if(s.CCBPMRunModel==2&&(i.UserID=t,i.OrgNo=s.OrgNo),(yield i.IsExits())==!0)return new f(d.Error,"人员编号["+t+"],已经存在.");i.FK_Dept=m,i.Name=a,yield i.Insert(),s.CCBPMRunModel==2&&(t=s.OrgNo+"_"+t);const e=new D;return e.MyPK=m+"_"+t,(yield e.RetrieveFromDBSources())==0&&(e.FK_Dept=m,e.FK_Emp=t,e.OrgNo=s.OrgNo,yield e.Insert()),new f(d.GoToUrl,G.UrlEn("TS.Port.Emp",t))}if(o==="Imp"){const t=this.RequestVal("DeptNo");n.split(",").forEach(i=>l(this,null,function*(){const e=new D(t+"_"+i);(yield e.RetrieveFromDBSources())==0&&(e.FK_Dept=t,e.FK_Emp=i,yield e.Insert())}))}})}}export{ct as GPN_Emp};
