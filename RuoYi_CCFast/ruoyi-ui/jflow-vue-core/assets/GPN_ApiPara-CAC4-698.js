var L=Object.defineProperty;var V=(c,s,e)=>s in c?L(c,s,{enumerable:!0,configurable:!0,writable:!0,value:e}):c[s]=e;var p=(c,s,e)=>V(c,typeof s!="symbol"?s+"":s,e);var S=(c,s,e)=>new Promise((P,u)=>{var r=a=>{try{t(e.next(a))}catch(o){u(o)}},w=a=>{try{t(e.throw(a))}catch(o){u(o)}},t=a=>a.done?P(a.value):Promise.resolve(a.value).then(r,w);t((e=e.apply(c,s)).next())});import{SFApiPara as y}from"./SFApiPara-Bm20AOls.js";import{X as h,H as m,G as n,k as l,r as _}from"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";class A extends h{constructor(){super("GPN_ApiPara");p(this,"LetVar_Help",`
#### 变量参数
- **功能说明**: 创建变量参数，参数值可以通过业务单元计算或从Cookies获取
- **操作步骤**:
  1. 输入参数ID和参数名称
  2. 选择存储位置（Cookies或不存储）
  3. 如果选择业务单元，需要选择具体的业务单元
- **适用场景**: 
  - 需要动态计算参数值
  - 需要从Cookies获取参数值
- **注意事项**: 
  - Cookies存储的参数可以反复使用
  - 不存储的参数每次调用时重新计算
`);p(this,"LetVar_CodeStruct_Help",`
#### 存储位置
- **功能说明**: 选择变量参数的存储方式
- **存储方式**:
  - **Cookies**: 参数值存储在Cookies中，获取后可以反复使用（如token）
  - **不存储**: 每次获取参数时重新计算，不进行存储
- **注意事项**: 
  - Cookies方式适用于需要持久化的参数（如认证token）
  - 不存储方式适用于每次都需要重新计算的参数
`);p(this,"LetVar_BU_Help",`
#### 业务单元-BuessUnit
- **功能说明**: 选择用于计算参数值的业务单元
- **操作说明**: 
  - 从业务单元列表中选择一个业务单元
  - 业务单元会执行相应的业务逻辑来计算参数值
- **适用场景**: 
  - 需要执行复杂业务逻辑计算参数值
  - 需要调用后端业务方法获取参数值
- **注意事项**: 
  - 业务单元必须返回参数值
  - 业务单元需要继承自BP.Sys.BuessUnitBase
`);p(this,"ConstVar_Help",`
#### 常量参数
- **功能说明**: 创建常量参数，参数值是固定的
- **操作步骤**:
  1. 输入参数ID和参数名称
  2. 在参数配置页面设置参数值
- **适用场景**: 
  - 需要传递固定值给WebApi
  - 需要配置系统常量参数
- **注意事项**: 
  - 参数值在配置后不会改变
  - 适用于配置类参数
`);p(this,"SQLExp_Help",`
#### SQL表达式
- **功能说明**: 创建SQL表达式参数，通过SQL查询获取参数值
- **操作步骤**:
  1. 输入参数ID和参数名称
  2. 在参数配置页面设置SQL表达式
- **适用场景**: 
  - 需要从数据库查询获取参数值
  - 需要根据数据动态计算参数值
- **注意事项**: 
  - SQL表达式必须返回单个值
  - 支持使用系统变量，如：@WebUser.No
  - SQL表达式会在每次调用时执行
`);this.ForEntityClassID="TS.FrmUI.SFApiPara",this.PageTitle="新建"}Init(){return S(this,null,function*(){this.AddGroup("A","新建内置参数","icon-list"),this.TextBox2_NameNo("LetVar","变量参数",this.LetVar_Help,"","参数ID","参数名称",""),this.SelectItemsByList("LetVar.CodeStruct","存储位置",this.LetVar_CodeStruct_Help,!1,yield this.GetCodeStruct()),this.SelectItemsByList("LetVar.CodeStruct.BU","业务单元-BuessUnit",this.LetVar_BU_Help,!1,yield this.GenerBuessUnit()),this.TextBox2_NameNo("ConstVar","常量参数",this.ConstVar_Help,"","参数ID","参数名称",""),this.TextBox2_NameNo("SQLExp","SQL表达式",this.SQLExp_Help,"","参数ID","参数名称","")})}GetCodeStruct(){return S(this,null,function*(){return JSON.stringify([{No:"0",Name:"Cookies(比如:token 获取后可以反复使用)"},{No:"1",Name:"不存储:(每次获取的时候重新计算)"}])})}GenerBuessUnit(){return S(this,null,function*(){const P=yield new m("BP.WF.HttpHandler.WF_Admin_AttrNode").DoMethodReturnJson("ActionDtl_Init");return JSON.stringify(P)})}GenerSorts(){return S(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,P,u,r,w){return S(this,null,function*(){if(e=="ConstVar"){const t=new y;return t.DBSrcNo=this.RefPKVal,t.AttrKey=r,t.MyPK=t.DBSrcNo+"_"+r,(yield t.IsExits())==!0?new n(l.Error,"编号["+r+"]已经存在."):(t.AttrName=u,t.DataType=1,yield t.Insert(),new n(l.GoToUrl,_.UrlEn(t.classID,t.MyPK)))}if(e=="SQLExp"){const t=new y;return t.DBSrcNo=this.RefPKVal,t.AttrKey=r,t.MyPK=t.DBSrcNo+"_"+r,(yield t.IsExits())==!0?new n(l.Error,"编号["+r+"]已经存在."):(t.AttrName=u,t.DataType=1,t.ApiParaModel=2,yield t.Insert(),new n(l.GoToUrl,_.UrlEn(t.classID,t.MyPK)))}if(e=="LetVar"){const t=new y;return t.DBSrcNo=this.RefPKVal,t.AttrKey=r,t.AttrName=u,t.MyPK=t.DBSrcNo+"_"+r,(yield t.IsExits())==!0?new n(l.Error,"编号["+r+"]已经存在."):(t.ApiParaModel=1,t.DataType=1,yield t.Insert(),new n(l.GoToUrl,_.UrlEn(t.classID,t.MyPK)))}if(e=="LetVar.CodeStruct"){const t=this.RequestVal("tb2","LetVar"),a=this.RefPKVal+"_"+t,o=new y(a);if((yield o.RetrieveFromDBSources())==0)return new n(l.Error,"请先创建“变量参数”，再设置存储位置。");o.ApiParaStore=u,yield o.Update();return}if(e=="LetVar.CodeStruct.BU"){const t=this.RequestVal("tb2","LetVar"),a=this.RequestVal("tb1","LetVar"),o=this.RefPKVal+"_"+t,i=new y(o);return(yield i.RetrieveFromDBSources())==0?new n(l.Error,"请先创建“变量参数”，再选择业务单元。"):(i.AttrName=a,i.ApiParaModel=1,i.DataType=1,i.ApiParaStore=this.RequestVal("tb1","LetVar.CodeStruct"),i.ExpDoc=u,yield i.Update(),new n(l.GoToUrl,_.UrlEn(i.classID,i.MyPK)))}})}}export{A as GPN_ApiPara};
