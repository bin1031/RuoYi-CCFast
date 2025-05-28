var l=Object.defineProperty;var u=(t,o,e)=>o in t?l(t,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[o]=e;var s=(t,o,e)=>u(t,typeof o!="symbol"?o+"":o,e);var a=(t,o,e)=>new Promise((m,n)=>{var c=r=>{try{i(e.next(r))}catch(p){n(p)}},h=r=>{try{i(e.throw(r))}catch(p){n(p)}},i=r=>r.done?m(r.value):Promise.resolve(r.value).then(c,h);i((e=e.apply(t,o)).next())});import{P as T,G as S,o as g}from"./entry/index-CpK4w3HG-1748052766720.js";import w from"./Dev2Interface-Yw_usLcI.js";import"./vue-DEq9IAYv.js";import"./antd-KleDYVtK.js";import"./GenerWorkFlowExt-ChUL4cwe.js";import"./EntityWorkID-d3x5KpXC.js";import"./FlowSort-Bj-IQvxs.js";import"./DBAccess-Cs8UGi0v.js";import"./SFTable-DVSQaRAf.js";import"./SFDBSrc-EvtW794K.js";import"./SFPara-fUTotpHn.js";import"./SFColumn-D5l2erI3.js";import"./DataBankBase-edXZJy_D.js";import"./MapAttr-CPZ-uFgb.js";import"./Events-D9tOL1Ad.js";import"./form-pA-UwV0J.js";import"./GloDBSrcHelper-By3LKfe3.js";import"./FlowAdm-Dm6AfvuY.js";class E extends T{constructor(){super("GPN_StartFlow004");s(this,"Imp",`
  #### 帮助
   - 从其他部门的人员里导入人员，放入本部门中.
   - 一个人拥有多个部门.
  `);s(this,"ImpExcel",`
  #### 帮助
   - 从excel导入数据.
   - 按照ccbpm的excel格式要求.
   - 格式文件位于 .  完善测试该方法.

  `);this.PageTitle="新建主营分包流程",this.ForEntityClassID="TS.PM.FenBaoSQ"}Init(){return a(this,null,function*(){this.AddGroup("A","选择方式"),this.Table("Track0","选择合同",this.HelpTodo,!1,"SELECT No,HeTongMingChen Name,XiangMuBianHao 项目编号,XiangMuMingChen 项目名称,QianDingRiQi 签订日期,case HeTongLaiYuan when 0 then '投标' when 1 then '委托' else '其他' end  合同来源,JianSheShanWeiT 建设单位,JianSheGuanLiShanWeiT 建设管理单位,JiaFangDanWeiLianXi 甲方单位联系人 FROM PM_HTIncome order by No")})}GenerSorts(){return a(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,m,n,c,h){return a(this,null,function*(){if(e=="Track0"){const i=yield w.Node_CreateBlank("004"),r="/#/WF/MyFlow?FlowNo=004&ZhuShouRuHeTongBianH="+n+"&WorkID="+i;return new S(g.OpenIframeByDrawer75,r,"流程")}})}}export{E as GPN_StartFlow004};
