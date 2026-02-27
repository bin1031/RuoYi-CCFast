var p=Object.defineProperty;var b=(s,o,r)=>o in s?p(s,o,{enumerable:!0,configurable:!0,writable:!0,value:r}):s[o]=r;var t=(s,o,r)=>b(s,typeof o!="symbol"?o+"":o,r);var n=(s,o,r)=>new Promise((e,a)=>{var N=i=>{try{l(r.next(i))}catch(c){a(c)}},W=i=>{try{l(r.throw(i))}catch(c){a(c)}},l=i=>i.done?e(i.value):Promise.resolve(i.value).then(N,W);l((r=r.apply(s,o)).next())});import{GenerDBSrc as m}from"./GenerDBSrc-BZCNG-GA.js";import{PageBaseGroupEdit as h}from"./PageBaseGroupEdit-XA5NiGIs.js";import{H as D,y as S,r as U,G as B,k as F}from"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Help-D0bDMZWg.js";class I extends h{constructor(){super("GPE_GenerDBSrcSearch");t(this,"HelpNone",`
  #### 帮助
  - 不设置，不启用数据源功能。
  - 请参考其他的选项进行配置。
  `);t(this,"HelpSFProc",`
  #### 选择存储过程
  - 从已配置的数据源中选择一个存储过程作为数据源。
  - 首先需要在数据源管理中创建数据源主机。
  - 然后在该数据源下创建存储过程配置。
  - 存储过程将返回执行结果作为数据源。
  #### 使用场景
  - 适用于需要执行复杂业务逻辑的场景。
  - 存储过程可以接收参数，支持动态数据获取。
  #### 参数支持
  - 支持 @WebUser.* 表达式，如 @WebUser.No、@WebUser.Name 等。
  - 支持流程环境变量：@FlowNo、@NodeID、@WorkID。
  - 支持表单环境变量：@OID、@No、@字段名。
  `);t(this,"HelpBuessUnit",`
  #### 业务单元
  - 选择系统中的业务单元作为数据源。
  - 业务单元是系统中用于组织和管理业务逻辑的基本单位。
  - 该选项会从系统中获取所有可用的业务单元列表。
  #### 使用场景
  - 适用于需要根据业务单元进行数据筛选的场景。
  - 常用于流程配置、权限控制等场景。
  #### 数据格式
  - 返回的数据包含业务单元的编号和名称。
  - 数据格式：{No: '业务单元编号', Name: '业务单元名称'}
  `);t(this,"HelpEventBase",`
  #### 事件类
  - 选择系统中的事件类作为数据源。
  - 事件类用于定义系统中可触发的事件类型。
  - 该选项会从系统中获取所有可用的事件类列表。
  #### 使用场景
  - 适用于需要根据事件类型进行数据处理的场景。
  - 常用于流程事件、表单事件等配置场景。
  #### 数据格式
  - 返回的数据包含事件类的编号和名称。
  - 数据格式：{No: '事件类编号', Name: '事件类名称'}
  `);t(this,"HelpSearchDBSrc",`
  #### 选择查询数据源
  - 从已配置的数据源中选择一个查询数据源。
  - 首先需要在数据源管理中创建数据源主机。
  - 然后在该数据源下创建查询配置（SFSearch）。
  - 查询数据源返回的是结果集合，返回的列名要与字段名匹配。
  #### 使用场景
  - 适用于需要从数据库查询多行数据的场景。
  - 常用于列表展示、数据筛选等场景。
  #### 注意事项
  - 返回的数据至少包含两列：No（编号）和 Name（名称）。
  - 返回的列名要与目标字段名匹配，可以使用 AS 关键字进行别名设置。
  - 示例：SELECT BianHao as No, XingMing as Name FROM Port_Emp
  #### 参数支持
  - 支持 @WebUser.* 表达式，如 @WebUser.No、@WebUser.Name 等。
  - 支持流程环境变量：@FlowNo、@NodeID、@WorkID。
  - 支持表单环境变量：@OID、@No、@字段名。
  - 查询时，关键词的替换标识为 @Key。
  `);t(this,"HelpSFTableDBSrc",`
  #### 选择字典数据源
  - 从已配置的数据源中选择一个字典数据源。
  - 首先需要在数据源管理中创建数据源主机。
  - 然后在该数据源下创建字典配置（SFTable）。
  - 字典数据源返回编号和名称的键值对，用于下拉选择等场景。
  #### 使用场景
  - 适用于下拉框、单选、多选等需要键值对数据的场景。
  - 常用于表单字段的数据源配置。
  #### 数据格式
  - 返回格式：编号（No）、名称（Name）两列的数据源。
  - 如果需要树结构，需要三列：No、Name、ParentNo。
  - 示例：SELECT No, Name FROM Port_Dept（平级结构）
  - 示例：SELECT No, Name, ParentNo FROM Port_Dept（树形结构）
  #### 注意事项
  - 返回的格式区分大小写，列名必须为 No 和 Name。
  - 支持内置表达式和外部参数变量。
  #### 参数支持
  - 支持 @WebUser.* 表达式，如 @WebUser.No、@WebUser.Name 等。
  - 支持流程环境变量：@FlowNo、@NodeID、@WorkID。
  - 支持表单环境变量：@OID、@No、@字段名。
  `);t(this,"SelfWebApiGet_SFTable",`
  #### 字典模式 - WebApi Get请求
  - 通过WebApi Get请求获取字典数据源。
  - 首先需要在数据源中创建主机配置。
  - 返回格式：编号、名称列的数据源，返回的JSON格式需要通过数据源能够解析。
  #### Url表达式
  - 格式：/XX/XX/xxx/xxxx/xxx@Paras
  - 支持ccbpm表达式，url的部分要从 /XX/XX/xxx 开始
  - 示例：/api/GetDeptList@DeptNo=@WebUser.DeptNo
  #### 参数支持
  - 支持 @WebUser.* 表达式：
    - @WebUser.No：登录人员的账号
    - @WebUser.Name：登录人员的名称
    - @WebUser.DeptNo：登录人员的部门编号
    - @WebUser.DeptName：登录人员的部门名称
    - @WebUser.OrgNo：登录人员的组织编号
    - @WebUser.Token：登录人员的Token
  - 支持流程环境变量：
    - @FlowNo：当前流程编号
    - @NodeID：当前节点ID
    - @WorkID：当前工作ID
  - 支持表单环境变量：
    - @OID、@No：表单主键
    - @字段名：如 @JE、@Age、@XingBie，在执行时系统会自动替换为对应字段的值
  #### 返回数据格式示例
  - 平级结构：\`[{No:'001',Name:'部门1'},{No:'002',Name:'部门2'}]\`
  - 树形结构：\`[{No:'001',Name:'部门1',ParentNo:''},{No:'002',Name:'部门2',ParentNo:'001'}]\`
  `);t(this,"SelfWebApiGet_SFSearch",`
  #### 查询模式 - WebApi Get请求
  - 通过WebApi Get请求获取查询数据源。
  - 首先需要在数据源中创建主机配置。
  - 查询：返回的是结果集合，返回的列名要与字段名匹配。
  - 表达式里支持变量参数。
  #### Url表达式
  - 格式：/XX/XX/xxx/xxxx/xxx@Paras
  - 支持ccbpm表达式，url的部分要从 /XX/XX/xxx 开始
  - 示例：/api/GetEmpList@DeptNo=@WebUser.DeptNo&Keyword=@Key
  #### 参数支持
  - 支持 @WebUser.* 表达式：
    - @WebUser.No：登录人员的账号
    - @WebUser.Name：登录人员的名称
    - @WebUser.DeptNo：登录人员的部门编号
    - @WebUser.DeptName：登录人员的部门名称
    - @WebUser.OrgNo：登录人员的组织编号
    - @WebUser.Token：登录人员的Token
  - 支持流程环境变量：
    - @FlowNo：当前流程编号
    - @NodeID：当前节点ID
    - @WorkID：当前工作ID
  - 支持表单环境变量：
    - @OID、@No：表单主键
    - @字段名：如 @JE、@Age、@XingBie，在执行时系统会自动替换为对应字段的值
  - 查询关键词：@Key（当用户输入关键词搜索时，会自动替换为搜索关键词）
  #### 返回数据格式示例
  - \`[{No:'001',Name:'张三',Tel:'13800138000'},{No:'002',Name:'李四',Tel:'13800138001'}]\`
  - 注意：返回的数据至少包含两列 No 和 Name
  `);t(this,"SelfWebApiGet_SFProc",`
  #### 存储过程模式 - WebApi Get请求
  - 通过WebApi Get请求执行存储过程。
  - 首先需要在数据源中创建主机配置。
  - 过程：执行的过程，返回执行结果。
  #### Url表达式
  - 格式：/XX/XX/xxx/xxxx/xxx@Paras
  - 支持ccbpm表达式，url的部分要从 /XX/XX/xxx 开始
  - 示例：/api/ExecProc@ProcName=MyPrc&OID=@OID
  #### 参数支持
  - 支持 @WebUser.* 表达式：
    - @WebUser.No：登录人员的账号
    - @WebUser.Name：登录人员的名称
    - @WebUser.DeptNo：登录人员的部门编号
    - @WebUser.DeptName：登录人员的部门名称
    - @WebUser.OrgNo：登录人员的组织编号
    - @WebUser.Token：登录人员的Token
  - 支持流程环境变量：
    - @FlowNo：当前流程编号
    - @NodeID：当前节点ID
    - @WorkID：当前工作ID
  - 支持表单环境变量：
    - @OID、@No：表单主键
    - @字段名：如 @JE、@Age、@XingBie，在执行时系统会自动替换为对应字段的值
  `);t(this,"SelfSQL_SFTable",`
  #### 字典模式 - 自定义SQL
  - 通过自定义SQL语句获取字典数据源。
  - 返回格式：编号、名称列的数据源。
  #### SQL格式
  - 平级结构示例：\`SELECT No, Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'\`
  - 树形结构示例：\`SELECT No, Name, ParentNo FROM Port_Dept WHERE FK_OrgNo='@WebUser.OrgNo'\`
  - 注意：返回的格式区分大小写，列名必须为 No 和 Name（树形结构需要 ParentNo）。
  - 支持内置表达式，支持外部参数变量。
  #### 级联查询执行参数
  - 在级联查询，数据源必须有一个@Key的参数。
  - 比如: 省份级联城市,配置数据源, SELECT No,Name FROM CN_City WHERE FK_SF='@Key' 

  #### 参数支持
  - 支持 @WebUser.* 表达式：
    - @WebUser.No：登录人员的账号
    - @WebUser.Name：登录人员的名称
    - @WebUser.DeptNo：登录人员的部门编号
    - @WebUser.DeptName：登录人员的部门名称
    - @WebUser.OrgNo：登录人员的组织编号
    - @WebUser.Token：登录人员的Token
  - 支持流程环境变量：
    - @FlowNo：当前流程编号
    - @NodeID：当前节点ID
    - @WorkID：当前工作ID
  - 支持表单环境变量：
    - @OID、@No：表单主键
    - @字段名：如 @JE、@Age、@XingBie，在执行时系统会自动替换为对应字段的值
  `);t(this,"SelfSQL_SFSearch",`
  #### 查询模式 - 自定义SQL
  - 通过自定义SQL语句获取查询数据源。
  - 查询：返回的是结果集合，返回的列名要与字段名匹配。
  - 注意：返回的数据至少包含两列 No 和 Name。
  - 表达式里支持变量参数。
  #### SQL格式示例
  - \`SELECT BianHao as No, XingMing as Name, Tel as DianHua FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'\`
  - 说明：使用 AS 关键字设置别名，确保返回的列名为 No 和 Name。
  #### 参数支持
  - 支持 @WebUser.* 表达式：
    - @WebUser.No：登录人员的账号
    - @WebUser.Name：登录人员的名称
    - @WebUser.DeptNo：登录人员的部门编号
    - @WebUser.DeptName：登录人员的部门名称
    - @WebUser.OrgNo：登录人员的组织编号
    - @WebUser.Token：登录人员的Token
  - 支持流程环境变量：
    - @FlowNo：当前流程编号
    - @NodeID：当前节点ID
    - @WorkID：当前工作ID
  - 支持表单环境变量：
    - @OID、@No：表单主键
    - @字段名：如 @JE、@Age、@XingBie，在执行时系统会自动替换为对应字段的值
  - 查询关键词：@Key（当用户输入关键词搜索时，会自动替换为搜索关键词）
  #### 使用场景示例
  - 在SQL的WHERE条件中使用：\`WHERE XingMing LIKE '%@Key%' OR Tel LIKE '%@Key%'\`
  `);t(this,"SelfSQL_SFProc",`
  #### 存储过程模式 - 自定义SQL
  - 通过自定义SQL语句执行存储过程。
  - 过程：执行的存储过程，返回执行结果。
  #### SQL格式示例
  - 格式1：\`Exec MyPrc @OID\`（传入表单主键）
  - 格式2：\`Exec MyPrc @WorkID\`（传入工作ID）
  - 格式3：\`Exec MyPrc @OID, @WebUser.No\`（传入多个参数）
  #### 参数支持
  - 支持 @WebUser.* 表达式：
    - @WebUser.No：登录人员的账号
    - @WebUser.Name：登录人员的名称
    - @WebUser.DeptNo：登录人员的部门编号
    - @WebUser.DeptName：登录人员的部门名称
    - @WebUser.OrgNo：登录人员的组织编号
    - @WebUser.Token：登录人员的Token
  - 支持流程环境变量：
    - @FlowNo：当前流程编号
    - @NodeID：当前节点ID
    - @WorkID：当前工作ID
  - 支持表单环境变量：
    - @OID、@No：表单主键
    - @字段名：如 @JE、@Age、@XingBie，在执行时系统会自动替换为对应字段的值
  `);t(this,"StaticData",`
  #### 静态数据
  - 静态文本数据源，直接输入JSON格式的数据。
  - 适用于数据量小、固定不变的场景。
  - 如果需要过滤条件的时候时，需要的根据静态数据源的的第三个字段来判断，和调用时的Key参数值来判断
  #### JSON格式示例
  - 字典模式（平级结构）：
    \`\`\`json
    [
      {No:'001',Name:'选项1'},
      {No:'002',Name:'选项2'},
      {No:'003',Name:'选项3'}
    ]
    \`\`\`
  - 字典模式（树形结构）：
    \`\`\`json
    [
      {No:'001',Name:'父级1',ParentNo:''},
      {No:'002',Name:'子级1',ParentNo:'001'},
      {No:'003',Name:'子级2',ParentNo:'001'}
    ]
    \`\`\`
  - 查询模式：
    \`\`\`json
    [
      {No:'001',Name:'张三',Tel:'13800138000'},
      {No:'002',Name:'李四',Tel:'13800138001'}
    ]
    \`\`\`
  - 参数过滤：如果Key=13800138001,则根据Tel字段列匹配Key的值，如果相同则查询出来
    - 静态数据源
      \`\`\`json
      [
        {No:'001',Name:'张三',Tel:'13800138000'},
        {No:'002',Name:'李四',Tel:'13800138001'}
      ]
      \`\`\`
    - 查询结果
       \`\`\`json
        [
          {No:'002',Name:'李四',Tel:'13800138001'}
        ]
        \`\`\`
  #### 注意事项
  - 必须使用标准的JSON格式。
  - 字典模式必须包含 No 和 Name 字段。
  - 查询模式至少包含 No 和 Name 字段，可以包含其他字段。
  - 树形结构需要包含 ParentNo 字段。
  `);this.PageTitle="数据源"}Init(){return n(this,null,function*(){this.entity=new m,this.KeyOfEn="DoWay",this.AddGroup("A","配置数据源");let r=this.GetRequestVal("MarkID");(r==null||r=="")&&(r="Main");let e=this.GetRequestVal("DBModel");(e==null||e=="")&&(e="Search");const a=new D("BP.CCFast.Handler_CCFast");a.AddPara("PKVal",this.GetRequestVal("PKVal")),a.AddPara("MarkID",r),a.AddPara("DBModel",e);const N=yield a.DoMethodReturnString("GenerDBSrc_InitData");this.entity.setPKVal(N==null?void 0:N.MyPK),this.Btns=[{pageNo:"StaticData",list:["检查JSON格式"]},{pageNo:"SearchDBSrc",list:["查询属性"]},{pageNo:"SelfSQL",list:["新建数据源"]},{pageNo:"SelfWebApiGet",list:["新建数据源"]},{pageNo:"SelfWebApiPost",list:["新建数据源"]}],this.Blank("None","不启用",this.GenerHelp(e,"None")),this.DBSrcSQL("SelfSQL","自定义SQL","DBSrc","Doc",this.GenerHelp(e,"SelfSQL")),this.DBSrcWebApiGet("SelfWebApiGet","自定义WebApiGet","DBSrc","Url","PostModel","HeadDoc","BodyDoc",this.GenerHelp(e,"SelfWebApiGet")),this.DBSrcWebApiPost("SelfWebApiPost","自定义WebApiPost","DBSrc","Url","PostModel","HeadDoc","BodyDoc",this.GenerHelp(e,"SelfWebApiPost")),e=="SFProc"&&(this.SelectItemsByGroupList("SFProc","选择过程",this.GenerHelp(e,"SFProc"),!1,S.srcDBSrc,S.srcSFProc,"Doc","BodyDoc"),this.SelectItemsByList("BuessUnit","业务单元-BuessUnit",this.HelpBuessUnit,!1,yield this.GenerBuessUnit(),"Doc","BodyDoc"),this.SelectItemsByList("EventBase","事件类-EventBase",this.HelpEventBase,!1,yield this.GenerEventBase(),"Doc","BodyDoc")),e=="Search"&&(this.SingleTextArea("StaticData","静态数据","Doc","请输入静态文本",this.GenerHelp(e,"StaticData")),this.SelectItemsByGroupList("SearchDBSrc","选择查询",this.GenerHelp(e,"SearchDBSrc"),!1,S.srcDBSrc,S.srcDBSFSearch,"Doc","BodyDoc")),e=="SFTable"&&(this.SingleTextArea("StaticData","静态数据","Doc","请输入静态文本",this.GenerHelp(e,"StaticData")),this.SelectItemsByGroupList("SFTableDBSrc","选择字典",this.GenerHelp(e,"SFTableDBSrc"),!1,S.srcDBSrc,S.srcBindSFTable,"Doc","BodyDoc")),this.AddHelp("Help","帮助","https://docs.qq.com/doc/DRGtCaGVjU2VsWnJu",200)})}GenerHelp(r,e){return e=="None"?this.HelpNone:e=="SelfSQL"&&r=="SFTable"?this.SelfSQL_SFTable:e=="SelfSQL"&&(r=="Search"||r=="SFSearch")?this.SelfSQL_SFSearch:e=="SelfSQL"&&r=="SFProc"?this.SelfSQL_SFProc:(e=="SelfWebApiGet"||e=="SelfWebApiPost")&&r=="SFTable"?this.SelfWebApiGet_SFTable:(e=="SelfWebApiGet"||e=="SelfWebApiPost")&&(r=="Search"||r=="SFSearch")?this.SelfWebApiGet_SFSearch:(e=="SelfWebApiGet"||e=="SelfWebApiPost")&&r=="SFProc"?this.SelfWebApiGet_SFProc:e=="SearchDBSrc"?this.HelpSearchDBSrc:e=="SFTableDBSrc"?this.HelpSFTableDBSrc:e=="SFProc"?this.HelpSFProc:(r=="Search"||r=="SFTable")&&e=="StaticData"?this.StaticData:this.SelfSQL_SFSearch}BtnClick(r,e,a){if(a=="新建数据源"){const N=U.UrlTreeEns("TreeEns_DBSrc","");return new B(F.OpenUrlByModal,N,"新建数据源")}}AfterSave(r,e){if(r==e)return null}GenerBuessUnit(){return n(this,null,function*(){const e=yield new D("BP.WF.HttpHandler.WF_Admin_AttrNode").DoMethodReturnJson("ActionDtl_Init");return JSON.stringify(e)})}GenerEventBase(){return n(this,null,function*(){const e=yield new D("BP.WF.HttpHandler.WF_Admin_AttrNode").DoMethodReturnJson("ActionEventBase_Init");return JSON.stringify(e)})}}export{I as GPE_GenerDBSrcSearch};
