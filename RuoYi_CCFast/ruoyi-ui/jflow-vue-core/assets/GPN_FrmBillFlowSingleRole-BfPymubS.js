import{dP as e,fP as t,rF as n}from"./mobile-app-CtoiDAbU.js";import{FrmBillFlowSingleRole as r}from"./FrmBillFlowSingleRole-BvbmA6g2.js";import{MethodFlowHostBill as i}from"./MethodFlowHostBill-DBzG7k84.js";var a=class extends t{constructor(){super(`GPN_FrmBillFlowSingleRole`),this.ForEntityClassID=`TS.MapExt.FrmBillFlowSingleRole`,this.PageTitle=`单次流程规则`}Init(){this.AddGroup(`SingleRole`,`单次流程规则`),this.AddBlank(`AfterOverCanStartFlow`,`只能在归档后发起流程.`,this.AfterOverCanStartFlow_Help,`icon-drop`),this.AddBlank(`FlowOverUpdateFrmBillData`,`流程结束后,更新主表数据.`,this.FlowOverUpdateFrmBillData_Help,`icon-drop`),this.AddBlank(`FlowOverDeleteFrmBillData`,`流程删除后删除单据数据.`,this.FlowOverDeleteFrmBillData_Help,`icon-drop`),this.AddGroup(`StartLimit`,`发起限制规则`),this.AddBlank(`OnlyStartSelfCreateRec`,`只能发起自己创建的数据.`,this.OnlyStartSelfCreateRec,`icon-drop`),this.AddBlank(`UnOverFlow`,`如果该流程没有完成则不能发起新流程.`,this.OnlyStartSelfCreateRec,`icon-drop`),this.AddBlank(`OnlyOnce`,`只能发起一次.`,this.OnlyStartOneRec,`icon-drop`)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(t,a,o,s,c){let l=this.RequestVal(`RefPKVal`),u=new i(l);await u.Retrieve();let d=u.FlowNo+`_`+u.FrmID+`_`+t,f=new r(d);return await f.IsExits()==1?new e(n.Message,`改项目已经存在.`):(f.MyPK=d,t==`OnlyStartSelfCreateRec`||t==`UnOverFlow`||t==`OnlyOnce`?f.DBRole=`StartLimit`:f.DBRole=`SingleRole`,f.MarkID=t,f.MarkName=this.GetPageName(t),f.FrmID=u.FrmID,f.Docs=u.FlowNo,f.RefPKVal=l,f.SetPara(`EnName`,`TS.MapExt.FrmBillFlowSingleRole`),await f.Insert(),new e(n.Message,`增加成功.`))}OnlyStartOneRec=`
  #### 帮助
  - 只能发起一次.
  - 
`;OnlyStartSelfCreateRec=`
  #### 帮助
  - 只能发起自己创建的记录.
  - 
`;RegularExpressionSelf=`
  #### 帮助
  - 自定义正则表达式, 请在文本框输入正则表达式，然后执行创建。
  - 请正确的选择事件然.
`;SelfFunc=`
  #### 帮助
  - 自定义函数，就是在服务器上创建一个js文件，写入一个函数.
  -  
`;JSBody=`
#### 帮助
-  输入函数的脚本.
-  系统就会执行这些脚本，在您指定的事件里.
`;AfterOverCanStartFlow_Help=`
#### 只能在归档后发起流程
- **功能说明**: 设置规则，只有当单据归档后才能发起流程
- **适用场景**: 
  - 需要确保单据数据完整后再发起流程
  - 需要控制流程发起时机
- **注意事项**: 
  - 如果单据未归档，无法发起流程
  - 归档后的单据才能关联流程
`;FlowOverUpdateFrmBillData_Help=`
#### 流程结束后,更新主表数据
- **功能说明**: 设置规则，当流程结束后自动更新单据主表数据
- **适用场景**: 
  - 需要根据流程结果更新单据状态
  - 需要同步流程数据到单据
- **注意事项**: 
  - 流程结束后会自动触发更新
  - 更新操作不可撤销
`;FlowOverDeleteFrmBillData_Help=`
#### 流程删除后删除单据数据
- **功能说明**: 设置规则，当流程删除后自动删除关联的单据数据
- **适用场景**: 
  - 需要流程和单据数据保持一致
  - 需要清理无效数据
- **注意事项**: 
  - 删除操作不可恢复
  - 请谨慎使用此功能
`};export{a as GPN_FrmBillFlowSingleRole};