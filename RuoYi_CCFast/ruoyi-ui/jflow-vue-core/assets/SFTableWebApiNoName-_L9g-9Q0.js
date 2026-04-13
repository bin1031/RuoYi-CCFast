import{EN as e,SP as t,VN as n,VP as r,XN as i,YN as a,bF as o,cP as s,iF as c,kN as l,sN as u}from"./mobile-app-CtoiDAbU.js";import{n as d}from"./SFApiPara-CRbN0M7O.js";var f=class a extends i{constructor(e){super(`TS.FrmUI.SFTableWebApiNoName`),e&&this.setPKVal(e)}get HisUAC(){let e=new o;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){let t=new s(`Sys_SFTable`,`WebAPI字典表`);t.AddTBStringPK(e.No,null,`编号`,!0,!0,1,200,200),t.AddTBString(e.Name,null,`名称`,!0,!1,0,200,200),t.AddDDLSysEnum(e.CodeStruct,0,`字典表类型`,!0,!1,e.CodeStruct,`@0=编号名称类型@1=树结构类型`),t.AddDDLEntities(e.FK_SFDBSrc,`local`,`数据源`,new l,!1),t.AddDDLStringEnum(`RequestMethod`,`Get`,`请求方式`,`@Get=Get@POST=POST`,!0),t.AddDDLSysEnum(`IsPara`,0,`参数个数`,!0,!1,`IsPara`,`@0=无参数@1=有参数`),t.AddTBString(`SelectStatement`,null,`接口名称`,!0,!1,0,200,600,!0,u.Help_APISelectStatement),t.AddTBStringDoc(`PostDoc`,null,`Body内容`,!0,!1,!0,u.Help_PostDoc),t.AddTBStringDoc(`HeaderDoc`,null,`Header内容`,!0,!1,!0,u.Help_HeaderDoc),t.AddTBString(`ParamAlia`,null,`参数别名`,!0,!1,0,200,200,!0,u.Help_ParamAlia),t.AddTBString(`JsonNode`,``,`WebApi节点名称`,!0,!1,0,1e3,600,!1,u.Help_JsonNode),t.AddGroupAttr(`返回数据&列对应`),t.AddTBString(`FieldNo`,``,`编号属性No`,!0,!1,0,200,600,!0,u.FieldNo),t.AddTBString(`FieldName`,``,`名称属性Name`,!0,!1,0,200,600,!0,u.FieldNo),t.AddGroupAttr(`测试设置`),t.AddTBString(`TestParas`,null,`测试参数`,!0,!1,0,1e3,600,!0,u.Help_TestParas),t.AddGroupAttr(`同步到本机`),t.AddBoolean(`IsDTS`,!1,`是否同步到本机?`,!0,!0),t.AddTBString(`DTS2Table`,null,`本机数据表`,!0,!1,0,100,100),t.SetHelperAlert(`DTS2Table`,`要同步到本机的数据表，如果没有该数据表，就回自动创建数据表，并同步数据。`),t.AddDDLSysEnum(`DTSWay`,0,`同步方式`,!0,!0,`DTSWay`,`@0=清空方式@1=覆盖模式`),t.AddTBAtParas(4e3),t.AddGroupMethod(`测试`);let n=new r;n.Title=`原始数据`,n.RefMethodType=c.Func,n.Warning=``,n.ClassMethod=`DoUrl`,t.AddRefMethod(n);let i=new r;i.Title=`结构化数据`,i.RefMethodType=c.Func,i.Warning=``,i.ClassMethod=`DoCodeStruct`,t.AddRefMethod(i);let a=new r;return a.Title=`同步数据到本机`,a.RefMethodType=c.Func,a.Warning=``,a.ClassMethod=`DoDTS2Table`,t.AddRefMethod(a),this._enMap=t,this._enMap}beforeUpdate(){return t.IsJsonOrBlank(this.PostDoc,`PostDoc`)==0||t.IsJsonOrBlank(this.HeaderDoc,`HeaderDoc`)==0?Promise.resolve(!1):Promise.resolve(!0)}async DoDTS2Table(){let e=new n(`BP.Sys.SFTable`,this.No);return await e.Retrieve(),await e.DoMethodReturnString(`DoDTS2Table`)}async DoUrl(){if(this.IsPara==1&&!this.TestParas)return`tabOpen@请设置测试参数,执行保存然后执行测试.`;let e=new n(`BP.Sys.SFTable`,this.No);await e.Init(),await e.Retrieve();let t=await e.DoMethodReturnString(`TS_YuanShi_Data_WebApi`);return`tabOpen@
原始数据:
`+JSON.stringify(t,null,2)}async DoCodeStruct(){if(this.IsPara==1&&!this.TestParas)return`tabOpen@请设置测试参数.`;let e=new n(`BP.Sys.SFTable`,this.No);await e.Init(),await e.Retrieve();let t=await e.DoMethodReturnString(`TS_Stuct_Data_WebApi`);return`tabOpen@
结构数据:
`+JSON.stringify(t,null,2)}static async CheckIsParas(e,t){let n=new d;await n.Init(),await n.Retrieve(`DBSrcNo`,t);for(let t=0;t<n.length;t++){let r=n[t];e=e.replaceAll(`@`+r.AttrKey,`xxx`)}return e&&e.includes(`@`)?1:0}async beforeUpdateInsertAction(){let e=this.SelectStatement+this.PostDoc+this.HeaderDoc;return this.IsPara=await a.CheckIsParas(e,this.FK_SFDBSrc),Promise.resolve(!0)}descPost=`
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
  `},p=class extends a{get GetNewEntity(){return new f}constructor(){super()}};export{f as SFTableWebApiNoName,p as SFTableWebApiNoNames};