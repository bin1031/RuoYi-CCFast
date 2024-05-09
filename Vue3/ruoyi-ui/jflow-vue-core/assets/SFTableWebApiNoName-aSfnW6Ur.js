var N=Object.defineProperty;var A=(o,n,e)=>n in o?N(o,n,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[n]=e;var c=(o,n,e)=>(A(o,typeof n!="symbol"?n+"":n,e),e);var i=(o,n,e)=>new Promise((t,r)=>{var a=s=>{try{l(e.next(s))}catch(S){r(S)}},D=s=>{try{l(e.throw(s))}catch(S){r(S)}},l=s=>s.done?t(s.value):Promise.resolve(s.value).then(a,D);l((e=e.apply(o,n)).next())});import{UAC as h}from"./UAC-BLq0l7mQ.js";import{k as d,S as p,c as T,M as b,R as m}from"./Map-DaJJGl-W.js";import{EntityNoName as f,EntitiesNoName as g}from"./EntityNoName-0NWMTgM7.js";import u from"./BSEntity-BjZ0MsOq.js";import"./entry/index-BSHCvnYS-1715227668914.js";import"./vue-BELWaG5H.js";import"./antd-CNeq-Lum.js";import"./Attrs-B3EJItRE.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-5-n6SgZE.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-BCt6vpgE.js";import"./EnMapExt-DiN_7kQJ.js";import"./EntityMyPK-CjrjYcEL.js";import"./Entities-CcpKESzn.js";import"./Events-D9tOL1Ad.js";class w extends f{constructor(e){super("TS.FrmUI.SFTableWebApiNoName");c(this,"descPost",`
  #### 帮助
   -  格式:  /xxx.do?userID=@WebUser.No&tike=@Token&workID=@WorkID&ndID=@NodeID&je=@JinE
   -  参数分为系统参与与自定义参数.
   -  系统参数: 登陆人员的信息,比如:@WebUser.No 登陆人员账号,@WebUser.Name 名称,@WebUser.DeptNo 部门编号,@WebUser.OrgNo 组织编号, @Token token.
   -  自定义参数: &je=@JE   金额是自定义参数. 

   #### 什么是调用主体？
  - 使用字典的对象就是调用主体, 调用主体大概是: 接受人规则、绑定下拉框字典、级联字典.
  - 调用主体在调用的环境里有一些数据，这些数据对当前字典来说都可以是参数.
  `);c(this,"descApi",`
  #### 帮助
   -  格式:  /xxx.do?userID=@WebUser.No&tike=@Token&workID=@WorkID&ndID=@NodeID&je=@JinE
   -  参数分为系统参与与自定义参数.
   -  系统参数: 登陆人员的信息,比如:@WebUser.No 登陆人员账号,@WebUser.Name 名称,@WebUser.DeptNo 部门编号,@WebUser.OrgNo 组织编号, @Token token.
   -  自定义参数: &je=@JE   金额是自定义参数. 

   #### 什么是调用主体？
  - 使用字典的对象就是调用主体, 调用主体大概是: 接受人规则、绑定下拉框字典、级联字典.
  - 调用主体在调用的环境里有一些数据，这些数据对当前字典来说都可以是参数.
  `);e&&this.setPKVal(e)}get HisUAC(){const e=new h;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new b("Sys_SFTable","WebAPI字典表");e.AddTBStringPK(d.No,null,"编号",!0,!0,1,200,200),e.AddTBString(d.Name,null,"名称",!0,!1,0,200,200),e.AddDDLSysEnum(d.CodeStruct,0,"字典表类型",!0,!1,d.CodeStruct,"@0=编号名称类型@1=树结构类型"),e.AddDDLEntities(d.FK_SFDBSrc,"local","数据源",new p,!1),e.AddDDLStringEnum("RequestMethod","Get","请求方式","@Get=Get@POST=POST",!0),e.AddTBString(d.SelectStatement,null,"接口地址",!0,!1,0,1e3,600,!0,this.descApi),e.AddTBStringDoc("PostDoc",null,"POST内容",!0,!1,!0,this.descPost),e.AddTBStringDoc("Remark",null,"参数别名",!0,!1,!0),e.AddGroupAttr("返回数据&列对应"),e.AddTBString("JsonNode","","Json节点名称",!0,!1,0,1e3,600,!1,"返回数据的跟节点,比如:contents"),e.AddTBString("FieldNo","","编号属性No",!0,!1,0,200,600,!0),e.AddTBString("FieldName","","名称属性Name",!0,!1,0,200,600,!0),e.AddGroupAttr("测试设置"),e.AddTBString("Test1",null,"接口地址",!0,!1,0,1e3,600,!0,this.descApi),e.AddTBStringDoc("Test2",null,"POST内容",!0,!1,!0),e.ParaFields=",Test1,Test2,",e.AddTBAtParas(4e3),e.AddGroupMethod("接口测试");const r=new m;r.Title="原始数据",r.RefMethodType=T.Func,r.Warning="",r.ClassMethod="DoUrl",e.AddRefMethod(r);const a=new m;return a.Title="结构化数据",a.RefMethodType=T.Func,a.Warning="",a.ClassMethod="DoCodeStruct",e.AddRefMethod(a),this._enMap=e,this._enMap}DoUrl(){return i(this,null,function*(){const e=new u("BP.Sys.SFTable",this.No);yield e.Init(),yield e.Retrieve();const t=yield e.DoMethodReturnString("TS_YuanShi_Data_WebApi_Test");return`tabOpen@原始数据:
`+JSON.stringify(t,null,2)})}DoCodeStruct(){return i(this,null,function*(){if(this.FieldNo&&this.FileName){const e=new u("BP.Sys.SFTable",this.No);yield e.Init(),yield e.Retrieve();const t=yield e.DoMethodReturnString("TS_YuanShi_Data_WebApi_CodeStruct_Test");return`tabOpen@结构数据:
`+JSON.stringify(t,null,2)}return this.DoUrl()})}DoParaUrl(e){return i(this,null,function*(){if(this.IsPara==0)return"tabOpen@该字典是无参字典，请使用无参方法测试.";const t=new u("BP.Sys.SFTable",this.No);yield t.Init(),yield t.Retrieve();const r=yield t.DoMethodReturnString("TS_YuanShi_Data_WebApi_Para",e);return"tabOpen@原始数据:"+JSON.stringify(r,null,2)})}DoParaCodeStract(e){return i(this,null,function*(){if(this.IsPara==0)return"tabOpen@该字典是无参字典，请使用无参方法测试.";const t=new u("BP.Sys.SFTable",this.No);yield t.Init(),yield t.Retrieve();const r=yield t.DoMethodReturnString("GenerJsonByPara",e);return`tabOpen@结构数据:
`+JSON.stringify(r,null,2)})}beforeUpdateInsertAction(){return i(this,null,function*(){const e=new p(this.FK_SFDBSrc);return yield e.Retrieve(),this.ConnString=e.ConnString,Promise.resolve(!0)})}}class K extends g{get GetNewEntity(){return new w}constructor(){super()}}export{w as SFTableWebApiNoName,K as SFTableWebApiNoNames};
