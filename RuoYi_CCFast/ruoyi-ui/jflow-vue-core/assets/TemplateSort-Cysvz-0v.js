import{GN as e,KN as t,bF as n,cP as r}from"./mobile-app-CtoiDAbU.js";var i=class extends t{constructor(e){super(`TS.CCPrj.Admin.TemplateSort`),e&&this.setPKVal(e)}get HisUAC(){let e=new n;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){let e=new r(`Prj_TemplateSort`,`工程类别`);return e.AddTBStringPK(`No`,null,`编号`,!1,!1,1,50,20),e.AddTBString(`ParentNo`,null,`父节点No`,!1,!1,0,50,30),e.AddTBString(`Name`,null,`名称`,!0,!1,0,200,30,!0),e.AddTBString(`OrgNo`,`0`,`组织编号`,!1,!1,0,50,30),e.AddTBInt(`Idx`,0,`显示顺序`,!0,!1),this._enMap=e,this._enMap}static HelpWebHost=`
  ### 帮助
  - WebHost  该目录下的自定义表单前缀.
  - http://192.168.1.12:9090
  - 在使用sdk表单，或者嵌入模式的自定义表单的时候的前缀.
  `},a=class extends e{get GetNewEntity(){return new i}constructor(){super()}};export{i as TemplateSort,a as TemplateSorts};