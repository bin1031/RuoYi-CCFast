var F=Object.defineProperty;var T=(t,o,e)=>o in t?F(t,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[o]=e;var p=(t,o,e)=>T(t,typeof o!="symbol"?o+"":o,e);var s=(t,o,e)=>new Promise((m,i)=>{var c=r=>{try{a(e.next(r))}catch(n){i(n)}},l=r=>{try{a(e.throw(r))}catch(n){i(n)}},a=r=>r.done?m(r.value):Promise.resolve(r.value).then(c,l);a((e=e.apply(t,o)).next())});import{P as B,G as w,l as N}from"./entry/index-DnhXABIT-1745717015487.js";import u from"./Dev2Interface-Wt4uvt5x.js";import"./vue-DLQVkvFQ.js";import"./antd-Dk_xkhQn.js";import"./GenerWorkFlowExt-659OsVhe.js";import"./EntityWorkID-DoYNHeu7.js";import"./FlowSort-D0Zc9dOg.js";import"./DBAccess-Ga-SoT2T.js";import"./SFTable-CjRjnm3w.js";import"./SFDBSrc-n1CC1rk8.js";import"./SFPara-CulhjTv_.js";import"./SFColumn-ChswqSlt.js";import"./DataBankBase-Bt_xZZeU.js";import"./MapAttr-DD_P3YVM.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-CD3_17zK.js";import"./FlowAdm-DGxKag2A.js";class v extends B{constructor(){super("GPN_StartFlow006");p(this,"Imp",`
  #### 帮助
   - 从其他部门的人员里导入人员，放入本部门中.
   - 一个人拥有多个部门.
  `);p(this,"ImpExcel",`
  #### 帮助
   - 从excel导入数据.
   - 按照ccbpm的excel格式要求.
   - 格式文件位于 .  完善测试该方法.

  `);this.PageTitle="新建主营分包流程",this.ForEntityClassID="TS.PM.BoFuSQ"}Init(){return s(this,null,function*(){this.AddGroup("A","选择方式"),this.Table("Track0","分包合同名称",this.HelpTodo,!1,"SELECT No,FBHTMC Name,FBHTJEY 分包合同金额,FBHTJF 分包合同甲方,FBHTYF 分包合同乙方,case SFBCHT when 0 then '否' when 1 then '是' end  是否补充合同 FROM PM_FenBaoSQ order by No desc ")})}GenerSorts(){return s(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,m,i,c,l){return s(this,null,function*(){if(e=="Track0"){const a=yield u.Node_CreateBlank("006"),r="/#/WF/MyFlow?FlowNo=006&FenBaoHeTongBianHao="+i+"&WorkID="+a;return new w(N.OpenIframeByDrawer75,r,"流程")}})}}export{v as GPN_StartFlow006};
