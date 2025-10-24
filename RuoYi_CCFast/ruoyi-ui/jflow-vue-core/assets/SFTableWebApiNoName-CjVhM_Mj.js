var N=Object.defineProperty;var b=(n,s,e)=>s in n?N(n,s,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[s]=e;var D=(n,s,e)=>b(n,typeof s!="symbol"?s+"":s,e);var d=(n,s,e)=>new Promise((t,r)=>{var a=i=>{try{S(e.next(i))}catch(c){r(c)}},u=i=>{try{S(e.throw(i))}catch(c){r(c)}},S=i=>i.done?t(i.value):Promise.resolve(i.value).then(a,u);S((e=e.apply(n,s)).next())});import{E as m,U as P,h as I,cM as l,X as g,cL as o,i as T,j as A,bA as h,B as p,m as B}from"./entry/index-CAik1gEW-1761303463927.js";import{SFApiParas as w}from"./SFApiPara-DZP4Cd8z.js";import"./vue-DTi-L95t.js";import"./antd-COCqnrzr.js";class f extends m{constructor(e){super("TS.FrmUI.SFTableWebApiNoName");D(this,"descPost",`
  #### 帮助
   -  格式:  /xxx.do?userID=@WebUser.No&tike=@Token&workID=@WorkID&ndID=@NodeID&je=@JinE
   -  参数分为系统参数与自定义参数.
   -  系统参数: 登录人员的信息,比如:@WebUser.No 登录人员账号,@WebUser.Name 名称,@WebUser.DeptNo 部门编号,@WebUser.OrgNo 组织编号, @Token token.
   -  自定义参数: je=@JinE   金额是自定义参数. 

   #### 什么是调用主体？
  - 使用字典的对象就是调用主体, 调用主体大概是: 接受人规则、绑定下拉框字典、级联字典.
  - 调用主体在调用的环境里有一些数据，这些数据对当前字典来说都可以是参数.
  `);D(this,"descApi",`
  #### 帮助
   -  格式:  /xxx.do?userID=@WebUser.No&tike=@Token&workID=@WorkID&ndID=@NodeID&je=@JinE
   -  参数分为系统参数与自定义参数.
   -  系统参数: 登录人员的信息,比如:@WebUser.No 登录人员账号,@WebUser.Name 名称,@WebUser.DeptNo 部门编号,@WebUser.OrgNo 组织编号, @Token token.
   -  自定义参数: je=@JinE   金额是自定义参数. 

   #### 什么是调用主体？
  - 使用字典的对象就是调用主体, 调用主体大概是: 接受人规则、绑定下拉框字典、级联字典.
  - 调用主体在调用的环境里有一些数据，这些数据对当前字典来说都可以是参数.
  `);e&&this.setPKVal(e)}get HisUAC(){const e=new P;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new I("Sys_SFTable","WebAPI字典表");e.AddTBStringPK(l.No,null,"编号",!0,!0,1,200,200),e.AddTBString(l.Name,null,"名称",!0,!1,0,200,200),e.AddDDLSysEnum(l.CodeStruct,0,"字典表类型",!0,!1,l.CodeStruct,"@0=编号名称类型@1=树结构类型"),e.AddDDLEntities(l.FK_SFDBSrc,"local","数据源",new g,!1),e.AddDDLStringEnum("RequestMethod","Get","请求方式","@Get=Get@POST=POST",!0),e.AddDDLSysEnum("IsPara",0,"参数个数",!0,!1,"IsPara","@0=无参数@1=有参数"),e.AddTBString("SelectStatement",null,"接口名称",!0,!1,0,200,600,!0,o.Help_APISelectStatement),e.AddTBStringDoc("PostDoc",null,"Body内容",!0,!1,!0,o.Help_PostDoc),e.AddTBStringDoc("HeaderDoc",null,"Header内容",!0,!1,!0,o.Help_HeaderDoc),e.AddTBString("ParamAlia",null,"参数别名",!0,!1,0,200,200,!0,o.Help_ParamAlia),e.AddTBString("JsonNode","","WebApi节点名称",!0,!1,0,1e3,600,!1,o.Help_JsonNode),e.AddGroupAttr("返回数据&列对应"),e.AddTBString("FieldNo","","编号属性No",!0,!1,0,200,600,!0,o.FieldNo),e.AddTBString("FieldName","","名称属性Name",!0,!1,0,200,600,!0,o.FieldNo),e.AddGroupAttr("测试设置"),e.AddTBString("TestParas",null,"测试参数",!0,!1,0,1e3,600,!0,o.Help_TestParas),e.AddGroupAttr("同步到本机"),e.AddBoolean("IsDTS",!1,"是否同步到本机?",!0,!0),e.AddTBString("DTS2Table",null,"本机数据表",!0,!1,0,100,100),e.SetHelperAlert("DTS2Table","要同步到本机的数据表，如果没有该数据表，就回自动创建数据表，并同步数据。"),e.AddDDLSysEnum("DTSWay",0,"同步方式",!0,!0,"DTSWay","@0=清空方式@1=覆盖模式"),e.AddTBAtParas(4e3),e.AddGroupMethod("测试");const t=new T;t.Title="原始数据",t.RefMethodType=A.Func,t.Warning="",t.ClassMethod="DoUrl",e.AddRefMethod(t);const r=new T;r.Title="结构化数据",r.RefMethodType=A.Func,r.Warning="",r.ClassMethod="DoCodeStruct",e.AddRefMethod(r);const a=new T;return a.Title="同步数据到本机",a.RefMethodType=A.Func,a.Warning="",a.ClassMethod="DoDTS2Table",e.AddRefMethod(a),this._enMap=e,this._enMap}beforeUpdate(){return h.IsJsonOrBlank(this.PostDoc,"PostDoc")==!1||h.IsJsonOrBlank(this.HeaderDoc,"HeaderDoc")==!1?Promise.resolve(!1):Promise.resolve(!0)}DoDTS2Table(){return d(this,null,function*(){const e=new p("BP.Sys.SFTable",this.No);return yield e.Retrieve(),yield e.DoMethodReturnString("DoDTS2Table")})}DoUrl(){return d(this,null,function*(){if(this.IsPara==1&&!this.TestParas)return"tabOpen@请设置测试参数,执行保存然后执行测试.";const e=new p("BP.Sys.SFTable",this.No);yield e.Init(),yield e.Retrieve();const t=yield e.DoMethodReturnString("TS_YuanShi_Data_WebApi");return`tabOpen@
原始数据:
`+JSON.stringify(t,null,2)})}DoCodeStruct(){return d(this,null,function*(){if(this.IsPara==1&&!this.TestParas)return"tabOpen@请设置测试参数.";const e=new p("BP.Sys.SFTable",this.No);yield e.Init(),yield e.Retrieve();const t=yield e.DoMethodReturnString("TS_Stuct_Data_WebApi");return`tabOpen@
结构数据:
`+JSON.stringify(t,null,2)})}static CheckIsParas(e,t){return d(this,null,function*(){const r=new w;yield r.Init(),yield r.Retrieve("DBSrcNo",t);for(let a=0;a<r.length;a++){const u=r[a];e=e.replaceAll("@"+u.AttrKey,"xxx")}return e&&e.includes("@")?1:0})}beforeUpdateInsertAction(){return d(this,null,function*(){const e=this.SelectStatement+this.PostDoc+this.HeaderDoc;return this.IsPara=yield f.CheckIsParas(e,this.FK_SFDBSrc),Promise.resolve(!0)})}}class k extends B{get GetNewEntity(){return new f}constructor(){super()}}export{f as SFTableWebApiNoName,k as SFTableWebApiNoNames};
