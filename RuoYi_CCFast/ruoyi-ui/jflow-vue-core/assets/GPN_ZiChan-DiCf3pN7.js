import{Sj as e,_A as t,aM as n,xj as r}from"./mobile-app-B7PGQM-Z.js";import"./YJLX-8LwQBnAU.js";import{ZiChan as i}from"./ZiChan-Dsyj2y8O.js";var a=class extends e{constructor(){super(`GPN_ZiChan`),this.ForEntityClassID=`TS.Demo.ZiChan`,this.PageTitle=`新建资产`}Init(){this.AddGroup(`A`,`新建资产`),this.SelectItemsByList(`ZCLX`,`选择资产类型`,this.SFTable,!1,this.GetCodeStruct())}GetCodeStruct(){return JSON.stringify([{No:`0`,Name:`物理机`},{No:`1`,Name:`虚拟机`}])}GotoUrl(){return new r(n.GoToUrl,`/@/WF/Comm/Search.vue?EnName=TS.Sys.SFDBSrc`)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(e,a,o,s,c){let l=new i;l.Name=s,l.ZCLX=o,await l.Insert();let u=t.UrlEn(`TS.Demo.ZiChan`,l.No);return new r(n.GoToUrl,u)}WebApi_Url=`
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
`;SrcHelp=`
#### 选择数据源
- **功能说明**: 选择字典表的数据源
- **操作说明**: 
  - 从数据源列表中选择一个数据源
  - 如果没有合适的数据源，请先创建数据源
- **注意事项**: 
  - 数据源是字典表的基础
  - 必须先创建数据源才能创建字典表
`;SFTable=`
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
`;Handler=`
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
`;SQL=`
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
`;SQL_Doc=`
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
`;JavaScript=`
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
`;WebApi=`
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
`;WebApi_Doc=`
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
`;Docs1=`
#### 帮助
- 功能待完善，敬请期待
`;Docs2=`
#### 帮助
- 功能待完善，敬请期待
`;Docs4=`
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
`};export{a as GPN_ZiChan};