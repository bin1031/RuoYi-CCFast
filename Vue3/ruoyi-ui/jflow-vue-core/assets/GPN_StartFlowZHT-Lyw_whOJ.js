var T=Object.defineProperty;var f=(o,t,r)=>t in o?T(o,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):o[t]=r;var p=(o,t,r)=>f(o,typeof t!="symbol"?t+"":t,r);var s=(o,t,r)=>new Promise((m,a)=>{var c=e=>{try{i(r.next(e))}catch(n){a(n)}},l=e=>{try{i(r.throw(e))}catch(n){a(n)}},i=e=>e.done?m(e.value):Promise.resolve(e.value).then(c,l);i((r=r.apply(o,t)).next())});import{ba as x,W as u,G as w,l as B}from"./entry/index-B2V5RcSP-1740100844139.js";import I from"./Dev2Interface-Dl9YUTGx.js";import{b as N}from"./antd-BjVZPC8d.js";import"./vue-Gs2A-FTJ.js";import"./GenerWorkFlowExt-Bg173Jxr.js";import"./EntityWorkID-BbJ7IF-I.js";import"./FlowSort-BHHJnkWL.js";import"./DBAccess-BTHnA1l4.js";import"./SFTable-Awmsd6-y.js";import"./SFDBSrc-BjcRSiKO.js";import"./SFPara-BhrArjH2.js";import"./SFColumn-DqF3OTnU.js";import"./MapAttr-CrtJErt9.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-DVlEo8rl.js";import"./FlowAdm-DhSrhvgp.js";import"./Sort-DB3mDbRc.js";class C extends x{constructor(){super("GPN_StartFlowZHT");p(this,"Imp",`
  #### 帮助
   - 从其他部门的人员里导入人员，放入本部门中.
   - 一个人拥有多个部门.
  `);p(this,"ImpExcel",`
  #### 帮助
   - 从excel导入数据.
   - 按照ccbpm的excel格式要求.
   - 格式文件位于 .  完善测试该方法.

  `);this.PageTitle="新建收入合同",this.ForEntityClassID="TS.PM.ZHTIncome"}Init(){return s(this,null,function*(){this.AddGroup("A","选择方式"),this.TextBox1_Name("Track1","收入合同",this.HelpUn,"合同名称","我的收入合同","请输入您的合同名称")})}GenerSorts(){return s(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(r,m,a,c,l){return s(this,null,function*(){if(r=="Track1"){const i=u.Roles;if((i==null?void 0:i.indexOf("201111-41111-1031115"))<0&&!u.IsAdmin)return N.error("只有经营人员能发起收入合同"),"";const e=yield I.Node_CreateBlank("002"),n="/#/WF/MyFlow?FlowNo=002&StrZhuBanBuMen=68ffdf05-96f9-4063-8132-706263a885cc&StrZhuBanBuMenT=经营服务部&HeTongMingChen="+a+"&WorkID="+e;return new w(B.OpenUrlByDrawer90,n,"流程")}})}}export{C as GPN_StartFlowZHT};
