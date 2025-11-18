var T=Object.defineProperty;var f=(o,e,r)=>e in o?T(o,e,{enumerable:!0,configurable:!0,writable:!0,value:r}):o[e]=r;var c=(o,e,r)=>f(o,typeof e!="symbol"?e+"":e,r);var i=(o,e,r)=>new Promise((p,a)=>{var m=t=>{try{n(r.next(t))}catch(s){a(s)}},l=t=>{try{n(r.throw(t))}catch(s){a(s)}},n=t=>t.done?p(t.value):Promise.resolve(t.value).then(m,l);n((r=r.apply(o,e)).next())});import{V as x,W as u,G as w,k as B}from"./entry/index-DY8n7aG7-1763381859104.js";import I from"./Dev2Interface-B0VhyLcV.js";import{b as N}from"./antd-BlWSGu0I.js";import"./vue-D0O2LKXO.js";import"./GenerWorkFlowExt-DdjuGFeh.js";import"./EntityWorkID-CgVGH8uc.js";import"./FlowSort-CNZ4yCFX.js";import"./FlowAdm-IbA2Nax_.js";class F extends x{constructor(){super("GPN_StartFlowZHT");c(this,"Imp",`
  #### 帮助
   - 从其他部门的人员里导入人员，放入本部门中.
   - 一个人拥有多个部门.
  `);c(this,"ImpExcel",`
  #### 帮助
   - 从excel导入数据.
   - 按照ccbpm的excel格式要求.
   - 格式文件位于 .  完善测试该方法.

  `);this.PageTitle="新建收入合同",this.ForEntityClassID="TS.PM.ZHTIncome"}Init(){return i(this,null,function*(){this.AddGroup("A","选择方式"),this.TextBox1_Name("Track1","收入合同",this.HelpUn,"合同名称","我的收入合同","请输入您的合同名称")})}GenerSorts(){return i(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(r,p,a,m,l){return i(this,null,function*(){if(r=="Track1"){const n=u.Roles;if((n==null?void 0:n.indexOf("201111-41111-1031115"))<0&&!u.IsAdmin)return N.error("只有经营人员能发起收入合同"),"";const t=yield I.Node_CreateBlank("002"),s="/#/WF/MyFlow?FlowNo=002&StrZhuBanBuMen=68ffdf05-96f9-4063-8132-706263a885cc&StrZhuBanBuMenT=经营服务部&HeTongMingChen="+a+"&WorkID="+t;return new w(B.OpenUrlByDrawer90,s,"流程")}})}}export{F as GPN_StartFlowZHT};
