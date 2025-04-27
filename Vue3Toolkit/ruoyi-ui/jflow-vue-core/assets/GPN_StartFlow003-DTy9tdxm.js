var h=Object.defineProperty;var T=(t,o,e)=>o in t?h(t,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[o]=e;var p=(t,o,e)=>T(t,typeof o!="symbol"?o+"":o,e);var n=(t,o,e)=>new Promise((m,a)=>{var l=i=>{try{r(e.next(i))}catch(s){a(s)}},c=i=>{try{r(e.throw(i))}catch(s){a(s)}},r=i=>i.done?m(i.value):Promise.resolve(i.value).then(l,c);r((e=e.apply(t,o)).next())});import{P as u,G as P,l as g}from"./entry/index-DnhXABIT-1745717015487.js";import w from"./Dev2Interface-Wt4uvt5x.js";import"./vue-DLQVkvFQ.js";import"./antd-Dk_xkhQn.js";import"./GenerWorkFlowExt-659OsVhe.js";import"./EntityWorkID-DoYNHeu7.js";import"./FlowSort-D0Zc9dOg.js";import"./DBAccess-Ga-SoT2T.js";import"./SFTable-CjRjnm3w.js";import"./SFDBSrc-n1CC1rk8.js";import"./SFPara-CulhjTv_.js";import"./SFColumn-ChswqSlt.js";import"./DataBankBase-Bt_xZZeU.js";import"./MapAttr-DD_P3YVM.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-CD3_17zK.js";import"./FlowAdm-DGxKag2A.js";class E extends u{constructor(){super("GPN_StartFlow003");p(this,"Imp",`
  #### 帮助
   - 从其他部门的人员里导入人员，放入本部门中.
   - 一个人拥有多个部门.
  `);p(this,"ImpExcel",`
  #### 帮助
   - 从excel导入数据.
   - 按照ccbpm的excel格式要求.
   - 格式文件位于 .  完善测试该方法.

  `);this.PageTitle="新建开票流程",this.ForEntityClassID="TS.PM.KaiPiaoSQ"}Init(){return n(this,null,function*(){this.AddGroup("A","选择方式"),this.Table("Track0","选择合同",this.HelpTodo,!1,"SELECT MyPk as No,HeTongMingChen Name,XiangMuBianHao 项目编号,XiangMuMingChen 项目名称,QianDingRiQi 签订日期,case HeTongLaiYuan when 0 then '投标' when 1 then '委托' else '其他' end  合同来源,JianSheShanWeiT 建设单位,JianSheGuanLiShanWeiT 建设管理单位,JiaFangDanWeiLianXi 甲方单位联系人 FROM PM_HTIncome ")})}GenerSorts(){return n(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,m,a,l,c){return n(this,null,function*(){if(e=="Track0"){const r=yield w.Node_CreateBlank("003"),i="/#/WF/MyFlow?FlowNo=003&HeTongBianHao="+a+"&WorkID="+r;return new P(g.OpenUrlByDrawer90,i,"流程")}})}}export{E as GPN_StartFlow003};
