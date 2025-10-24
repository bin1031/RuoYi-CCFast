var m=Object.defineProperty;var T=(t,o,e)=>o in t?m(t,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[o]=e;var c=(t,o,e)=>T(t,typeof o!="symbol"?o+"":o,e);var n=(t,o,e)=>new Promise((p,s)=>{var F=r=>{try{a(e.next(r))}catch(i){s(i)}},l=r=>{try{a(e.throw(r))}catch(i){s(i)}},a=r=>r.done?p(r.value):Promise.resolve(r.value).then(F,l);a((e=e.apply(t,o)).next())});import{V as B,G as w,k as N}from"./entry/index-CAik1gEW-1761303463927.js";import u from"./Dev2Interface-B50xFb2C.js";import"./vue-DTi-L95t.js";import"./antd-COCqnrzr.js";import"./GenerWorkFlowExt-B8pKq9-b.js";import"./EntityWorkID-CPc2LA7o.js";import"./FlowSort-tbCeAncr.js";import"./FlowAdm-BUdu5V-w.js";class x extends B{constructor(){super("GPN_StartFlow006");c(this,"Imp",`
  #### 帮助
   - 从其他部门的人员里导入人员，放入本部门中.
   - 一个人拥有多个部门.
  `);c(this,"ImpExcel",`
  #### 帮助
   - 从excel导入数据.
   - 按照ccbpm的excel格式要求.
   - 格式文件位于 .  完善测试该方法.

  `);this.PageTitle="新建主营分包流程",this.ForEntityClassID="TS.PM.BoFuSQ"}Init(){return n(this,null,function*(){this.AddGroup("A","选择方式"),this.Table("Track0","分包合同名称",this.HelpTodo,!1,"SELECT No,FBHTMC Name,FBHTJEY 分包合同金额,FBHTJF 分包合同甲方,FBHTYF 分包合同乙方,case SFBCHT when 0 then '否' when 1 then '是' end  是否补充合同 FROM PM_FenBaoSQ order by No desc ")})}GenerSorts(){return n(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,p,s,F,l){return n(this,null,function*(){if(e=="Track0"){const a=yield u.Node_CreateBlank("006"),r="/#/WF/MyFlow?FlowNo=006&FenBaoHeTongBianHao="+s+"&WorkID="+a;return new w(N.OpenIframeByDrawer75,r,"流程")}})}}export{x as GPN_StartFlow006};
