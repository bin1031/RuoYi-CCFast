import{GM as e,XM as t,dP as n,eh as r,fP as i,rF as a}from"./mobile-app-CtoiDAbU.js";var o=class extends i{constructor(){super(`GPN_MethodFunc`),this.ForEntityClassID=`TS.Frm.DtlMethodFunc`,this.PageTitle=`新增方法`}Init(){this.AddGroup(`A`,`执行方法`),console.log(this.params),this.TextBox2_NameNo(`GenerDBSrc`,`数据源/过程`,``,``,`方法ID`,`方法名称`,``),this.TextBox2_NameNo(`JSFunc`,`JS脚本`,``,``,`方法ID`,`方法名称`,``),this.SingleCodeBlock(`JSFunc.JS`,`JS脚本`,`请输入方法内容`,this.JSFunc_JS_Help),this.TextBox2_NameNo(`LinkFunc`,`超链接`,``,``,`方法ID`,`方法名称`,``),this.TextArea(`LinkFunc.Link`,`超链接`,this.LinkFunc_Link_Help,``,``)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(i,o,s,c,l){let u=new r;if(i==`JSFunc`||i==`LinkFunc`||i==`SFProcFunc`)return;let d=`0`,f=``,p=``;switch(i){case`GenerDBSrc`:f=c,p=s,d=`0`;break;case`JSFunc.JS`:f=this.RequestVal(`tb2`,`JSFunc`),p=this.RequestVal(`tb1`,`JSFunc`),d=`1`;break;case`LinkFunc.Link`:f=this.RequestVal(`tb2`,`LinkFunc`),p=this.RequestVal(`tb1`,`LinkFunc`),d=`4`;break;default:break}u.MethodDocTypeOfFunc=d,u.No=t.GenerGUID(),u.MethodID=f,u.Name=p,u.Docs=s,u.FrmID=this.RefPKVal,u.SetPara(`EnName`,`TS.Frm.DtlMethodFunc`),u.SetPara(`IsAth`,this.RequestVal(`IsAth`)||0),await u.Insert();let m=e.UrlEn(`TS.Frm.DtlMethodFunc`,u.No);return new n(a.GoToUrl,m)}JSFunc_JS_Help=`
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
`;LinkFunc_Link_Help=`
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
`;SFProcFunc_SFProc_Help=`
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
`};export{o as GPN_MethodFunc};