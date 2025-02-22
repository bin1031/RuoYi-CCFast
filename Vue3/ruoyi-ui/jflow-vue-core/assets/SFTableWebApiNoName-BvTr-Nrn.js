var T=Object.defineProperty;var m=(i,n,e)=>n in i?T(i,n,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[n]=e;var h=(i,n,e)=>m(i,typeof n!="symbol"?n+"":n,e);var l=(i,n,e)=>new Promise((t,r)=>{var a=d=>{try{D(e.next(d))}catch(f){r(f)}},s=d=>{try{D(e.throw(d))}catch(f){r(f)}},D=d=>d.done?t(d.value):Promise.resolve(d.value).then(a,s);D((e=e.apply(i,n)).next())});import{E as N,f as c,bo as P,B as S,g as b,U as I,h as g,i as p}from"./entry/index-CPYS8kCF-1740047470353.js";import{SFTableAttr as u}from"./SFTable-D6lfkwkL.js";import{SFDBSrc as w}from"./SFDBSrc-D02VIm5o.js";import{GloDBsrcHelper as o}from"./GloDBSrcHelper-DVlEo8rl.js";import{SFApiParas as y}from"./SFApiPara-DSHR-ez3.js";import"./vue-Gs2A-FTJ.js";import"./antd-BjVZPC8d.js";class A extends N{constructor(e){super("TS.FrmUI.SFTableWebApiNoName");h(this,"descPost",`
  #### 帮助
   -  格式:  /xxx.do?userID=@WebUser.No&tike=@Token&workID=@WorkID&ndID=@NodeID&je=@JinE
   -  参数分为系统参与与自定义参数.
   -  系统参数: 登陆人员的信息,比如:@WebUser.No 登陆人员账号,@WebUser.Name 名称,@WebUser.DeptNo 部门编号,@WebUser.OrgNo 组织编号, @Token token.
   -  自定义参数: &je=@JE   金额是自定义参数. 

   #### 什么是调用主体？
  - 使用字典的对象就是调用主体, 调用主体大概是: 接受人规则、绑定下拉框字典、级联字典.
  - 调用主体在调用的环境里有一些数据，这些数据对当前字典来说都可以是参数.
  `);h(this,"descApi",`
  #### 帮助
   -  格式:  /xxx.do?userID=@WebUser.No&tike=@Token&workID=@WorkID&ndID=@NodeID&je=@JinE
   -  参数分为系统参与与自定义参数.
   -  系统参数: 登陆人员的信息,比如:@WebUser.No 登陆人员账号,@WebUser.Name 名称,@WebUser.DeptNo 部门编号,@WebUser.OrgNo 组织编号, @Token token.
   -  自定义参数: &je=@JE   金额是自定义参数. 

   #### 什么是调用主体？
  - 使用字典的对象就是调用主体, 调用主体大概是: 接受人规则、绑定下拉框字典、级联字典.
  - 调用主体在调用的环境里有一些数据，这些数据对当前字典来说都可以是参数.
  `);e&&this.setPKVal(e)}get HisUAC(){const e=new I;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new g("Sys_SFTable","WebAPI字典表");e.AddTBStringPK(u.No,null,"编号",!0,!0,1,200,200),e.AddTBString(u.Name,null,"名称",!0,!1,0,200,200),e.AddDDLSysEnum(u.CodeStruct,0,"字典表类型",!0,!1,u.CodeStruct,"@0=编号名称类型@1=树结构类型"),e.AddDDLEntities(u.FK_SFDBSrc,"local","数据源",new w,!1),e.AddDDLStringEnum("RequestMethod","Get","请求方式","@Get=Get@POST=POST",!0),e.AddDDLSysEnum("IsPara",0,"参数个数",!0,!1,"IsPara","@0=无参数@1=有参数"),e.AddTBString("SelectStatement",null,"接口名称",!0,!1,0,200,600,!0,o.Help_APISelectStatement),e.AddTBStringDoc("PostDoc",null,"Body内容",!0,!1,!0,o.Help_PostDoc),e.AddTBStringDoc("HeaderDoc",null,"Header内容",!0,!1,!0,o.Help_HeaderDoc),e.AddTBStringDoc("ParamAlia",null,"参数别名",!0,!1,!0,o.Help_ParamAlia),e.AddTBString("JsonNode","","WebApi节点名称",!0,!1,0,1e3,600,!1,o.Help_JsonNode),e.AddGroupAttr("返回数据&列对应"),e.AddTBString("FieldNo","","编号属性No",!0,!1,0,200,600,!0,o.FieldNo),e.AddTBString("FieldName","","名称属性Name",!0,!1,0,200,600,!0,o.FieldNo),e.AddTBAtParas(4e3),e.AddGroupMethod("测试-无参数");const t=new p;t.Title="原始数据",t.RefMethodType=c.Func,t.Warning="",t.ClassMethod="DoUrl",e.AddRefMethod(t);const r=new p;r.Title="结构化数据",r.RefMethodType=c.Func,r.Warning="",r.ClassMethod="DoCodeStruct",e.AddRefMethod(r),e.AddGroupMethod("测试-有参数");const a=new p;a.Title="原始数据",a.RefMethodType=c.Func,a.HisMap.AddTBString("Key",null,"输入参数",!0,!1,0,100,1e3,!0,o.Help_TestParas),a.Warning="",a.ClassMethod="DoUrlPara",e.AddRefMethod(a);const s=new p;return s.Title="结构化数据",s.RefMethodType=c.Func,s.HisMap.AddTBString("Key",null,"输入参数",!0,!1,0,100,1e3,!0,o.Help_TestParas),s.Warning="",s.ClassMethod="DoCodeStructPara",e.AddRefMethod(s),this._enMap=e,this._enMap}beforeUpdate(){return P.IsJsonOrBlank(this.PostDoc,"PostDoc")==!1||P.IsJsonOrBlank(this.HeaderDoc,"HeaderDoc")==!1?Promise.resolve(!1):Promise.resolve(!0)}DoUrl(){return l(this,null,function*(){if(this.IsPara==1)return"tabOpen@该字典是有参字典，请使用有参方法测试.";const e=new S("BP.Sys.SFTable",this.No);yield e.Init(),yield e.Retrieve();const t=yield e.DoMethodReturnString("TS_YuanShi_Data_WebApi");return`tabOpen@
原始数据:
`+JSON.stringify(t,null,2)})}DoCodeStruct(){return l(this,null,function*(){if(this.IsPara==1)return"tabOpen@该字典是有参字典，请使用有参方法测试.";const e=new S("BP.Sys.SFTable",this.No);yield e.Init(),yield e.Retrieve();const t=yield e.DoMethodReturnString("GenerDataOfJson");return`tabOpen@
结构数据:
`+JSON.stringify(t,null,2)})}DoUrlPara(e){return l(this,null,function*(){if(this.IsPara==0)return"tabOpen@该字典是无参字典，请使用无参方法测试.";const t=new S("BP.Sys.SFTable",this.No);yield t.Init(),yield t.Retrieve();const r=yield t.DoMethodReturnString("TS_YuanShi_Data_WebApi_TestByPara",e);return`tabOpen@原始数据:
`+JSON.stringify(r,null,2)})}DoCodeStructPara(e){return l(this,null,function*(){if(this.IsPara==0)return"tabOpen@该字典是无参字典，请使用无参方法测试.";const t=new S("BP.Sys.SFTable",this.No);yield t.Init(),yield t.Retrieve();const r=yield t.DoMethodReturnString("GenerJsonByPara",e);return`tabOpen@结构数据:
`+JSON.stringify(r,null,2)})}static CheckIsParas(e,t){return l(this,null,function*(){const r=new y;yield r.Init(),yield r.Retrieve("DBSrcNo",t);for(let a=0;a<r.length;a++){const s=r[a];e=e.replaceAll("@"+s.AttrKey,"xxx")}return e.includes("@")?1:0})}beforeUpdateInsertAction(){return l(this,null,function*(){const e=this.SelectStatement+this.PostDoc+this.HeaderDoc;return this.IsPara=yield A.CheckIsParas(e,this.FK_SFDBSrc),Promise.resolve(!0)})}}class H extends b{get GetNewEntity(){return new A}constructor(){super()}}export{A as SFTableWebApiNoName,H as SFTableWebApiNoNames};
