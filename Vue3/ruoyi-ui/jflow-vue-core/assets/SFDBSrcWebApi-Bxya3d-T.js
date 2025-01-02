var D=Object.defineProperty;var A=(r,t,e)=>t in r?D(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var d=(r,t,e)=>A(r,typeof t!="symbol"?t+"":t,e);var c=(r,t,e)=>new Promise((o,p)=>{var S=n=>{try{i(e.next(n))}catch(a){p(a)}},u=n=>{try{i(e.throw(n))}catch(a){p(a)}},i=n=>n.done?o(n.value):Promise.resolve(n.value).then(S,u);i((e=e.apply(r,t)).next())});import{E as l,B as m,U as I,h as W,i as B}from"./entry/index-eeHD39R2-1735783847367.js";import{SFDBSrcAttr as s}from"./SFDBSrc-YuZRZGbf.js";import{SFApiParas as E}from"./SFApiPara-dLtWzHw6.js";import{GPE_WebApiResultModel as h}from"./GPE_WebApiResultModel-CHDCpDzA.js";import"./vue-Gs2A-FTJ.js";import"./antd-CYjn0DaE.js";import"./PageBaseGroupEdit-B6cBwNc9.js";import"./Help-D0bDMZWg.js";class x extends l{constructor(e){super("TS.Sys.SFDBSrcWebApi");d(this,"WebAPI",`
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
  `);e&&this.setPKVal(e)}get HisUAC(){const e=new I;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new W("Sys_SFDBSrc","WebApi数据源");e.AddTBStringPK(s.No,null,"编号",!0,!0,1,20,20),e.AddTBString(s.Name,null,"名称",!0,!1,0,30,20),e.AddTBString(s.DBSrcType,"WebApi","类型",!0,!0,0,30,20),e.AddTBString(s.ConnString,null,"连接",!0,!1,0,300,20,!0),e.AddGroupMethod("基本设置"),e.AddRM_GPE(new h,"icon-drop");const o=new B;return o.Title="连接测试",o.ClassMethod="TestConn",o.Warning="",e.AddRefMethod(o),e.AddRM_DtlSearch("固定参数",new E,"DBSrc","","","","icon-drop"),e.AddRM_HelpDocs("帮助","/src/WF/Comm/HelpDocs.vue?key=WebAPI",this.WebAPI,"icon-support"),this._enMap=e,this._enMap}TestConn(){return c(this,null,function*(){const e=new m("BP.Sys.SFDBSrc",this.No);return yield e.Init(),e.No=this.No,yield e.Retrieve(),yield e.DoMethodReturnString("DoConn")})}}export{x as SFDBSrcWebApi};
