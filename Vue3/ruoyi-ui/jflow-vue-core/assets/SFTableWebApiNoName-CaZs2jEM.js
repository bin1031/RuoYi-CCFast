var m=Object.defineProperty;var b=(o,r,e)=>r in o?m(o,r,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[r]=e;var S=(o,r,e)=>b(o,typeof r!="symbol"?r+"":r,e);var d=(o,r,e)=>new Promise((t,s)=>{var f=n=>{try{l(e.next(n))}catch(u){s(u)}},N=n=>{try{l(e.throw(n))}catch(u){s(u)}},l=n=>n.done?t(n.value):Promise.resolve(n.value).then(f,N);l((e=e.apply(o,r)).next())});import{E as g,f as c,bp as D,B as p,g as h,U as I,h as P,i as T}from"./entry/index-D8zHszEx-1736818097689.js";import{SFTableAttr as a}from"./SFTable-uzpddQsF.js";import{SFDBSrc as A}from"./SFDBSrc-hpGMq8Zb.js";import{GloDBsrcHelper as i}from"./GloDBSrcHelper-BTToeB0W.js";import"./vue-Gs2A-FTJ.js";import"./antd-CYjn0DaE.js";class B extends g{constructor(e){super("TS.FrmUI.SFTableWebApiNoName");S(this,"descPost",`
  #### 帮助
   -  格式:  /xxx.do?userID=@WebUser.No&tike=@Token&workID=@WorkID&ndID=@NodeID&je=@JinE
   -  参数分为系统参与与自定义参数.
   -  系统参数: 登陆人员的信息,比如:@WebUser.No 登陆人员账号,@WebUser.Name 名称,@WebUser.DeptNo 部门编号,@WebUser.OrgNo 组织编号, @Token token.
   -  自定义参数: &je=@JE   金额是自定义参数. 

   #### 什么是调用主体？
  - 使用字典的对象就是调用主体, 调用主体大概是: 接受人规则、绑定下拉框字典、级联字典.
  - 调用主体在调用的环境里有一些数据，这些数据对当前字典来说都可以是参数.
  `);S(this,"descApi",`
  #### 帮助
   -  格式:  /xxx.do?userID=@WebUser.No&tike=@Token&workID=@WorkID&ndID=@NodeID&je=@JinE
   -  参数分为系统参与与自定义参数.
   -  系统参数: 登陆人员的信息,比如:@WebUser.No 登陆人员账号,@WebUser.Name 名称,@WebUser.DeptNo 部门编号,@WebUser.OrgNo 组织编号, @Token token.
   -  自定义参数: &je=@JE   金额是自定义参数. 

   #### 什么是调用主体？
  - 使用字典的对象就是调用主体, 调用主体大概是: 接受人规则、绑定下拉框字典、级联字典.
  - 调用主体在调用的环境里有一些数据，这些数据对当前字典来说都可以是参数.
  `);e&&this.setPKVal(e)}get HisUAC(){const e=new I;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new P("Sys_SFTable","WebAPI字典表");e.AddTBStringPK(a.No,null,"编号",!0,!0,1,200,200),e.AddTBString(a.Name,null,"名称",!0,!1,0,200,200),e.AddDDLSysEnum(a.CodeStruct,0,"字典表类型",!0,!1,a.CodeStruct,"@0=编号名称类型@1=树结构类型"),e.AddDDLEntities(a.FK_SFDBSrc,"local","数据源",new A,!1),e.AddDDLStringEnum("RequestMethod","Get","请求方式","@Get=Get@POST=POST",!0),e.AddTBString("SelectStatement",null,"接口名称",!0,!1,0,200,600,!0,i.Help_APISelectStatement),e.AddTBStringDoc("PostDoc",null,"Body内容",!0,!1,!0,i.Help_PostDoc),e.AddTBStringDoc("HeaderDoc",null,"Header内容",!0,!1,!0,i.Help_HeaderDoc),e.AddTBStringDoc("ParamAlia",null,"参数别名",!0,!1,!0,i.Help_ParamAlia),e.AddTBString("JsonNode","","WebApi节点名称",!0,!1,0,1e3,600,!1,i.Help_JsonNode),e.AddGroupAttr("返回数据&列对应"),e.AddTBString("FieldNo","","编号属性No",!0,!1,0,200,600,!0),e.AddTBString("FieldName","","名称属性Name",!0,!1,0,200,600,!0),e.AddGroupAttr("测试设置"),e.AddTBString("Test1",null,"接口地址",!0,!1,0,1e3,600,!0,this.descApi),e.AddTBStringDoc("Test2",null,"POST内容",!0,!1,!0),e.ParaFields=",Test1,Test2,",e.AddTBAtParas(4e3),e.AddGroupMethod("接口测试");const t=new T;t.Title="原始数据",t.RefMethodType=c.Func,t.Warning="",t.ClassMethod="DoUrl",e.AddRefMethod(t);const s=new T;return s.Title="结构化数据",s.RefMethodType=c.Func,s.Warning="",s.ClassMethod="DoCodeStruct",e.AddRefMethod(s),this._enMap=e,this._enMap}beforeUpdate(){return D.IsJson(this.PostDoc,"PostDoc")==!1||D.IsJson(this.HeaderDoc,"HeaderDoc")==!1?Promise.resolve(!1):Promise.resolve(!0)}DoUrl(){return d(this,null,function*(){const e=new p("BP.Sys.SFTable",this.No);yield e.Init(),yield e.Retrieve();const t=yield e.DoMethodReturnString("TS_YuanShi_Data_WebApi_Test");return`tabOpen@原始数据:
`+JSON.stringify(t,null,2)})}DoCodeStruct(){return d(this,null,function*(){const e=new p("BP.Sys.SFTable",this.No);yield e.Init(),yield e.Retrieve();const t=yield e.DoMethodReturnString("TS_YuanShi_Data_WebApi_CodeStruct_Test");return`tabOpen@结构数据:
`+JSON.stringify(t,null,2)})}beforeUpdateInsertAction(){return d(this,null,function*(){const e=new A(this.FK_SFDBSrc);return yield e.Retrieve(),this.ConnString=e.ConnString,Promise.resolve(!0)})}}class E extends h{get GetNewEntity(){return new B}constructor(){super()}}export{B as SFTableWebApiNoName,E as SFTableWebApiNoNames};
