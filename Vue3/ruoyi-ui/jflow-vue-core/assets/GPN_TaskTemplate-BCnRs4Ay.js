var k=Object.defineProperty;var f=(i,a,t)=>a in i?k(i,a,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[a]=t;var T=(i,a,t)=>(f(i,typeof a!="symbol"?a+"":a,t),t);var c=(i,a,t)=>new Promise((p,N)=>{var B=r=>{try{e(t.next(r))}catch(o){N(o)}},x=r=>{try{e(t.throw(r))}catch(o){N(o)}},e=r=>r.done?p(r.value):Promise.resolve(r.value).then(B,x);e((t=t.apply(i,a)).next())});import{PageBaseGroupNew as h,GPNReturnObj as y,GPNReturnType as S}from"./PageBaseGroupNew-BOCbk3bG.js";import{Sorts as A}from"./Sort-B5IH77Wd.js";import{Template as u}from"./Template-CL90iyUg.js";import{GloComm as P}from"./GloComm-W7B2VZs4.js";import{DailyItem as n}from"./DailyItem-jHa6nj3G.js";import G from"./DBAccess-5fTp1u51.js";import"./Group-D-E0jV6Y.js";import"./Page-VNcEBa-D.js";import"./EnumLab-mdeofZu2.js";import"./entry/index-B8LV66Yq-1711106914228.js";import"./vue-DQhlw3Fp.js";import"./antd-bxgYqXvL.js";import"./UAC-CQQW0w-B.js";import"./Map-B3DQZdLL.js";import"./Attrs-BA5LgYJz.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DAH1XG6G.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-BIkSBShB.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-DeGrIgTa.js";import"./RefMethod-pkK99_Sa.js";import"./Config-B_WBn3-T.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Cc8NRwXN.js";import"./EnMapExt-25wET449.js";import"./EntityTree-B39VBb6E.js";import"./Entities-B_wY8bsy.js";import"./assign-FZO2hmTD.js";import"./EntityNoName-BfU375Wb.js";import"./TemplateNode-BUj9b-wO.js";import"./FrmTrack-FrdbTF7t.js";import"./EntityMyPK-mZ7_lwI_.js";class Ne extends h{constructor(){super("GPN_TaskTemplate");T(this,"Daily",`
  #### 帮助
   - 有科目作为明细，记账人员都可以记账，有项目组人员范围。
   - 没有时限要求，每个人的工作按照时间段记账，可以按照科目汇总项目成本，比如研发类项目，日常持续的投入。
 
  `);T(this,"Section",`
  #### 帮助
   - 有目标，有时限，有先后顺序，不同工种协作完成，有一定的时限要求.
   - 比如开发类项目 技术支持类项目，有一定的明确的目标，类似于，project项目管理。
   - 也称为流水性质的项目.
   - 比如:ccflow技术支持类项目,立项后分: 培训、技术支持、商务验收 三个模块. 
   
  `);T(this,"Nondeterminacy",`
  #### 帮助
  - 有目标，有时限，多人协作，有项目里程碑，完成度. 
  - 内容不确定性,有里程碑, 每个任务有先后关系.
  - 比如，客户跟踪类型项目，项目组有明确的人员分工，但是没有顺序，没有时限。不同的角色协助完成一个客户的跟踪，有完成度，概率，有阶段。
  - 类似于 project 项目管理一样.
  `);T(this,"Task",`
  #### 帮助
   - 也称为简单项目或者不确定性项目，没有模式的临时性任务。
   - 比如 申报知识产权：找几个人协作完成，可以有固定时限，每个子任务分给不同的人，处理完毕后需要汇报，认可，确认，可以树形结构的分发收回，子任务数不确定。
  `);this.PageTitle="新建项目模板"}Init(){return c(this,null,function*(){this.AddGroup("A","项目模板类型"),this.TextBox1_Name("Daily","日常项目",this.Daily,"模板名称","产品研发"),this.TextBox1_Name("Section","阶段性固定模式",this.Section,"模板名称","技术支持"),this.TextBox1_Name("Nondeterminacy","不确定性(project)项目",this.Nondeterminacy,"模板名称","外包项目实施"),this.TextBox1_Name("TaskTree","任务树类型",this.Task,"模板名称","收文任务")})}GenerSorts(){return c(this,null,function*(){const t=new A;return yield t.RetrieveAll(),t})}Save_TextBox_X(t,p,N,B,x){return c(this,null,function*(){if(t==="Daily"){const e=new u;e.Name=N,e.SortNo=p,e.TaskModel=t,e.BillNoFormat="{yyyy}-{MM}-{LSH4}",e.SetPara("EnName","TS.TA.Template.Daily"),yield e.Insert();const r=P.UrlEn("TS.TA.Template.Daily",e.No),o=new n;o.TemplateNo=e.No,o.Name="日常工作模块1",o.ParentNo=e.No,yield o.Insert();const m=new n;m.TemplateNo=e.No,m.Name="字模块1",m.ParentNo=o.No,yield m.Insert();const s=new n;s.TemplateNo=e.No,s.Name="字模块2",s.ParentNo=o.No,yield s.Insert();const w=new n;w.Name="日常工作模块2",w.TemplateNo=e.No,o.ParentNo=e.No,yield w.Insert();const l=new n;return l.TemplateNo=e.No,l.No=G.GenerGUID(),l.Name="日常工作模块3",o.ParentNo=e.No,yield l.Insert(),new y(S.OpenUrlByDrawer75,r)}if(t==="Section"){const e=new u;e.Name=N,e.SortNo=p,e.TaskModel=t,e.BillNoFormat="{yyyy}-{MM}-{LSH4}",e.SetPara("EnName","TS.TA.Template.Section"),yield e.Insert();const r=new n;r.TemplateNo=e.No,r.Name="培训",yield r.Insert();const o=new n;o.Name="结束支持",o.TemplateNo=e.No,yield o.Insert();const m=new n;m.TemplateNo=e.No,m.No=G.GenerGUID(),m.Name="商务验收",yield m.Insert();const s=P.UrlEn("TS.TA.Template.Section",e.No);return new y(S.OpenUrlByDrawer75,s)}if(t==="TaskTree"){const e=new u;e.Name=N,e.SortNo=p,e.TaskModel=t,e.BillNoFormat="{yyyy}-{MM}-{LSH4}",e.SetPara("EnName","TS.TA.Template.TaskTree"),yield e.Insert();const r=P.UrlEn("TS.TA.Template.TaskTree",e.No);return new y(S.OpenUrlByDrawer75,r)}alert("没有判断的类型,pageID:"+t)})}}export{Ne as GPN_TaskTemplate};
