var P=Object.defineProperty;var h=(e,o,t)=>o in e?P(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var m=(e,o,t)=>(h(e,typeof o!="symbol"?o+"":o,t),t);var p=(e,o,t)=>new Promise((c,r)=>{var l=i=>{try{a(t.next(i))}catch(s){r(s)}},D=i=>{try{a(t.throw(i))}catch(s){r(s)}},a=i=>i.done?c(i.value):Promise.resolve(i.value).then(l,D);a((t=t.apply(e,o)).next())});import{PageBaseGroupNew as w}from"./PageBaseGroupNew-C98cbsB7.js";import{PackageEn as u}from"./PackageEn-Cn47lHq4.js";import{CGDtl as S}from"./CGDtl-Duf-gkuw.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";import"./entry/index-Cd3mirsX-1713775451301.js";import"./vue-D_JyjWda.js";import"./antd-C_yzycpo.js";import"./UAC-Bf0Kp6Qe.js";import"./Map-DTegMGFL.js";import"./Attrs-DIeNkkQx.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-DaPlIJbU.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D18E1nqa.js";import"./EnMapExt-BqT6MgMp.js";import"./EntityMyPK-CpIVflHZ.js";import"./Entities-CpXplQzw.js";import"./EntityNoName-VgCDnIhS.js";import"./BSEntity-CuNDulLz.js";import"./Events-D9tOL1Ad.js";import"./EntityOID-Bf3I3hNr.js";class j extends w{constructor(){super("GPN_SelectDtls");m(this,"Daily",`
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
  `);this.PageTitle="选择子项",this.ForEntityClassID="TS.CG.CGDtl"}Init(){return p(this,null,function*(){this.AddGroup("A","选择子项");const t=new u(this.RefPKVal);yield t.RetrieveFromDBSources();const r=`SELECT OID as No, ShangPinMingCheng as Name, ZhengFuCaiGouMuLuT ,DanWei,   DanJia FROM ND701CaiGouQingDan WHERE RefPK='${t.RefPK}' `;this.Table("Dtls","选择子项",this.HelpTodo,!0,r)})}GenerSorts(){return p(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,c,r,l,D){return p(this,null,function*(){if(t==="Dtls"){const a=new u(this.RefPKVal);yield a.RetrieveFromDBSources(),r.split(",").forEach(s=>p(this,null,function*(){const n=new S(s);yield n.Init(),yield n.RetrieveFromDBSources(),n.PackgeOID=this.RefPKVal,n.PackgeOIDT=a.BaoHao,yield n.Update()}))}})}}export{j as GPN_SelectDtls};
