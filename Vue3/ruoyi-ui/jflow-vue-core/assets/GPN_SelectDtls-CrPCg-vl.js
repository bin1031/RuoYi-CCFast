var P=Object.defineProperty;var h=(i,o,t)=>o in i?P(i,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[o]=t;var p=(i,o,t)=>(h(i,typeof o!="symbol"?o+"":o,t),t);var n=(i,o,t)=>new Promise((c,e)=>{var l=r=>{try{a(t.next(r))}catch(s){e(s)}},D=r=>{try{a(t.throw(r))}catch(s){e(s)}},a=r=>r.done?c(r.value):Promise.resolve(r.value).then(l,D);a((t=t.apply(i,o)).next())});import{PageBaseGroupNew as w}from"./PageBaseGroupNew-C_RT4dOi.js";import{PackageEn as u}from"./PackageEn-TS0dzQWe.js";import{CGDtl as S}from"./CGDtl-2dey0RaS.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";import"./entry/index-DYiKYbb9-1712995621163.js";import"./vue-D_JyjWda.js";import"./antd-BpIQzwDt.js";import"./UAC-VFI77870.js";import"./Map-CV7g1c7m.js";import"./Attrs-BJGdUTzy.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-Co6YmCWq.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-D34y_6Wk.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-BTQWhsy5.js";import"./Attr-DcpvuTNZ.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D_U-k6Wz.js";import"./EnMapExt-CZrMjlo3.js";import"./EntityMyPK-CRo-VxAb.js";import"./Entities-Cvq59Y9g.js";import"./EntityNoName-BwMautX2.js";import"./BSEntity-DPXERJ0s.js";import"./Events-D9tOL1Ad.js";import"./EntityOID-S-VVJrJz.js";class $ extends w{constructor(){super("GPN_SelectDtls");p(this,"Daily",`
  #### 帮助
   - 有科目作为明细，记账人员都可以记账，有项目组人员范围。
   - 没有时限要求，每个人的工作按照时间段记账，可以按照科目汇总项目成本，比如研发类项目，日常持续的投入。
 
  `);p(this,"Section",`
  #### 帮助
   - 有先后顺序，不同工种协作完成，有一定的时限要求 
   - 比如开发类项目 技术支持类项目，有一定的明确的目标，类似于，project项目管理。 
   
  `);p(this,"Nondeterminacy",`
  #### 帮助 
  - 有目标，没有时限，多人协作，有项目里程碑，完成度. 
  - 比如，客户跟踪类型项目，项目组有明确的人员分工，但是没有顺序，没有时限。不同的角色协助完成一个客户的跟踪，有完成度，概率，有阶段。
  `);p(this,"Task",`
  #### 帮助
   - 也称为简单项目或者不确定性项目，没有模式的临时性任务，
    - 比如 申报知识产权，找几个人协作完成，可以有固定时限，每个子任务分给不同的人，处理完毕后需要汇报，认可，确认，可以树形结构的分发收回，子任务数不确定。
  `);this.PageTitle="选择子项",this.ForEntityClassID="TS.CG.CGDtl"}Init(){return n(this,null,function*(){this.AddGroup("A","选择子项");const t=new u(this.RefPKVal);yield t.RetrieveFromDBSources();const e=`SELECT OID as No, ShangPinMingCheng as Name, ZhengFuCaiGouMuLuT ,DanWei,   DanJia FROM ND701CaiGouQingDan WHERE RefPK='${t.RefPK}' `;this.Table("Dtls","选择子项",this.HelpTodo,!0,e)})}GenerSorts(){return n(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,c,e,l,D){return n(this,null,function*(){if(t==="Dtls"){const a=new u(this.RefPKVal);yield a.RetrieveFromDBSources(),e.split(",").forEach(s=>n(this,null,function*(){const m=new S(s);yield m.Init(),yield m.RetrieveFromDBSources(),m.PackgeOID=this.RefPKVal,m.PackgeOIDT=a.BaoHao,yield m.Update()}))}})}}export{$ as GPN_SelectDtls};
