var p=Object.defineProperty;var L=(c,n,t)=>n in c?p(c,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):c[n]=t;var u=(c,n,t)=>L(c,typeof n!="symbol"?n+"":n,t);var a=(c,n,t)=>new Promise((F,i)=>{var S=o=>{try{e(t.next(o))}catch(s){i(s)}},l=o=>{try{e(t.throw(o))}catch(s){i(s)}},e=o=>o.done?F(o.value):Promise.resolve(o.value).then(S,l);e((t=t.apply(c,n)).next())});import{X as P,I as d,y as h,D,r as _,G as b,k}from"./entry/index-D1KiW6Ye-1772173619516.js";import{DtlMethodFunc as J}from"./DtlMethodFunc-DT0dIN2y.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Method-Cy8oGRVC.js";import"./GroupMethod-B6JlDYW7.js";import"./PCenter-lBIa8GRF.js";import"./PowerCenter-BpNmIED5.js";import"./MethodFunc-Cc7BdKgJ.js";import"./PageBaseGroupEdit-XA5NiGIs.js";import"./Help-D0bDMZWg.js";import"./MethodFuncPara-C2ydH3h0.js";class y extends P{constructor(){super("GPN_MethodFunc");u(this,"JSFunc_JS_Help",`
#### JS脚本
- **功能说明**: 创建JavaScript脚本方法，在从表中执行
- **操作步骤**:
  1. 输入方法ID和方法名称
  2. 在代码编辑器中编写JavaScript代码
  3. 系统会自动保存并创建方法
- **适用场景**: 
  - 需要在前端执行复杂逻辑
  - 需要操作DOM元素
  - 需要调用前端API
- **注意事项**: 
  - JavaScript代码会在浏览器中执行
  - 可以访问表单数据和DOM元素
  - 支持ES6+语法
`);u(this,"LinkFunc_Link_Help",`
#### 超链接
- **功能说明**: 创建超链接方法，点击后跳转到指定URL
- **操作步骤**:
  1. 输入方法ID和方法名称
  2. 输入超链接URL
  3. 系统会自动创建超链接方法
- **适用场景**: 
  - 需要跳转到其他页面
  - 需要打开外部链接
  - 需要传递参数跳转
- **注意事项**: 
  - URL可以是相对路径或绝对路径
  - 支持传递参数
  - 可以在新窗口或当前窗口打开
`);u(this,"SFProcFunc_SFProc_Help",`
#### 数据源的过程
- **功能说明**: 创建数据源过程方法，调用后端存储过程或WebApi
- **操作步骤**:
  1. 输入方法ID和方法名称
  2. 选择数据源
  3. 选择数据源中的过程
  4. 系统会自动创建方法
- **适用场景**: 
  - 需要调用后端存储过程
  - 需要调用WebApi接口
  - 需要执行数据库操作
- **注意事项**: 
  - 需要先配置数据源
  - 过程必须在数据源中存在
  - 可以传递参数给过程
`);this.ForEntityClassID="TS.Frm.DtlMethodFunc",this.PageTitle="新增方法"}Init(){const{loadComponent:t}=d();this.AddGroup("A","执行方法"),console.log(this.params),this.TextBox2_NameNo("SQLFunc","SQL脚本","","","方法ID","方法名称",""),this.SelfComponent("SQLFunc.SQL","SQL脚本",t("/@/CCFast/CCBill/Method/GPN_MethodSQL.vue"),{classID:"TS.CCBill.MethodFunc",PKVal:this.RequestVal("tb1","SQLFunc"),enable:!1}),this.TextBox2_NameNo("JSFunc","JS脚本","","","方法ID","方法名称",""),this.SingleCodeBlock("JSFunc.JS","JS脚本","请输入方法内容",this.JSFunc_JS_Help),this.TextBox2_NameNo("LinkFunc","超链接","","","方法ID","方法名称",""),this.TextArea("LinkFunc.Link","超链接",this.LinkFunc_Link_Help,"",""),this.AddGroup("B","数据源"),this.TextBox2_NameNo("SFProcFunc","数据源的过程","","","方法ID","方法名称",""),this.SelectItemsByGroupList("SFProcFunc.SFProc","数据源的过程",this.SFProcFunc_SFProc_Help,!1,h.srcDBSrc,h.srcSFProc)}GenerSorts(){return a(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,F,i,S,l){return a(this,null,function*(){const e=new J;if(t=="JSFunc"||t=="LinkFunc"||t=="SFProcFunc")return;let o="0",s="",r="";switch(t){case"SQLFunc":s=this.RequestVal("tb2","SQLFunc"),r=this.RequestVal("tb1","SQLFunc"),o="0";break;case"JSFunc.JS":s=this.RequestVal("tb2","JSFunc"),r=this.RequestVal("tb1","JSFunc"),o="1";break;case"LinkFunc.Link":s=this.RequestVal("tb2","LinkFunc"),r=this.RequestVal("tb1","LinkFunc"),o="4";break;case"SFProcFunc.SFProc":s=this.RequestVal("tb2","SFProcFunc"),r=this.RequestVal("tb1",""),o="3";break}e.MethodDocTypeOfFunc=o,e.No=D.GenerGUID(),e.MethodID=s,e.Name=r,e.Docs=i,e.FrmID=this.RefPKVal,e.SetPara("EnName","TS.Frm.DtlMethodFunc"),yield e.Insert();const m=_.UrlEn("TS.Frm.DtlMethodFunc",e.No);return new b(k.GoToUrl,m)})}}export{y as GPN_MethodFunc};
