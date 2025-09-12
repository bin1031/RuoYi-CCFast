var R=Object.defineProperty;var w=(n,r,e)=>r in n?R(n,r,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[r]=e;var a=(n,r,e)=>w(n,typeof r!="symbol"?r+"":r,e);var m=(n,r,e)=>new Promise((S,s)=>{var c=t=>{try{o(e.next(t))}catch(i){s(i)}},d=t=>{try{o(e.throw(t))}catch(i){s(i)}},o=t=>t.done?S(t.value):Promise.resolve(t.value).then(c,d);o((e=e.apply(n,r)).next())});import{FrmBillFlowSingleRole as h}from"./FrmBillFlowSingleRole-CSdFTivo.js";import{P as B,G as F,k as p}from"./entry/index-Buhqu8bR-1757646854002.js";import{MethodFlowHostBill as O}from"./MethodFlowHostBill-DzMiJK0p.js";import"./vue-DIUZ-5Ar.js";import"./antd-CT8yTubd.js";import"./Method-DeI8cBeL.js";import"./GroupMethod-BAUsV6J1.js";import"./PCenter-DBg6toNq.js";import"./PowerCenter-CixhTQR3.js";class x extends B{constructor(){super("GPN_FrmBillFlowSingleRole");a(this,"OnlyStartOneRec",`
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
`);this.ForEntityClassID="TS.MapExt.FrmBillFlowSingleRole",this.PageTitle="单次流程规则"}Init(){this.AddGroup("SingleRole","单次流程规则"),this.AddBlank("AfterOverCanStartFlow","只能在归档后发起流程.",this.HelpUn,"icon-drop"),this.AddBlank("FlowOverUpdateFrmBillData","流程结束后,更新主表数据.",this.HelpUn,"icon-drop"),this.AddBlank("FlowOverDeleteFrmBillData","流程删除后删除单据数据.",this.HelpUn,"icon-drop"),this.AddGroup("StartLimit","发起限制规则"),this.AddBlank("OnlyStartSelfCreateRec","只能发起自己创建的数据.",this.OnlyStartSelfCreateRec,"icon-drop"),this.AddBlank("UnOverFlow","如果该流程没有完成则不能发起新流程.",this.OnlyStartSelfCreateRec,"icon-drop"),this.AddBlank("OnlyOnce","只能发起一次.",this.OnlyStartOneRec,"icon-drop")}GenerSorts(){return m(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,S,s,c,d){return m(this,null,function*(){const o=this.RequestVal("RefPKVal"),t=new O(o);yield t.Retrieve();const i=t.FlowNo+"_"+t.FrmID+"_"+e,l=new h(i);return(yield l.IsExits())==!0?new F(p.Message,"改项目已经存在."):(l.MyPK=i,e=="OnlyStartSelfCreateRec"||e=="UnOverFlow"||e=="OnlyOnce"?l.DBRole="StartLimit":l.DBRole="SingleRole",l.MarkID=e,l.MarkName=this.GetPageName(e),l.FrmID=t.FrmID,l.Docs=t.FlowNo,l.RefPKVal=o,l.SetPara("EnName","TS.MapExt.FrmBillFlowSingleRole"),yield l.Insert(),new F(p.Message,"增加成功."))})}}export{x as GPN_FrmBillFlowSingleRole};
