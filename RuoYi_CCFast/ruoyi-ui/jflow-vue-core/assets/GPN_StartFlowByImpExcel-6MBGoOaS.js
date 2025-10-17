var n=Object.defineProperty;var _=(o,e,t)=>e in o?n(o,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[e]=t;var a=(o,e,t)=>_(o,typeof e!="symbol"?e+"":e,t);var i=(o,e,t)=>new Promise((p,s)=>{var x=l=>{try{r(t.next(l))}catch(c){s(c)}},m=l=>{try{r(t.throw(l))}catch(c){s(c)}},r=l=>l.done?p(l.value):Promise.resolve(l.value).then(x,m);r((t=t.apply(o,e)).next())});import{P as E}from"./entry/index-DH2PiaXz-1760670841976.js";import"./vue-BLfRiYCM.js";import"./antd-C5ejuQXR.js";class I extends E{constructor(){super("GPN_StartFlowByImpExcel");a(this,"Imp",`
  #### 帮助
   - 从其他部门的人员里导入人员，放入本部门中.
   - 一个人拥有多个部门.
  `);a(this,"ImpExcel",`
  #### 帮助
   - 从excel导入数据.
   - 按照ccbpm的excel格式要求.
   - 格式文件位于 .  完善测试该方法.

  `);this.PageTitle="导入Excel发起流程"}Save_TextBox_X(t,p,s,x,m){}Init(){return i(this,null,function*(){this.RequestVal("FlowNo"),this.AddGroup("A","选择方式"),this.FileUpload("Excel","上传Excel文件",this.HelpTodo,"请上传符合格式的Excel文件."),this.Table("Excel.SelectItems","选择数据",this.HelpTodo,!1,yield void 0)})}GenerSorts(){return i(this,null,function*(){return Promise.resolve([])})}}export{I as GPN_StartFlowByImpExcel};
