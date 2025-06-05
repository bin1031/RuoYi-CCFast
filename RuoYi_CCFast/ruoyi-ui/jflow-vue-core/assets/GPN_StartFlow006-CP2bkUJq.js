var l=Object.defineProperty;var T=(t,r,o)=>r in t?l(t,r,{enumerable:!0,configurable:!0,writable:!0,value:o}):t[r]=o;var n=(t,r,o)=>T(t,typeof r!="symbol"?r+"":r,o);var p=(t,r,o)=>new Promise((m,i)=>{var c=e=>{try{a(o.next(e))}catch(s){i(s)}},F=e=>{try{a(o.throw(e))}catch(s){i(s)}},a=e=>e.done?m(e.value):Promise.resolve(e.value).then(c,F);a((o=o.apply(t,r)).next())});import{P as B,G as w,o as N}from"./entry/index-BYomc_Fl-1749084528906.js";import u from"./Dev2Interface-COOh3ebI.js";import"./vue-DEq9IAYv.js";import"./antd-KleDYVtK.js";import"./GenerWorkFlowExt-c3TasdvK.js";import"./EntityWorkID-zcg3VZrO.js";import"./FlowSort-CdTSuGRH.js";import"./DBAccess-rs0SUkLF.js";import"./SFTable-Tn99I9ym.js";import"./SFDBSrc-W835P7Ex.js";import"./SFPara-fwfsBtAu.js";import"./SFColumn-BJFOoRkU.js";import"./DataBankBase-Cb4k_geI.js";import"./MapAttr-D8CQNjNz.js";import"./Events-D9tOL1Ad.js";import"./form-pA-UwV0J.js";import"./GloDBSrcHelper-By3LKfe3.js";import"./FlowAdm-nvxEvf1K.js";class O extends B{constructor(){super("GPN_StartFlow006");n(this,"Imp",`
  #### 帮助
   - 从其他部门的人员里导入人员，放入本部门中.
   - 一个人拥有多个部门.
  `);n(this,"ImpExcel",`
  #### 帮助
   - 从excel导入数据.
   - 按照ccbpm的excel格式要求.
   - 格式文件位于 .  完善测试该方法.

  `);this.PageTitle="新建主营分包流程",this.ForEntityClassID="TS.PM.BoFuSQ"}Init(){return p(this,null,function*(){this.AddGroup("A","选择方式"),this.Table("Track0","分包合同名称",this.HelpTodo,!1,"SELECT No,FBHTMC Name,FBHTJEY 分包合同金额,FBHTJF 分包合同甲方,FBHTYF 分包合同乙方,case SFBCHT when 0 then '否' when 1 then '是' end  是否补充合同 FROM PM_FenBaoSQ order by No desc ")})}GenerSorts(){return p(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(o,m,i,c,F){return p(this,null,function*(){if(o=="Track0"){const a=yield u.Node_CreateBlank("006"),e="/#/WF/MyFlow?FlowNo=006&FenBaoHeTongBianHao="+i+"&WorkID="+a;return new w(N.OpenIframeByDrawer75,e,"流程")}})}}export{O as GPN_StartFlow006};
