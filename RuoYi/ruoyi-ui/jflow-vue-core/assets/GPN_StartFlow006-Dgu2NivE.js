var l=Object.defineProperty;var T=(t,e,o)=>e in t?l(t,e,{enumerable:!0,configurable:!0,writable:!0,value:o}):t[e]=o;var p=(t,e,o)=>T(t,typeof e!="symbol"?e+"":e,o);var s=(t,e,o)=>new Promise((m,i)=>{var c=r=>{try{a(o.next(r))}catch(n){i(n)}},F=r=>{try{a(o.throw(r))}catch(n){i(n)}},a=r=>r.done?m(r.value):Promise.resolve(r.value).then(c,F);a((o=o.apply(t,e)).next())});import{P as B,G as w,o as N}from"./entry/index-pT62r08q-1747883269758.js";import u from"./Dev2Interface--TGL0uy8.js";import"./vue-Cq3Pb0-u.js";import"./antd-CBKdbJw_.js";import"./GenerWorkFlowExt-xW-d9sfy.js";import"./EntityWorkID-BOTwjTv4.js";import"./FlowSort-D6sB_W8S.js";import"./DBAccess-BfZvoPnS.js";import"./SFTable-B9B7tBa4.js";import"./SFDBSrc-BPwpgXHy.js";import"./SFPara-9QyePwJI.js";import"./SFColumn-DLZEaIxs.js";import"./DataBankBase-MoVj1Xi1.js";import"./MapAttr-Hcfp0v4H.js";import"./Events-BL1bqY0F.js";import"./GloDBSrcHelper-By3LKfe3.js";import"./FlowAdm-CdwKdGaT.js";class v extends B{constructor(){super("GPN_StartFlow006");p(this,"Imp",`
  #### 帮助
   - 从其他部门的人员里导入人员，放入本部门中.
   - 一个人拥有多个部门.
  `);p(this,"ImpExcel",`
  #### 帮助
   - 从excel导入数据.
   - 按照ccbpm的excel格式要求.
   - 格式文件位于 .  完善测试该方法.

  `);this.PageTitle="新建主营分包流程",this.ForEntityClassID="TS.PM.BoFuSQ"}Init(){return s(this,null,function*(){this.AddGroup("A","选择方式"),this.Table("Track0","分包合同名称",this.HelpTodo,!1,"SELECT No,FBHTMC Name,FBHTJEY 分包合同金额,FBHTJF 分包合同甲方,FBHTYF 分包合同乙方,case SFBCHT when 0 then '否' when 1 then '是' end  是否补充合同 FROM PM_FenBaoSQ order by No desc ")})}GenerSorts(){return s(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(o,m,i,c,F){return s(this,null,function*(){if(o=="Track0"){const a=yield u.Node_CreateBlank("006"),r="/#/WF/MyFlow?FlowNo=006&FenBaoHeTongBianHao="+i+"&WorkID="+a;return new w(N.OpenIframeByDrawer75,r,"流程")}})}}export{v as GPN_StartFlow006};
