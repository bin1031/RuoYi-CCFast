var T=Object.defineProperty;var f=(o,t,r)=>t in o?T(o,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):o[t]=r;var p=(o,t,r)=>f(o,typeof t!="symbol"?t+"":t,r);var a=(o,t,r)=>new Promise((m,s)=>{var c=e=>{try{i(r.next(e))}catch(n){s(n)}},l=e=>{try{i(r.throw(e))}catch(n){s(n)}},i=e=>e.done?m(e.value):Promise.resolve(e.value).then(c,l);i((r=r.apply(o,t)).next())});import{P as x,W as u,G as w,o as B}from"./entry/index-pT62r08q-1747883269758.js";import I from"./Dev2Interface--TGL0uy8.js";import{e as N}from"./antd-CBKdbJw_.js";import"./vue-Cq3Pb0-u.js";import"./GenerWorkFlowExt-xW-d9sfy.js";import"./EntityWorkID-BOTwjTv4.js";import"./FlowSort-D6sB_W8S.js";import"./DBAccess-BfZvoPnS.js";import"./SFTable-B9B7tBa4.js";import"./SFDBSrc-BPwpgXHy.js";import"./SFPara-9QyePwJI.js";import"./SFColumn-DLZEaIxs.js";import"./DataBankBase-MoVj1Xi1.js";import"./MapAttr-Hcfp0v4H.js";import"./Events-BL1bqY0F.js";import"./GloDBSrcHelper-By3LKfe3.js";import"./FlowAdm-CdwKdGaT.js";class C extends x{constructor(){super("GPN_StartFlowZHT");p(this,"Imp",`
  #### 帮助
   - 从其他部门的人员里导入人员，放入本部门中.
   - 一个人拥有多个部门.
  `);p(this,"ImpExcel",`
  #### 帮助
   - 从excel导入数据.
   - 按照ccbpm的excel格式要求.
   - 格式文件位于 .  完善测试该方法.

  `);this.PageTitle="新建收入合同",this.ForEntityClassID="TS.PM.ZHTIncome"}Init(){return a(this,null,function*(){this.AddGroup("A","选择方式"),this.TextBox1_Name("Track1","收入合同",this.HelpUn,"合同名称","我的收入合同","请输入您的合同名称")})}GenerSorts(){return a(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(r,m,s,c,l){return a(this,null,function*(){if(r=="Track1"){const i=u.Roles;if((i==null?void 0:i.indexOf("201111-41111-1031115"))<0&&!u.IsAdmin)return N.error("只有经营人员能发起收入合同"),"";const e=yield I.Node_CreateBlank("002"),n="/#/WF/MyFlow?FlowNo=002&StrZhuBanBuMen=68ffdf05-96f9-4063-8132-706263a885cc&StrZhuBanBuMenT=经营服务部&HeTongMingChen="+s+"&WorkID="+e;return new w(B.OpenUrlByDrawer90,n,"流程")}})}}export{C as GPN_StartFlowZHT};
