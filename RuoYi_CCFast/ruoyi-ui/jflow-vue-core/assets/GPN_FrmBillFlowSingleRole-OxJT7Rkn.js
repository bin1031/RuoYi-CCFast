var w=Object.defineProperty;var O=(o,r,e)=>r in o?w(o,r,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[r]=e;var a=(o,r,e)=>O(o,typeof r!="symbol"?r+"":r,e);var m=(o,r,e)=>new Promise((F,s)=>{var S=t=>{try{i(e.next(t))}catch(n){s(n)}},p=t=>{try{i(e.throw(t))}catch(n){s(n)}},i=t=>t.done?F(t.value):Promise.resolve(t.value).then(S,p);i((e=e.apply(o,r)).next())});import{FrmBillFlowSingleRole as B}from"./FrmBillFlowSingleRole-UJblr3Nw.js";import{X as R,G as d,k as c}from"./entry/index-D1KiW6Ye-1772173619516.js";import{MethodFlowHostBill as f}from"./MethodFlowHostBill-BMaPbOki.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Method-Cy8oGRVC.js";import"./GroupMethod-B6JlDYW7.js";import"./PCenter-lBIa8GRF.js";import"./PowerCenter-BpNmIED5.js";class g extends R{constructor(){super("GPN_FrmBillFlowSingleRole");a(this,"OnlyStartOneRec",`
  #### 帮助
  - 只能发起一次.
  - 
`);a(this,"OnlyStartSelfCreateRec",`
  #### 帮助
  - 只能发起自己创建的记录.
  - 
`);a(this,"RegularExpressionSelf",`
  #### 帮助
  - 自定义正则表达式, 请在文本框输入正则表达式，然后执行创建。
  - 请正确的选择事件然.
`);a(this,"SelfFunc",`
  #### 帮助
  - 自定义函数，就是在服务器上创建一个js文件，写入一个函数.
  -  
`);a(this,"JSBody",`
#### 帮助
-  输入函数的脚本.
-  系统就会执行这些脚本，在您指定的事件里.
`);a(this,"AfterOverCanStartFlow_Help",`
#### 只能在归档后发起流程
- **功能说明**: 设置规则，只有当单据归档后才能发起流程
- **适用场景**: 
  - 需要确保单据数据完整后再发起流程
  - 需要控制流程发起时机
- **注意事项**: 
  - 如果单据未归档，无法发起流程
  - 归档后的单据才能关联流程
`);a(this,"FlowOverUpdateFrmBillData_Help",`
#### 流程结束后,更新主表数据
- **功能说明**: 设置规则，当流程结束后自动更新单据主表数据
- **适用场景**: 
  - 需要根据流程结果更新单据状态
  - 需要同步流程数据到单据
- **注意事项**: 
  - 流程结束后会自动触发更新
  - 更新操作不可撤销
`);a(this,"FlowOverDeleteFrmBillData_Help",`
#### 流程删除后删除单据数据
- **功能说明**: 设置规则，当流程删除后自动删除关联的单据数据
- **适用场景**: 
  - 需要流程和单据数据保持一致
  - 需要清理无效数据
- **注意事项**: 
  - 删除操作不可恢复
  - 请谨慎使用此功能
`);this.ForEntityClassID="TS.MapExt.FrmBillFlowSingleRole",this.PageTitle="单次流程规则"}Init(){this.AddGroup("SingleRole","单次流程规则"),this.AddBlank("AfterOverCanStartFlow","只能在归档后发起流程.",this.AfterOverCanStartFlow_Help,"icon-drop"),this.AddBlank("FlowOverUpdateFrmBillData","流程结束后,更新主表数据.",this.FlowOverUpdateFrmBillData_Help,"icon-drop"),this.AddBlank("FlowOverDeleteFrmBillData","流程删除后删除单据数据.",this.FlowOverDeleteFrmBillData_Help,"icon-drop"),this.AddGroup("StartLimit","发起限制规则"),this.AddBlank("OnlyStartSelfCreateRec","只能发起自己创建的数据.",this.OnlyStartSelfCreateRec,"icon-drop"),this.AddBlank("UnOverFlow","如果该流程没有完成则不能发起新流程.",this.OnlyStartSelfCreateRec,"icon-drop"),this.AddBlank("OnlyOnce","只能发起一次.",this.OnlyStartOneRec,"icon-drop")}GenerSorts(){return m(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,F,s,S,p){return m(this,null,function*(){const i=this.RequestVal("RefPKVal"),t=new f(i);yield t.Retrieve();const n=t.FlowNo+"_"+t.FrmID+"_"+e,l=new B(n);return(yield l.IsExits())==!0?new d(c.Message,"改项目已经存在."):(l.MyPK=n,e=="OnlyStartSelfCreateRec"||e=="UnOverFlow"||e=="OnlyOnce"?l.DBRole="StartLimit":l.DBRole="SingleRole",l.MarkID=e,l.MarkName=this.GetPageName(e),l.FrmID=t.FrmID,l.Docs=t.FlowNo,l.RefPKVal=i,l.SetPara("EnName","TS.MapExt.FrmBillFlowSingleRole"),yield l.Insert(),new d(c.Message,"增加成功."))})}}export{g as GPN_FrmBillFlowSingleRole};
