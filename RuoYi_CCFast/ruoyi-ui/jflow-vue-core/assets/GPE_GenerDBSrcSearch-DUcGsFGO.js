var p=Object.defineProperty;var b=(i,s,t)=>s in i?p(i,s,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[s]=t;var r=(i,s,t)=>b(i,typeof s!="symbol"?s+"":s,t);var l=(i,s,t)=>new Promise((e,o)=>{var a=n=>{try{c(t.next(n))}catch(D){o(D)}},W=n=>{try{c(t.throw(n))}catch(D){o(D)}},c=n=>n.done?e(n.value):Promise.resolve(n.value).then(a,W);c((t=t.apply(i,s)).next())});import{GenerDBSrc as h}from"./GenerDBSrc-B8o4AOLM.js";import{PageBaseGroupEdit as U}from"./PageBaseGroupEdit-DtM3K1mU.js";import{H as N,y as S,t as B,G as f,k as x}from"./entry/index-BxABNOAN-1767487484436.js";import"./Help-D0bDMZWg.js";import"./vue-3QyFLXOr.js";import"./antd-D6ttgieH.js";class I extends U{constructor(){super("GPE_GenerDBSrcSearch");r(this,"HelpNone",`
  #### 帮助
  - 不设置，不启用。
  - 请参考其他的选项。
  `);r(this,"SelfWebApiGet_SFTable",`
  #### 字典
  - 首先需要在数据源中创建主机.
  - 返回格式编号、名称列的数据源, 返回的JSON格式，需要通过数据源能够解析.
  #### Url表达式
  - 格式：/XX/XX/xxx/xxxx/xxx@Paras
  - 支持ccbpm表达式, url的部分要从 /XX/XX/xxx
  #### 参数
  - 支持 @WebUser.* 表达式, @WebUer.No, @WebUser.Name, @WebUser.DeptNo, @WebUser.DeptName,@WebUser.OrgNo @WebUser.Token
  - 标识：登录人员的账号、名称、部门编号、部门名称、组织编号、组织名称、Token.
  - 支持流程环境变量:当前流程@FlowNo、@NodeID、@WorkID 标识: 流程编号、节点ID、工作ID.
  - 支持表单环境变量:@OID,@No,标识表单主键,  @+字段名, 比如：@JE  @Age  @XingBie  在执行的时候，系统就会替换下来这个变量.
  `);r(this,"SelfWebApiGet_SFSearch",`
  #### 查询
  - 首先需要在数据源中创建主机.
  - 查询: 返回的是结果集合,返回的列名要与字段名匹配.
  - 表达式里支持变量参数. 
  #### Url表达式
  - 格式：/XX/XX/xxx/xxxx/xxx@Paras
  - 支持ccbpm表达式, url的部分要从 /XX/XX/xxx
  #### 参数
  - 支持 @WebUser.* 表达式, @WebUer.No, @WebUser.Name, @WebUser.DeptNo, @WebUser.DeptName,@WebUser.OrgNo @WebUser.Token
  - 标识：登录人员的账号、名称、部门编号、部门名称、组织编号、组织名称、Token.
  - 支持流程环境变量:当前流程@FlowNo、@NodeID、@WorkID 标识: 流程编号、节点ID、工作ID.
  - 支持表单环境变量:@OID,@No,标识表单主键,  @+字段名, 比如：@JE  @Age  @XingBie  在执行的时候，系统就会替换下来这个变量.
  `);r(this,"SelfWebApiGet_SFProc",`
  #### 过程
  - 首先需要在数据源中创建主机.
  - 过程: 执行的过程.
  #### Url表达式
  - 格式：/XX/XX/xxx/xxxx/xxx@Paras
  - 支持ccbpm表达式, url的部分要从 /XX/XX/xxx
  #### 参数
  - 支持 @WebUser.* 表达式, @WebUer.No, @WebUser.Name, @WebUser.DeptNo, @WebUser.DeptName,@WebUser.OrgNo @WebUser.Token
  - 标识：登录人员的账号、名称、部门编号、部门名称、组织编号、组织名称、Token.
  - 支持流程环境变量:当前流程@FlowNo、@NodeID、@WorkID 标识: 流程编号、节点ID、工作ID.
  - 支持表单环境变量:@OID,@No,标识表单主键,  @+字段名, 比如：@JE  @Age  @XingBie  在执行的时候，系统就会替换下来这个变量.
  `);r(this,"SelfSQL_SFTable",`
  #### 字典
  - 返回格式编号、名称列的数据源。
  #### 格式
  - SELECT No, Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
  - 注意返回的格式区分大小写,如果需要返回的是树结构实体，需要三列: No,Name,ParentNo, 比如: SELECT No,Name,ParentNo FROM Port_Dept
  - 支持内置表达式，支持外部参数变量。
  #### 参数
  - 支持 @WebUser.* 表达式, @WebUer.No, @WebUser.Name, @WebUser.DeptNo, @WebUser.DeptName,@WebUser.OrgNo @WebUser.Token
  - 标识：登录人员的账号、名称、部门编号、部门名称、组织编号、组织名称、Token.
  - 支持流程环境变量:当前流程@FlowNo、@NodeID、@WorkID 标识: 流程编号、节点ID、工作ID.
  - 支持表单环境变量:@OID,@No,标识表单主键,  @+字段名, 比如：@JE  @Age  @XingBie  在执行的时候，系统就会替换下来这个变量.
  `);r(this,"SelfSQL_SFSearch",`
  #### 查询
  - 查询: 返回的是结果集合,返回的列名要与字段名匹配.注意：返回的数据至少包含两列No,Name.
  - 表达式里支持变量参数. 
  - 格式: SELECT BianHao as No,XingMing as Name, Tel as DianHua FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
  #### 参数
  - 支持 @WebUser.* 表达式, @WebUer.No, @WebUser.Name, @WebUser.DeptNo, @WebUser.DeptName,@WebUser.OrgNo @WebUser.Token
  - 标识：登录人员的账号、名称、部门编号、部门名称、组织编号、组织名称、Token.
  - 支持流程环境变量:当前流程@FlowNo、@NodeID、@WorkID 标识: 流程编号、节点ID、工作ID.
  - 支持表单环境变量:@OID,@No,标识表单主键,  @+字段名, 比如：@JE  @Age  @XingBie  在执行的时候，系统就会替换下来这个变量.
  - 当查询时，如果关键词的替换标识为@Key
  `);r(this,"SelfSQL_SFProc",`
  #### 过程
  - 过程: 执行的存储过程.
  - 格式1: Exec MyPrc @OID  ,格式2: Exec MyPrc @WorkID,   格式3: Exec MyPrc @OID,@WebUser.No
  #### 参数
  - 支持 @WebUser.* 表达式, @WebUer.No, @WebUser.Name, @WebUser.DeptNo, @WebUser.DeptName,@WebUser.OrgNo @WebUser.Token
  - 标识：登录人员的账号、名称、部门编号、部门名称、组织编号、组织名称、Token.
  - 支持流程环境变量:当前流程@FlowNo、@NodeID、@WorkID 标识: 流程编号、节点ID、工作ID.
  - 支持表单环境变量:@OID,@No,标识表单主键,  @+字段名, 比如：@JE  @Age  @XingBie  在执行的时候，系统就会替换下来这个变量.
  `);r(this,"SelfWebApi",`
  #### 帮助
  - 静态文本.
  #### 格式
  
  `);r(this,"StaticData",`
  #### 帮助
  - 静态文本.请输入JSON格式的数据.
  #### 格式
  - {No:'xx',Name:'xxx'}
  `);r(this,"Desc0",`
  #### 帮助
  - 禁用数据内容功能。
  - 对应实体列表页面将隐藏关键字搜索框。
 `);r(this,"Desc1",`
  #### 帮助
  - 数据内容功能支持用户输入一个关键词，对实体中所有显示列执行模糊匹配（LIKE查询）。**该功能自动排除外键字段、枚举类型字段及数值型字段**，仅适用于文本类内容的检索。
  - 搜索框默认提示文本为：“请输入关键字…”。
  #### 效果图
  -  ![输入图片说明](./resource/CCBill/SearchCond/SearchKey.png "屏幕截图.png")  
 `);this.PageTitle="数据源"}Init(){return l(this,null,function*(){this.entity=new h,this.KeyOfEn="DoWay",this.AddGroup("A","配置数据源");let t=this.GetRequestVal("MarkID");(t==null||t=="")&&(t="Main");let e=this.GetRequestVal("DBModel");(e==null||e=="")&&(e="Search");const o=new N("BP.CCFast.Handler_CCFast");o.AddPara("PKVal",this.GetRequestVal("PKVal")),o.AddPara("MarkID",t),o.AddPara("DBModel",e);const a=yield o.DoMethodReturnString("GenerDBSrc_InitData");this.entity.setPKVal(a==null?void 0:a.MyPK),this.Btns=[{pageNo:"StaticData",list:["检查JSON格式"]},{pageNo:"SearchDBSrc",list:["查询属性"]},{pageNo:"SelfSQL",list:["新建数据源"]},{pageNo:"SelfWebApiGet",list:["新建数据源"]},{pageNo:"SelfWebApiPost",list:["新建数据源"]}],this.Blank("None","不启用",this.GenerHelp(e,"None")),this.DBSrcSQL("SelfSQL","自定义SQL","DBSrc","Doc",this.GenerHelp(e,"SelfSQL")),this.DBSrcWebApiGet("SelfWebApiGet","自定义WebApiGet","DBSrc","Url","PostModel","HeadDoc","BodyDoc",this.GenerHelp(e,"SelfSQL")),this.DBSrcWebApiPost("SelfWebApiPost","自定义WebApiPost","DBSrc","Url","PostModel","HeadDoc","BodyDoc",this.GenerHelp(e,"SelfSQL")),e=="SFProc"&&(this.SelectItemsByGroupList("SFProc","选择过程",this.HelpUn,!1,S.srcDBSrc,S.srcSFProc,"Doc","BodyDoc",this.GenerHelp(e,"SFProc")),this.SelectItemsByList("BuessUnit","业务单元-BuessUnit",this.HelpUn,!1,yield this.GenerBuessUnit(),"Doc","BodyDoc"),this.SelectItemsByList("EventBase","事件类-EventBase",this.HelpUn,!1,yield this.GenerEventBase(),"Doc","BodyDoc")),e=="Search"&&(this.SingleTextArea("StaticData","静态数据","Doc","请输入静态文本",this.GenerHelp(e,"StaticData")),this.SelectItemsByGroupList("SearchDBSrc","选择查询",this.HelpUn,!1,S.srcDBSrc,S.srcDBSFSearch,"Doc","BodyDoc",this.GenerHelp(e,"SearchDBSrc"))),e=="SFTable"&&(this.SingleTextArea("StaticData","静态数据","Doc","请输入静态文本",this.GenerHelp(e,"StaticData")),this.SelectItemsByGroupList("SFTableDBSrc","选择字典",this.HelpUn,!1,S.srcDBSrc,S.srcBindSFTable,"Doc","BodyDoc",this.GenerHelp(e,"SFTableDBSrc"))),this.AddHelp("Help","帮助","https://docs.qq.com/doc/DRGtCaGVjU2VsWnJu",200)})}GenerHelp(t,e){return e=="None"?this.HelpNone:e=="SelfSQL"&&t=="SFTable"?this.SelfSQL_SFTable:e=="SelfSQL"&&t=="Search"?this.SelfSQL_SFSearch:e=="SelfSQL"&&t=="SFProc"?this.SelfSQL_SFProc:(e=="SelfWebApiGet"||e=="SelfWebApiPost")&&t=="SFTable"?this.SelfWebApiGet_SFTable:(e=="SelfWebApiGet"||e=="SelfWebApiPost")&&t=="Search"?this.SelfWebApiGet_SFSearch:(e=="SelfWebApiGet"||e=="SelfWebApiPost")&&t=="SFProc"?this.SelfWebApiGet_SFProc:this.SelfSQL_SFSearch}BtnClick(t,e,o){if(o=="新建数据源"){const a=B.UrlGPN("TreeEns_DBSrc","");return new f(x.OpenUrlByModal,a,"组长确认规则")}}AfterSave(t,e){if(t==e)return null}GenerBuessUnit(){return l(this,null,function*(){const e=yield new N("BP.WF.HttpHandler.WF_Admin_AttrNode").DoMethodReturnJson("ActionDtl_Init");return JSON.stringify(e)})}GenerEventBase(){return l(this,null,function*(){const e=yield new N("BP.WF.HttpHandler.WF_Admin_AttrNode").DoMethodReturnJson("ActionEventBase_Init");return JSON.stringify(e)})}}export{I as GPE_GenerDBSrcSearch};
