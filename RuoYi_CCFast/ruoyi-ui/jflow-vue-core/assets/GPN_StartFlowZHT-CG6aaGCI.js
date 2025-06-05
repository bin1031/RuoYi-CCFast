var T=Object.defineProperty;var f=(e,t,r)=>t in e?T(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var p=(e,t,r)=>f(e,typeof t!="symbol"?t+"":t,r);var a=(e,t,r)=>new Promise((m,s)=>{var c=o=>{try{i(r.next(o))}catch(n){s(n)}},l=o=>{try{i(r.throw(o))}catch(n){s(n)}},i=o=>o.done?m(o.value):Promise.resolve(o.value).then(c,l);i((r=r.apply(e,t)).next())});import{P as x,W as u,G as w,o as B}from"./entry/index-BYomc_Fl-1749084528906.js";import I from"./Dev2Interface-COOh3ebI.js";import{b as N}from"./antd-KleDYVtK.js";import"./vue-DEq9IAYv.js";import"./GenerWorkFlowExt-c3TasdvK.js";import"./EntityWorkID-zcg3VZrO.js";import"./FlowSort-CdTSuGRH.js";import"./DBAccess-rs0SUkLF.js";import"./SFTable-Tn99I9ym.js";import"./SFDBSrc-W835P7Ex.js";import"./SFPara-fwfsBtAu.js";import"./SFColumn-BJFOoRkU.js";import"./DataBankBase-Cb4k_geI.js";import"./MapAttr-D8CQNjNz.js";import"./Events-D9tOL1Ad.js";import"./form-pA-UwV0J.js";import"./GloDBSrcHelper-By3LKfe3.js";import"./FlowAdm-nvxEvf1K.js";class O extends x{constructor(){super("GPN_StartFlowZHT");p(this,"Imp",`
  #### 帮助
   - 从其他部门的人员里导入人员，放入本部门中.
   - 一个人拥有多个部门.
  `);p(this,"ImpExcel",`
  #### 帮助
   - 从excel导入数据.
   - 按照ccbpm的excel格式要求.
   - 格式文件位于 .  完善测试该方法.

  `);this.PageTitle="新建收入合同",this.ForEntityClassID="TS.PM.ZHTIncome"}Init(){return a(this,null,function*(){this.AddGroup("A","选择方式"),this.TextBox1_Name("Track1","收入合同",this.HelpUn,"合同名称","我的收入合同","请输入您的合同名称")})}GenerSorts(){return a(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(r,m,s,c,l){return a(this,null,function*(){if(r=="Track1"){const i=u.Roles;if((i==null?void 0:i.indexOf("201111-41111-1031115"))<0&&!u.IsAdmin)return N.error("只有经营人员能发起收入合同"),"";const o=yield I.Node_CreateBlank("002"),n="/#/WF/MyFlow?FlowNo=002&StrZhuBanBuMen=68ffdf05-96f9-4063-8132-706263a885cc&StrZhuBanBuMenT=经营服务部&HeTongMingChen="+s+"&WorkID="+o;return new w(B.OpenUrlByDrawer90,n,"流程")}})}}export{O as GPN_StartFlowZHT};
