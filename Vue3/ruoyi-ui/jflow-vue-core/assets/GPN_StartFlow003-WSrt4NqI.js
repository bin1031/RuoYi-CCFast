var p=Object.defineProperty;var u=(o,a,e)=>a in o?p(o,a,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[a]=e;var l=(o,a,e)=>u(o,typeof a!="symbol"?a+"":a,e);var t=(o,a,e)=>new Promise((c,r)=>{var h=n=>{try{i(e.next(n))}catch(s){r(s)}},T=n=>{try{i(e.throw(n))}catch(s){r(s)}},i=n=>n.done?c(n.value):Promise.resolve(n.value).then(h,T);i((e=e.apply(o,a)).next())});import{b6 as g,G as m,l as w}from"./entry/index-BZw8_39J-1732326510411.js";import P from"./Dev2Interface-4qBp8EvV.js";import"./vue-DVVmW_Fd.js";import"./antd-CouFdzf6.js";class F extends g{constructor(){super("GPN_StartFlow003");l(this,"Imp",`
  #### 帮助
   - 从其他部门的人员里导入人员，放入本部门中.
   - 一个人拥有多个部门.
  `);l(this,"ImpExcel",`
  #### 帮助
   - 从excel导入数据.
   - 按照ccbpm的excel格式要求.
   - 格式文件位于 .  完善测试该方法.

  `);this.PageTitle="新建开票流程",this.ForEntityClassID="TS.PM.KaiPiaoSQ"}Init(){return t(this,null,function*(){this.AddGroup("A","选择方式"),this.Table("Track0","选择合同",this.HelpTodo,!1,"SELECT MyPk as No,HeTongMingChen Name,XiangMuBianHao 项目编号,XiangMuMingChen 项目名称,QianDingRiQi 签订日期,case HeTongLaiYuan when 0 then '投标' when 1 then '委托' else '其他' end  合同来源,JianSheShanWeiT 建设单位,JianSheGuanLiShanWeiT 建设管理单位,JiaFangDanWeiLianXi 甲方单位联系人 FROM PM_HTIncome ")})}GenerSorts(){return t(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,c,r,h,T){return t(this,null,function*(){if(e=="Track0"){debugger;const i=yield P.Node_CreateBlank("003"),n="/#/WF/MyFlow?FlowNo=003&HeTongBianHao="+r+"&WorkID="+i;return new m(w.OpenUrlByDrawer90,n,"流程")}})}}export{F as GPN_StartFlow003};
