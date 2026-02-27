var T=Object.defineProperty;var F=(s,S,t)=>S in s?T(s,S,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[S]=t;var o=(s,S,t)=>F(s,typeof S!="symbol"?S+"":S,t);var D=(s,S,t)=>new Promise((b,i)=>{var n=r=>{try{e(t.next(r))}catch(a){i(a)}},m=r=>{try{e(t.throw(r))}catch(a){i(a)}},e=r=>r.done?b(r.value):Promise.resolve(r.value).then(n,m);e((t=t.apply(s,S)).next())});import{X as u,G as l,k as c,ay as d,p as W,B as L,r as p}from"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";class Q extends u{constructor(){super("GPN_SFTable");o(this,"WebApi_Url",`
#### 服务链接
- **功能说明**: 输入WebApi接口的路径和参数
- **路径格式**: 
  - 仅输入主机端口号后面的部分
  - 不需要包含协议（http://）和主机地址
  - 示例：/api/GetDeptList
- **参数格式**: 
  - 可以在路径后添加参数
  - 支持使用@WebUser.*等系统变量
  - 示例：/api/GetDeptList?DeptNo=@WebUser.DeptNo
- **注意事项**: 
  - 路径必须以"/"开头
  - 参数会自动拼接到URL中
`);o(this,"SrcHelp",`
#### 选择数据源
- **功能说明**: 选择字典表的数据源
- **操作说明**: 
  - 从数据源列表中选择一个数据源
  - 如果没有合适的数据源，请先创建数据源
- **注意事项**: 
  - 数据源是字典表的基础
  - 必须先创建数据源才能创建字典表
`);o(this,"SFTable",`
#### 内置字典表
- **功能说明**: 创建系统内置的字典表，用户可以自己维护数据
- **适用场景**: 
  - 省份、片区、城市、税种、税目等基础数据
  - 需要用户自己维护的字典数据
- **数据结构**: 
  - **编号名称格式**: 平级结构，如省份、片区（No、Name两列）
  - **树结构**: 树形结构，如部门、产品目录（No、Name、ParentNo三列）
- **数据存储**: 
  - 数据存储在 Sys_SFTableDtl 表中
  - 用户可以通过CCForm自己定义和维护基础数据
- **操作步骤**:
  1. 输入字典ID和字典名称
  2. 选择数据结构（编号名称或树结构）
  3. 系统会自动创建字典表
`);o(this,"Handler",`
#### 微服务Handler字典表
- **功能说明**: 通过微服务Handler获取字典数据
- **适用场景**: 
  - 需要调用微服务接口获取数据
  - 需要执行复杂业务逻辑的场景
- **操作步骤**:
  1. 输入字典ID和字典名称
  2. 填写Handler方法名或SQL语句
  3. 系统会自动创建字典表配置
- **注意事项**: 
  - Handler方法需要返回字典格式的数据
  - 返回数据必须包含No和Name字段
`);o(this,"SQL",`
#### SQL查询字典表
- **功能说明**: 通过SQL语句从数据源中查询字典数据
- **SQL格式**: 
  - 必须返回No和Name两列（树结构需要ParentNo列）
  - 可以使用CCBPM表达式
- **支持的表达式**: 
  - @WebUser.No：当前用户编号
  - @WebUser.Name：登录名称
  - @WebUser.DeptNo：登录人所在部门
  - @WebUser.OrgNo：登录人所在组织
- **示例**: 
  - 本部门的人员：
    \`SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'\`
  - 我的下级部门：
    \`SELECT No,Name FROM Port_Dept WHERE ParentNo='@WebUser.DeptNo'\`
- **注意事项**: 
  - SQL语句必须返回No和Name列
  - 树结构需要返回ParentNo列
  - 可以使用AS关键字设置别名
`);o(this,"SQL_Doc",`
#### 填写SQL
- **功能说明**: 输入SQL查询语句，用于从数据源获取字典数据
- **SQL格式要求**: 
  - 必须返回No和Name两列
  - 树结构需要返回ParentNo列
  - 可以使用AS关键字设置别名
- **支持的表达式**: 
  - @WebUser.No：当前用户编号
  - @WebUser.Name：登录名称
  - @WebUser.DeptNo：登录人所在部门
  - @WebUser.OrgNo：登录人所在组织
- **示例**: 
  - 本部门的人员：
    \`SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'\`
  - 我的下级部门：
    \`SELECT No,Name FROM Port_Dept WHERE ParentNo='@WebUser.DeptNo'\`
- **注意事项**: 
  - SQL语句会在数据源上执行
  - 确保SQL语法正确
  - 注意SQL注入安全问题
`);o(this,"JavaScript",`
#### JavaScript字典表
- **功能说明**: 通过JavaScript函数获取字典数据
- **适用场景**: 
  - 需要执行复杂计算逻辑的场景
  - 需要动态生成字典数据的场景
- **函数格式**: 
  - 函数必须返回字典格式的数据
  - 返回格式：\`[{No:'001',Name:'选项1'},{No:'002',Name:'选项2'}]\`
- **示例**: 
\`\`\`javascript
function MyDict() {
  return [
    {No:'001',Name:'选项1'},
    {No:'002',Name:'选项2'}
  ];
}
\`\`\`
- **注意事项**: 
  - 函数名需要与填写的方法名一致
  - 函数必须返回数组格式
  - 数组元素必须包含No和Name属性
`);o(this,"WebApi",`
#### WebApi接口字典表
- **功能说明**: 通过WebApi接口获取字典数据
- **适用场景**: 
  - 需要从外部系统获取字典数据
  - 需要调用Web服务获取数据
- **操作步骤**:
  1. 输入字典ID和字典名称
  2. 填写WebApi接口路径和参数
  3. 选择数据结构（编号名称或树结构）
  4. 系统会自动创建字典表配置
- **注意事项**: 
  - WebApi接口必须返回JSON格式数据
  - 返回数据必须包含No和Name字段
  - 支持GET和POST请求方式
`);o(this,"WebApi_Doc",`
#### 服务链接
- **功能说明**: 输入WebApi接口的完整路径和参数
- **路径格式**: 
  - 仅输入主机端口号后面的部分
  - 示例：/api/GetDeptList
- **参数格式**: 
  - 可以在路径后添加参数
  - 支持使用@WebUser.*等系统变量
  - 示例：/api/GetDeptList?DeptNo=@WebUser.DeptNo
- **返回数据格式**: 
  - 必须返回JSON格式
  - 必须包含No和Name字段
  - 示例：\`[{No:'001',Name:'部门1'},{No:'002',Name:'部门2'}]\`
`);o(this,"Docs1",`
#### 帮助
- 功能待完善，敬请期待
`);o(this,"Docs2",`
#### 帮助
- 功能待完善，敬请期待
`);o(this,"Docs4",`
#### String类型枚举
- **功能说明**: 创建String类型的枚举字段
- **填写格式**: 
  - 格式：枚举值,枚举标签
  - 示例：ty,团员;dy,党员;qz,群众
  - 系统解析：ty=团员，dy=党员，qz=群众
- **数据存储**: 
  - String类型的枚举也称为标记枚举
  - 字母存储在一个列，标签存储在另一个列
  - 在表单里字段是abc，系统会自动创建一个影子字段abcT
  - abc字段存储的是标记（如ty、dy、qz）
  - abcT字段存储的是标签（如团员、党员、群众）
- **注意事项**: 
  - 枚举值必须唯一
  - 枚举标签用于界面显示
`);this.ForEntityClassID="TS.FrmUI.SFTable",this.PageTitle="新建字典"}Init(){this.AddGroup("A","新建字典"),this.TextBox2_NameNo("SFTableDict","内置字典表",this.SFTable,"SF_","字典ID","字典名称",""),this.SelectItemsByList("SFTableDict.CodeStruct","数据结构",this.SFTable,!1,this.GetCodeStruct()),this.TextBox2_NameNo("SQL","SQL查询字典表",this.SQL,"SQL_","字典ID","字典名称",""),this.TextSQL("SQL.Doc","填写SQL",this.SQL_Doc,"查询SQL","SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'","查询语句"),this.SelectItemsByList("SQL.Doc.CodeStruct","数据结构",this.SFTable,!1,this.GetCodeStruct()),this.TextBox2_NameNo("WebApi","WebApi接口字典表",this.WebApi,"","字典ID","字典名称",""),this.TextSQL("WebApi.Doc","服务链接",this.WebApi_Url,"路径与参数","/xxx.do","输入主机的后部分"),this.SelectItemsByList("WebApi.Doc.CodeStruct","数据结构",this.SFTable,!1,this.GetCodeStruct()),this.TextBox2_NameNo("Handler","微服务Handler字典表",this.Handler,"Handler_","字典ID","字典名称",""),this.TextSQL("Handler.Doc","填写内容",this.SQL_Doc,"查询SQL","SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'","查询语句"),this.AddGroup("B","相关功能"),this.AddFunction("AdminDBSrc_ToUrl","数据源维护",this.GotoUrl)}GetCodeStruct(){return JSON.stringify([{No:"0",Name:"编号名称"},{No:"1",Name:"树结构"}])}GotoUrl(){const t="/@/WF/Comm/Search.vue?EnName=TS.Sys.SFDBSrc";return new l(c.GoToUrl,t)}GenerSorts(){return D(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,b,i,n,m){return D(this,null,function*(){const e=new d;if(e.Name=i,e.No=n,e.TableDesc=m,e.RDT=W.CurrentDateTime,t.includes(".")==!1&&(yield e.IsExits()))return new l(c.Error,"编号["+e.No+"]已存在.");if(t==="SFTableDict.CodeStruct"){e.Name=this.RequestVal("tb1","SFTableDict"),e.No=this.RequestVal("tb2","SFTableDict"),e.FK_SFDBSrc="local",e.DBSrcType="SysDict",e.DBType=0,e.FK_Val=e.No,e.NoGenerModel=1,e.CodeStruct=this.RequestVal("tb1","SFTableDict.CodeStruct"),e.CodeStruct==0?e.SetPara("EnName","TS.FrmUI.SFTableNoName"):e.SetPara("EnName","TS.FrmUI.SFTableTree"),yield e.Insert();const a=new L("BP.Sys.SFTable",e.No);yield a.Retrieve(),yield a.DoMethodReturnString("GenerDataOfJson");let N="";return N="/@/WF/Comm/En.vue?EnName="+e.GetParaString("EnName","")+"&PKVal="+e.No,new l(c.GoToUrl,N)}if(t=="SQL.Doc.CodeStruct"){e.Name=this.RequestVal("tb1","SQL"),e.No=this.RequestVal("tb2","SQL"),e.DBSrcType="SQL",e.CodeStruct=this.RequestVal("tb1","SQL.Doc.CodeStruct");let a="TS.FrmUI.SFTableSQLNoName";e.CodeStruct==1&&(a="TS.FrmUI.SFTableSQLTree"),e.SetPara("EnName",a),e.SelectStatement=this.RequestVal("tb2","SQL.Doc"),e.FK_SFDBSrc=this.RequestVal("tb1","SQL.Doc"),e.FK_Val=e.No,yield e.Insert();const N=p.UrlEn(a,e.No);return new l(c.GoToUrl,N)}if(t=="WebApi.Doc.CodeStruct"){e.Name=this.RequestVal("tb1","WebApi"),e.No=this.RequestVal("tb2","WebApi"),e.DBSrcType="WebApi",e.CodeStruct=this.RequestVal("tb1","WebApi.Doc.CodeStruct");let a="TS.FrmUI.SFTableWebApiNoName";e.CodeStruct==1&&(a="TS.FrmUI.SFTableWebApiTree"),e.SetPara("EnName",a),e.SelectStatement=this.RequestVal("tb2","WebApi.Doc"),e.FK_SFDBSrc=this.RequestVal("tb1","WebApi.Doc"),e.FK_Val=e.No,yield e.Insert();const N=p.UrlEn(a,e.No);return new l(c.GoToUrl,N)}t=="Handler.Doc"&&(e.Name=this.RequestVal("tb1","Handler"),e.No=this.RequestVal("tb2","Handler"),e.DBSrcType="Handler"),t=="JavaScript.Doc"&&(e.Name=this.RequestVal("tb1","JavaScript"),e.No=this.RequestVal("tb2","JavaScript"),e.DBSrcType="JavaScript");let r="";if(t==="Handler.Doc"&&(r="TS.FrmUI.SFTableHandler"),t==="JavaScript.Doc"&&(r="TS.FrmUI.SFTableJS"),e.SelectStatement=n,e.FK_SFDBSrc=i,e.FK_Val=e.No,r!==""){e.SetPara("EnName",r),e.SelectStatement=n,e.FK_SFDBSrc=i,e.FK_Val=e.No,yield e.Insert();const a="/@/WF/Comm/En.vue?EnName="+r+"&PKVal="+e.No;return new l(c.GoToUrl,a)}})}}export{Q as GPN_SFTable};
