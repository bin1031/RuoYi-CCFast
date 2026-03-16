import{Ik as e,Sj as t,_A as n,aM as r,xj as i}from"./mobile-app-B7PGQM-Z.js";import{t as a}from"./SFApiPara-HYdmehXc.js";var o=class extends t{constructor(){super(`GPN_ApiPara`),this.ForEntityClassID=`TS.FrmUI.SFApiPara`,this.PageTitle=`新建`}async Init(){this.AddGroup(`A`,`新建内置参数`,`icon-list`),this.TextBox2_NameNo(`LetVar`,`变量参数`,this.LetVar_Help,``,`参数ID`,`参数名称`,``),this.SelectItemsByList(`LetVar.CodeStruct`,`存储位置`,this.LetVar_CodeStruct_Help,!1,await this.GetCodeStruct()),this.SelectItemsByList(`LetVar.CodeStruct.BU`,`业务单元-BuessUnit`,this.LetVar_BU_Help,!1,await this.GenerBuessUnit()),this.TextBox2_NameNo(`ConstVar`,`常量参数`,this.ConstVar_Help,``,`参数ID`,`参数名称`,``),this.TextBox2_NameNo(`SQLExp`,`SQL表达式`,this.SQLExp_Help,``,`参数ID`,`参数名称`,``)}async GetCodeStruct(){return JSON.stringify([{No:`0`,Name:`Cookies(比如:token 获取后可以反复使用)`},{No:`1`,Name:`不存储:(每次获取的时候重新计算)`}])}async GenerBuessUnit(){let t=await new e(`BP.WF.HttpHandler.WF_Admin_AttrNode`).DoMethodReturnJson(`ActionDtl_Init`);return JSON.stringify(t)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(e,t,o,s,c){if(e==`ConstVar`){let e=new a;return e.DBSrcNo=this.RefPKVal,e.AttrKey=s,e.MyPK=e.DBSrcNo+`_`+s,await e.IsExits()==1?new i(r.Error,`编号[`+s+`]已经存在.`):(e.AttrName=o,e.DataType=1,await e.Insert(),new i(r.GoToUrl,n.UrlEn(e.classID,e.MyPK)))}if(e==`SQLExp`){let e=new a;return e.DBSrcNo=this.RefPKVal,e.AttrKey=s,e.MyPK=e.DBSrcNo+`_`+s,await e.IsExits()==1?new i(r.Error,`编号[`+s+`]已经存在.`):(e.AttrName=o,e.DataType=1,e.ApiParaModel=2,await e.Insert(),new i(r.GoToUrl,n.UrlEn(e.classID,e.MyPK)))}if(e==`LetVar`){let e=new a;return e.DBSrcNo=this.RefPKVal,e.AttrKey=s,e.AttrName=o,e.MyPK=e.DBSrcNo+`_`+s,await e.IsExits()==1?new i(r.Error,`编号[`+s+`]已经存在.`):(e.ApiParaModel=1,e.DataType=1,await e.Insert(),new i(r.GoToUrl,n.UrlEn(e.classID,e.MyPK)))}if(e==`LetVar.CodeStruct`){let e=this.RequestVal(`tb2`,`LetVar`),t=new a(this.RefPKVal+`_`+e);if(await t.RetrieveFromDBSources()==0)return new i(r.Error,`请先创建“变量参数”，再设置存储位置。`);t.ApiParaStore=o,await t.Update();return}if(e==`LetVar.CodeStruct.BU`){let e=this.RequestVal(`tb2`,`LetVar`),t=this.RequestVal(`tb1`,`LetVar`),s=new a(this.RefPKVal+`_`+e);return await s.RetrieveFromDBSources()==0?new i(r.Error,`请先创建“变量参数”，再选择业务单元。`):(s.AttrName=t,s.ApiParaModel=1,s.DataType=1,s.ApiParaStore=this.RequestVal(`tb1`,`LetVar.CodeStruct`),s.ExpDoc=o,await s.Update(),new i(r.GoToUrl,n.UrlEn(s.classID,s.MyPK)))}}LetVar_Help=`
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
`;LetVar_CodeStruct_Help=`
#### 存储位置
- **功能说明**: 选择变量参数的存储方式
- **存储方式**:
  - **Cookies**: 参数值存储在Cookies中，获取后可以反复使用（如token）
  - **不存储**: 每次获取参数时重新计算，不进行存储
- **注意事项**: 
  - Cookies方式适用于需要持久化的参数（如认证token）
  - 不存储方式适用于每次都需要重新计算的参数
`;LetVar_BU_Help=`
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
`;ConstVar_Help=`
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
`;SQLExp_Help=`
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
`};export{o as GPN_ApiPara};