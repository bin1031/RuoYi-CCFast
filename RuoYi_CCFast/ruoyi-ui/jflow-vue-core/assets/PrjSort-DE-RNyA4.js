import{SM as e,bA as t,dj as n,uj as r,yj as i}from"./mobile-app-B7PGQM-Z.js";var a=class extends n{constructor(e){super(`TS.CCPrj.Admin.PrjSort`),e&&this.setPKVal(e)}get HisUAC(){let t=new e;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){let e=new i(`Prj_Sort`,`流程目录`);return e.CodeStruct=`2`,e.AddTBStringPK(`No`,null,`编号`,!1,!1,1,100,20),e.AddTBString(`ParentNo`,null,`父节点No`,!1,!1,0,100,30),e.AddTBString(`Name`,null,`名称`,!0,!1,0,200,30,!0),e.AddTBString(`OrgNo`,`0`,`组织编号(0为系统组织)`,!1,!1,0,150,30,!1),e.SetHelperAlert(`OrgNo`,`用于区分不同组织的的流程,比如:一个集团有多个子公司,每个子公司都有自己的业务流程.`),this._enMap=e,this._enMap}static HelpWebHost=`
  ### 帮助
  - WebHost  该目录下的自定义表单前缀.
  - http://192.168.1.12:9090
  - 在使用sdk表单，或者嵌入模式的自定义表单的时候的前缀.
  `;async beforeInsert(){return this.No||=t.GenerGUID(),Promise.resolve(!0)}},o=class extends r{get GetNewEntity(){return new a}constructor(){super()}};export{a as PrjSort,o as PrjSorts};