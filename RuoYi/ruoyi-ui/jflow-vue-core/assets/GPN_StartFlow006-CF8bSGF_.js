var l=Object.defineProperty;var T=(t,r,o)=>r in t?l(t,r,{enumerable:!0,configurable:!0,writable:!0,value:o}):t[r]=o;var n=(t,r,o)=>T(t,typeof r!="symbol"?r+"":r,o);var p=(t,r,o)=>new Promise((m,i)=>{var c=e=>{try{a(o.next(e))}catch(s){i(s)}},F=e=>{try{a(o.throw(e))}catch(s){i(s)}},a=e=>e.done?m(e.value):Promise.resolve(e.value).then(c,F);a((o=o.apply(t,r)).next())});import{P as B,G as w,o as N}from"./entry/index-CpK4w3HG-1748052766720.js";import u from"./Dev2Interface-Yw_usLcI.js";import"./vue-DEq9IAYv.js";import"./antd-KleDYVtK.js";import"./GenerWorkFlowExt-ChUL4cwe.js";import"./EntityWorkID-d3x5KpXC.js";import"./FlowSort-Bj-IQvxs.js";import"./DBAccess-Cs8UGi0v.js";import"./SFTable-DVSQaRAf.js";import"./SFDBSrc-EvtW794K.js";import"./SFPara-fUTotpHn.js";import"./SFColumn-D5l2erI3.js";import"./DataBankBase-edXZJy_D.js";import"./MapAttr-CPZ-uFgb.js";import"./Events-D9tOL1Ad.js";import"./form-pA-UwV0J.js";import"./GloDBSrcHelper-By3LKfe3.js";import"./FlowAdm-Dm6AfvuY.js";class O extends B{constructor(){super("GPN_StartFlow006");n(this,"Imp",`
  #### 帮助
   - 从其他部门的人员里导入人员，放入本部门中.
   - 一个人拥有多个部门.
  `);n(this,"ImpExcel",`
  #### 帮助
   - 从excel导入数据.
   - 按照ccbpm的excel格式要求.
   - 格式文件位于 .  完善测试该方法.

  `);this.PageTitle="新建主营分包流程",this.ForEntityClassID="TS.PM.BoFuSQ"}Init(){return p(this,null,function*(){this.AddGroup("A","选择方式"),this.Table("Track0","分包合同名称",this.HelpTodo,!1,"SELECT No,FBHTMC Name,FBHTJEY 分包合同金额,FBHTJF 分包合同甲方,FBHTYF 分包合同乙方,case SFBCHT when 0 then '否' when 1 then '是' end  是否补充合同 FROM PM_FenBaoSQ order by No desc ")})}GenerSorts(){return p(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(o,m,i,c,F){return p(this,null,function*(){if(o=="Track0"){const a=yield u.Node_CreateBlank("006"),e="/#/WF/MyFlow?FlowNo=006&FenBaoHeTongBianHao="+i+"&WorkID="+a;return new w(N.OpenIframeByDrawer75,e,"流程")}})}}export{O as GPN_StartFlow006};
