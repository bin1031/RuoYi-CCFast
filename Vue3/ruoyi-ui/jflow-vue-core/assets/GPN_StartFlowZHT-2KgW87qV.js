var T=Object.defineProperty;var f=(o,r,e)=>r in o?T(o,r,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[r]=e;var i=(o,r,e)=>f(o,typeof r!="symbol"?r+"":r,e);var c=(o,r,e)=>new Promise((l,s)=>{var p=t=>{try{n(e.next(t))}catch(a){s(a)}},m=t=>{try{n(e.throw(t))}catch(a){s(a)}},n=t=>t.done?l(t.value):Promise.resolve(t.value).then(p,m);n((e=e.apply(o,r)).next())});import{ba as x,W as u,G as w,l as B}from"./entry/index-D8zHszEx-1736818097689.js";import I from"./Dev2Interface-CeQDlm0B.js";import{b as N}from"./antd-CYjn0DaE.js";import"./vue-Gs2A-FTJ.js";class d extends x{constructor(){super("GPN_StartFlowZHT");i(this,"Imp",`
  #### 帮助
   - 从其他部门的人员里导入人员，放入本部门中.
   - 一个人拥有多个部门.
  `);i(this,"ImpExcel",`
  #### 帮助
   - 从excel导入数据.
   - 按照ccbpm的excel格式要求.
   - 格式文件位于 .  完善测试该方法.

  `);this.PageTitle="新建收入合同",this.ForEntityClassID="TS.PM.ZHTIncome"}Init(){return c(this,null,function*(){this.AddGroup("A","选择方式"),this.TextBox1_Name("Track1","收入合同",this.HelpUn,"合同名称","我的收入合同","请输入您的合同名称")})}GenerSorts(){return c(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,l,s,p,m){return c(this,null,function*(){if(e=="Track1"){const n=u.Roles;if((n==null?void 0:n.indexOf("201111-41111-1031115"))<0&&!u.IsAdmin)return N.error("只有经营人员能发起收入合同"),"";const t=yield I.Node_CreateBlank("002"),a="/#/WF/MyFlow?FlowNo=002&StrZhuBanBuMen=68ffdf05-96f9-4063-8132-706263a885cc&StrZhuBanBuMenT=经营服务部&HeTongMingChen="+s+"&WorkID="+t;return new w(B.OpenUrlByDrawer90,a,"流程")}})}}export{d as GPN_StartFlowZHT};
