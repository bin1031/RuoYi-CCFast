var h=Object.defineProperty;var T=(t,o,e)=>o in t?h(t,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[o]=e;var p=(t,o,e)=>T(t,typeof o!="symbol"?o+"":o,e);var n=(t,o,e)=>new Promise((m,a)=>{var c=i=>{try{r(e.next(i))}catch(s){a(s)}},l=i=>{try{r(e.throw(i))}catch(s){a(s)}},r=i=>i.done?m(i.value):Promise.resolve(i.value).then(c,l);r((e=e.apply(t,o)).next())});import{P as u,G as P,o as g}from"./entry/index-BYomc_Fl-1749084528906.js";import w from"./Dev2Interface-COOh3ebI.js";import"./vue-DEq9IAYv.js";import"./antd-KleDYVtK.js";import"./GenerWorkFlowExt-c3TasdvK.js";import"./EntityWorkID-zcg3VZrO.js";import"./FlowSort-CdTSuGRH.js";import"./DBAccess-rs0SUkLF.js";import"./SFTable-Tn99I9ym.js";import"./SFDBSrc-W835P7Ex.js";import"./SFPara-fwfsBtAu.js";import"./SFColumn-BJFOoRkU.js";import"./DataBankBase-Cb4k_geI.js";import"./MapAttr-D8CQNjNz.js";import"./Events-D9tOL1Ad.js";import"./form-pA-UwV0J.js";import"./GloDBSrcHelper-By3LKfe3.js";import"./FlowAdm-nvxEvf1K.js";class L extends u{constructor(){super("GPN_StartFlow003");p(this,"Imp",`
  #### 帮助
   - 从其他部门的人员里导入人员，放入本部门中.
   - 一个人拥有多个部门.
  `);p(this,"ImpExcel",`
  #### 帮助
   - 从excel导入数据.
   - 按照ccbpm的excel格式要求.
   - 格式文件位于 .  完善测试该方法.

  `);this.PageTitle="新建开票流程",this.ForEntityClassID="TS.PM.KaiPiaoSQ"}Init(){return n(this,null,function*(){this.AddGroup("A","选择方式"),this.Table("Track0","选择合同",this.HelpTodo,!1,"SELECT MyPk as No,HeTongMingChen Name,XiangMuBianHao 项目编号,XiangMuMingChen 项目名称,QianDingRiQi 签订日期,case HeTongLaiYuan when 0 then '投标' when 1 then '委托' else '其他' end  合同来源,JianSheShanWeiT 建设单位,JianSheGuanLiShanWeiT 建设管理单位,JiaFangDanWeiLianXi 甲方单位联系人 FROM PM_HTIncome ")})}GenerSorts(){return n(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,m,a,c,l){return n(this,null,function*(){if(e=="Track0"){const r=yield w.Node_CreateBlank("003"),i="/#/WF/MyFlow?FlowNo=003&HeTongBianHao="+a+"&WorkID="+r;return new P(g.OpenUrlByDrawer90,i,"流程")}})}}export{L as GPN_StartFlow003};
