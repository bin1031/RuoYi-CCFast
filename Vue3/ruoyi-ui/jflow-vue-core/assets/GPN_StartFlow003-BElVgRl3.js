var h=Object.defineProperty;var T=(t,o,e)=>o in t?h(t,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[o]=e;var p=(t,o,e)=>T(t,typeof o!="symbol"?o+"":o,e);var n=(t,o,e)=>new Promise((m,a)=>{var l=i=>{try{r(e.next(i))}catch(s){a(s)}},c=i=>{try{r(e.throw(i))}catch(s){a(s)}},r=i=>i.done?m(i.value):Promise.resolve(i.value).then(l,c);r((e=e.apply(t,o)).next())});import{ba as u,G as g,l as w}from"./entry/index-B2V5RcSP-1740100844139.js";import P from"./Dev2Interface-Dl9YUTGx.js";import"./vue-Gs2A-FTJ.js";import"./antd-BjVZPC8d.js";import"./GenerWorkFlowExt-Bg173Jxr.js";import"./EntityWorkID-BbJ7IF-I.js";import"./FlowSort-BHHJnkWL.js";import"./DBAccess-BTHnA1l4.js";import"./SFTable-Awmsd6-y.js";import"./SFDBSrc-BjcRSiKO.js";import"./SFPara-BhrArjH2.js";import"./SFColumn-DqF3OTnU.js";import"./MapAttr-CrtJErt9.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-DVlEo8rl.js";import"./FlowAdm-DhSrhvgp.js";import"./Sort-DB3mDbRc.js";class E extends u{constructor(){super("GPN_StartFlow003");p(this,"Imp",`
  #### 帮助
   - 从其他部门的人员里导入人员，放入本部门中.
   - 一个人拥有多个部门.
  `);p(this,"ImpExcel",`
  #### 帮助
   - 从excel导入数据.
   - 按照ccbpm的excel格式要求.
   - 格式文件位于 .  完善测试该方法.

  `);this.PageTitle="新建开票流程",this.ForEntityClassID="TS.PM.KaiPiaoSQ"}Init(){return n(this,null,function*(){this.AddGroup("A","选择方式"),this.Table("Track0","选择合同",this.HelpTodo,!1,"SELECT MyPk as No,HeTongMingChen Name,XiangMuBianHao 项目编号,XiangMuMingChen 项目名称,QianDingRiQi 签订日期,case HeTongLaiYuan when 0 then '投标' when 1 then '委托' else '其他' end  合同来源,JianSheShanWeiT 建设单位,JianSheGuanLiShanWeiT 建设管理单位,JiaFangDanWeiLianXi 甲方单位联系人 FROM PM_HTIncome ")})}GenerSorts(){return n(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,m,a,l,c){return n(this,null,function*(){if(e=="Track0"){const r=yield P.Node_CreateBlank("003"),i="/#/WF/MyFlow?FlowNo=003&HeTongBianHao="+a+"&WorkID="+r;return new g(w.OpenUrlByDrawer90,i,"流程")}})}}export{E as GPN_StartFlow003};
