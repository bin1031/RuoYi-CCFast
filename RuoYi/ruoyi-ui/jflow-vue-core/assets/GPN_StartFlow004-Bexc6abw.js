var l=Object.defineProperty;var u=(t,o,e)=>o in t?l(t,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[o]=e;var p=(t,o,e)=>u(t,typeof o!="symbol"?o+"":o,e);var a=(t,o,e)=>new Promise((m,n)=>{var c=r=>{try{i(e.next(r))}catch(s){n(s)}},h=r=>{try{i(e.throw(r))}catch(s){n(s)}},i=r=>r.done?m(r.value):Promise.resolve(r.value).then(c,h);i((e=e.apply(t,o)).next())});import{P as T,G as S,o as g}from"./entry/index-pT62r08q-1747883269758.js";import w from"./Dev2Interface--TGL0uy8.js";import"./vue-Cq3Pb0-u.js";import"./antd-CBKdbJw_.js";import"./GenerWorkFlowExt-xW-d9sfy.js";import"./EntityWorkID-BOTwjTv4.js";import"./FlowSort-D6sB_W8S.js";import"./DBAccess-BfZvoPnS.js";import"./SFTable-B9B7tBa4.js";import"./SFDBSrc-BPwpgXHy.js";import"./SFPara-9QyePwJI.js";import"./SFColumn-DLZEaIxs.js";import"./DataBankBase-MoVj1Xi1.js";import"./MapAttr-Hcfp0v4H.js";import"./Events-BL1bqY0F.js";import"./GloDBSrcHelper-By3LKfe3.js";import"./FlowAdm-CdwKdGaT.js";class W extends T{constructor(){super("GPN_StartFlow004");p(this,"Imp",`
  #### 帮助
   - 从其他部门的人员里导入人员，放入本部门中.
   - 一个人拥有多个部门.
  `);p(this,"ImpExcel",`
  #### 帮助
   - 从excel导入数据.
   - 按照ccbpm的excel格式要求.
   - 格式文件位于 .  完善测试该方法.

  `);this.PageTitle="新建主营分包流程",this.ForEntityClassID="TS.PM.FenBaoSQ"}Init(){return a(this,null,function*(){this.AddGroup("A","选择方式"),this.Table("Track0","选择合同",this.HelpTodo,!1,"SELECT No,HeTongMingChen Name,XiangMuBianHao 项目编号,XiangMuMingChen 项目名称,QianDingRiQi 签订日期,case HeTongLaiYuan when 0 then '投标' when 1 then '委托' else '其他' end  合同来源,JianSheShanWeiT 建设单位,JianSheGuanLiShanWeiT 建设管理单位,JiaFangDanWeiLianXi 甲方单位联系人 FROM PM_HTIncome order by No")})}GenerSorts(){return a(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,m,n,c,h){return a(this,null,function*(){if(e=="Track0"){const i=yield w.Node_CreateBlank("004"),r="/#/WF/MyFlow?FlowNo=004&ZhuShouRuHeTongBianH="+n+"&WorkID="+i;return new S(g.OpenIframeByDrawer75,r,"流程")}})}}export{W as GPN_StartFlow004};
