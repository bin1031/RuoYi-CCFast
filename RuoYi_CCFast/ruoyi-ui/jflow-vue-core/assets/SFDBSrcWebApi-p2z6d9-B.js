import{KA as e,SM as t,dj as n,rj as r,yj as i}from"./mobile-app-B7PGQM-Z.js";import{GPE_WebApiResultModel as a}from"./GPE_WebApiResultModel-CWHyEwOR.js";import{n as o}from"./SFApiPara-HYdmehXc.js";var s=class extends n{constructor(e){super(`TS.Sys.SFDBSrcWebApi`),e&&this.setPKVal(e)}get HisUAC(){let e=new t;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){let t=new i(`Sys_SFDBSrc`,`WebApi数据源`);return t.AddTBStringPK(e.No,null,`编号`,!0,!0,1,20,20),t.AddTBString(e.Name,null,`名称`,!0,!1,0,30,20),t.AddTBString(e.DBSrcType,`WebApi`,`类型`,!0,!0,0,30,20),t.AddTBString(e.ConnString,null,`连接`,!0,!1,0,300,20,!0),t.AddGroupMethod(`基本设置`),t.AddRM_GPE(new a,`icon-drop`),t.AddRM_DtlSearch(`内置参数`,new o,`DBSrcNo`,``,``,``,`icon-drop`),t.AddRM_HelpDocs(`帮助`,`/src/WF/Comm/HelpDocs.vue?key=WebAPI`,this.WebAPI,`icon-support`),this._enMap=t,this._enMap}async TestConn(){let e=new r(`BP.Sys.SFDBSrc`,this.No);return await e.Init(),e.No=this.No,await e.Retrieve(),await e.DoMethodReturnString(`DoConn`)}WebAPI=`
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
          UserID:'@WebUser.No',
          Ticket:'@Token',
          WorkID:'@WorkID',
          JE:@JinE
        }
  - 3.参数别名:当使用的位置的替换的参数值与设置的参数不一致时，需要设置参数别名,例如:@JinE=JE,ZongJinE,HuaFeiJinE@WorkID=OID,FID等
  `};export{s as SFDBSrcWebApi};