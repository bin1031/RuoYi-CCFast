var w=Object.defineProperty;var P=(o,r,t)=>r in o?w(o,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[r]=t;var p=(o,r,t)=>P(o,typeof r!="symbol"?r+"":r,t);var i=(o,r,t)=>new Promise((l,s)=>{var c=e=>{try{a(t.next(e))}catch(n){s(n)}},m=e=>{try{a(t.throw(e))}catch(n){s(n)}},a=e=>e.done?l(e.value):Promise.resolve(e.value).then(c,m);a((t=t.apply(o,r)).next())});import{getPrjDataList as u}from"./PrjUtils-B2wbzeyQ.js";import{V as G,G as N,k as T}from"./entry/index-B6rqEUac-1763899207088.js";import _ from"./Dev2Interface-Cy8Ldq0X.js";import"./vue-D0O2LKXO.js";import"./antd-BlWSGu0I.js";import"./GenerWorkFlowExt-DkIUcNF-.js";import"./EntityWorkID-Cp6RS0Y7.js";import"./FlowSort-Ds9gsOTd.js";import"./FlowAdm-BhNb8NW6.js";class h extends G{constructor(){super("GPN_StartFlow003");p(this,"Imp",`
  #### 帮助
   - 从其他部门的人员里导入人员，放入本部门中.
   - 一个人拥有多个部门.
  `);p(this,"ImpExcel",`
  #### 帮助
   - 从excel导入数据.
   - 按照ccbpm的excel格式要求.
   - 格式文件位于 .  完善测试该方法.

  `);this.PageTitle="新建开票流程",this.ForEntityClassID="TS.PM.KaiPiaoSQ"}Init(){return i(this,null,function*(){this.AddGroup("A","选择方式"),this.Table("Track0","选择合同",this.HelpTodo,!1,yield u("GPN_StartFlow003"))})}GenerSorts(){return i(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,l,s,c,m){return i(this,null,function*(){if(t=="Track0"){const a=yield _.Node_CreateBlank("003"),e="/#/WF/MyFlow?FlowNo=003&HeTongBianHao="+s+"&WorkID="+a;return new N(T.OpenUrlByDrawer90,e,"流程")}})}}export{h as GPN_StartFlow003};
