var D=Object.defineProperty;var A=(r,t,e)=>t in r?D(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var c=(r,t,e)=>A(r,typeof t!="symbol"?t+"":t,e);var S=(r,t,e)=>new Promise((a,p)=>{var d=o=>{try{s(e.next(o))}catch(i){p(i)}},u=o=>{try{s(e.throw(o))}catch(i){p(i)}},s=o=>o.done?a(o.value):Promise.resolve(o.value).then(d,u);s((e=e.apply(r,t)).next())});import{E as I,U as l,j as m,cV as n,B as W}from"./entry/index-CRUJf3SL-1751357610276.js";import{SFApiParas as B}from"./SFApiPara-Xgj3n03q.js";import{GPE_WebApiResultModel as E}from"./GPE_WebApiResultModel-Xe8w5D1i.js";import"./vue-BGZ6ssbR.js";import"./antd-rNwP4Z5g.js";import"./PageBaseGroupEdit-D4g2cVVi.js";import"./Help-D0bDMZWg.js";class w extends I{constructor(e){super("TS.Sys.SFDBSrcWebApi");c(this,"WebAPI",`
  #### 字典
  - 应用的场景-外部数据源,表单下拉字段级联关系,接收人规则
  #### 查询
  - 应用的场景-pop填充,装载填充,从表填充,
  #### 过程
  - 应用的场景-流程事件,节点事件
  #### 通用配置
  - 1.请求方式分为Get、Post方法
  - 2.请求方式为Get方式时，路径的配置方式为/xxxx?UserID=@WebUser.No&Ticket=@Token&workID=@WorkID&JE=@JinE
       请求方式为Post方式时，路径的配置方式为/xxx,post内容为JSON格式,例如：
       {
          "UserID":"@WebUser.No",
          "Ticket":"@Token",
          "WorkID":"@WorkID",
          "JE":@JinE
        }
  - 3.参数别名:当使用的位置的替换的参数值与设置的参数不一致时，需要设置参数别名,例如:@JinE=JE,ZongJinE,HuaFeiJinE@WorkID=OID,FID等
  `);e&&this.setPKVal(e)}get HisUAC(){const e=new l;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new m("Sys_SFDBSrc","WebApi数据源");return e.AddTBStringPK(n.No,null,"编号",!0,!0,1,20,20),e.AddTBString(n.Name,null,"名称",!0,!1,0,30,20),e.AddTBString(n.DBSrcType,"WebApi","类型",!0,!0,0,30,20),e.AddTBString(n.ConnString,null,"连接",!0,!1,0,300,20,!0),e.AddGroupMethod("基本设置"),e.AddRM_GPE(new E,"icon-drop"),e.AddRM_DtlSearch("内置参数",new B,"DBSrcNo","","","","icon-drop"),e.AddRM_HelpDocs("帮助","/src/WF/Comm/HelpDocs.vue?key=WebAPI",this.WebAPI,"icon-support"),this._enMap=e,this._enMap}TestConn(){return S(this,null,function*(){const e=new W("BP.Sys.SFDBSrc",this.No);return yield e.Init(),e.No=this.No,yield e.Retrieve(),yield e.DoMethodReturnString("DoConn")})}}export{w as SFDBSrcWebApi};
