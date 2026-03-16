import{GA as e,HA as t,Nj as n,OA as r,SM as i,Yj as a,dj as o,oM as s,rj as c,uj as l,yj as u}from"./mobile-app-B7PGQM-Z.js";import{n as d}from"./SFApiPara-HYdmehXc.js";var f=class l extends o{constructor(e){super(`TS.FrmUI.SFTableWebApiNoName`),e&&this.setPKVal(e)}get HisUAC(){let e=new i;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){let n=new u(`Sys_SFTable`,`WebAPI字典表`);n.AddTBStringPK(t.No,null,`编号`,!0,!0,1,200,200),n.AddTBString(t.Name,null,`名称`,!0,!1,0,200,200),n.AddDDLSysEnum(t.CodeStruct,0,`字典表类型`,!0,!1,t.CodeStruct,`@0=编号名称类型@1=树结构类型`),n.AddDDLEntities(t.FK_SFDBSrc,`local`,`数据源`,new e,!1),n.AddDDLStringEnum(`RequestMethod`,`Get`,`请求方式`,`@Get=Get@POST=POST`,!0),n.AddDDLSysEnum(`IsPara`,0,`参数个数`,!0,!1,`IsPara`,`@0=无参数@1=有参数`),n.AddTBString(`SelectStatement`,null,`接口名称`,!0,!1,0,200,600,!0,r.Help_APISelectStatement),n.AddTBStringDoc(`PostDoc`,null,`Body内容`,!0,!1,!0,r.Help_PostDoc),n.AddTBStringDoc(`HeaderDoc`,null,`Header内容`,!0,!1,!0,r.Help_HeaderDoc),n.AddTBString(`ParamAlia`,null,`参数别名`,!0,!1,0,200,200,!0,r.Help_ParamAlia),n.AddTBString(`JsonNode`,``,`WebApi节点名称`,!0,!1,0,1e3,600,!1,r.Help_JsonNode),n.AddGroupAttr(`返回数据&列对应`),n.AddTBString(`FieldNo`,``,`编号属性No`,!0,!1,0,200,600,!0,r.FieldNo),n.AddTBString(`FieldName`,``,`名称属性Name`,!0,!1,0,200,600,!0,r.FieldNo),n.AddGroupAttr(`测试设置`),n.AddTBString(`TestParas`,null,`测试参数`,!0,!1,0,1e3,600,!0,r.Help_TestParas),n.AddGroupAttr(`同步到本机`),n.AddBoolean(`IsDTS`,!1,`是否同步到本机?`,!0,!0),n.AddTBString(`DTS2Table`,null,`本机数据表`,!0,!1,0,100,100),n.SetHelperAlert(`DTS2Table`,`要同步到本机的数据表，如果没有该数据表，就回自动创建数据表，并同步数据。`),n.AddDDLSysEnum(`DTSWay`,0,`同步方式`,!0,!0,`DTSWay`,`@0=清空方式@1=覆盖模式`),n.AddTBAtParas(4e3),n.AddGroupMethod(`测试`);let i=new a;i.Title=`原始数据`,i.RefMethodType=s.Func,i.Warning=``,i.ClassMethod=`DoUrl`,n.AddRefMethod(i);let o=new a;o.Title=`结构化数据`,o.RefMethodType=s.Func,o.Warning=``,o.ClassMethod=`DoCodeStruct`,n.AddRefMethod(o);let c=new a;return c.Title=`同步数据到本机`,c.RefMethodType=s.Func,c.Warning=``,c.ClassMethod=`DoDTS2Table`,n.AddRefMethod(c),this._enMap=n,this._enMap}beforeUpdate(){return n.IsJsonOrBlank(this.PostDoc,`PostDoc`)==0||n.IsJsonOrBlank(this.HeaderDoc,`HeaderDoc`)==0?Promise.resolve(!1):Promise.resolve(!0)}async DoDTS2Table(){let e=new c(`BP.Sys.SFTable`,this.No);return await e.Retrieve(),await e.DoMethodReturnString(`DoDTS2Table`)}async DoUrl(){if(this.IsPara==1&&!this.TestParas)return`tabOpen@请设置测试参数,执行保存然后执行测试.`;let e=new c(`BP.Sys.SFTable`,this.No);await e.Init(),await e.Retrieve();let t=await e.DoMethodReturnString(`TS_YuanShi_Data_WebApi`);return`tabOpen@
原始数据:
`+JSON.stringify(t,null,2)}async DoCodeStruct(){if(this.IsPara==1&&!this.TestParas)return`tabOpen@请设置测试参数.`;let e=new c(`BP.Sys.SFTable`,this.No);await e.Init(),await e.Retrieve();let t=await e.DoMethodReturnString(`TS_Stuct_Data_WebApi`);return`tabOpen@
结构数据:
`+JSON.stringify(t,null,2)}static async CheckIsParas(e,t){let n=new d;await n.Init(),await n.Retrieve(`DBSrcNo`,t);for(let t=0;t<n.length;t++){let r=n[t];e=e.replaceAll(`@`+r.AttrKey,`xxx`)}return e&&e.includes(`@`)?1:0}async beforeUpdateInsertAction(){let e=this.SelectStatement+this.PostDoc+this.HeaderDoc;return this.IsPara=await l.CheckIsParas(e,this.FK_SFDBSrc),Promise.resolve(!0)}descPost=`
  #### 帮助
   -  格式:  /xxx.do?userID=@WebUser.No&tike=@Token&workID=@WorkID&ndID=@NodeID&je=@JinE
   -  参数分为系统参数与自定义参数.
   -  系统参数: 登录人员的信息,比如:@WebUser.No 登录人员账号,@WebUser.Name 名称,@WebUser.DeptNo 部门编号,@WebUser.OrgNo 组织编号, @Token token.
   -  自定义参数: je=@JinE   金额是自定义参数. 

   #### 什么是调用主体？
  - 使用字典的对象就是调用主体, 调用主体大概是: 接受人规则、绑定下拉框字典、级联字典.
  - 调用主体在调用的环境里有一些数据，这些数据对当前字典来说都可以是参数.
  `;descApi=`
  #### 帮助
   -  格式:  /xxx.do?userID=@WebUser.No&tike=@Token&workID=@WorkID&ndID=@NodeID&je=@JinE
   -  参数分为系统参数与自定义参数.
   -  系统参数: 登录人员的信息,比如:@WebUser.No 登录人员账号,@WebUser.Name 名称,@WebUser.DeptNo 部门编号,@WebUser.OrgNo 组织编号, @Token token.
   -  自定义参数: je=@JinE   金额是自定义参数. 

   #### 什么是调用主体？
  - 使用字典的对象就是调用主体, 调用主体大概是: 接受人规则、绑定下拉框字典、级联字典.
  - 调用主体在调用的环境里有一些数据，这些数据对当前字典来说都可以是参数.
  `},p=class extends l{get GetNewEntity(){return new f}constructor(){super()}};export{f as SFTableWebApiNoName,p as SFTableWebApiNoNames};