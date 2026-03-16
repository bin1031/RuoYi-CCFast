import{SM as e,dj as t,uj as n,yj as r}from"./mobile-app-B7PGQM-Z.js";var i=class extends t{constructor(e){super(`TS.CCBill.FrmAsk`),e&&(this.No=e)}get HisUAC(){let t=new e;return t.IsDelete=!1,t.IsUpdate=!0,t.IsInsert=!1,t}get EnMap(){let e=new r(`Sys_MapData`,`问卷表单`);return e.GroupBarShowModel=1,e.AddTBStringPK(`No`,null,`编号`,!0,!0,1,100,100,!1),e.AddTBInt(`AskModel`,0,`问卷模式`,!0,!0),e.ParaFields=`AskModel`,e.AddTBAtParas(400),this._enMap=e,this._enMap}CCFormAPI(){return`tabOpen@
    #### 帮助
    -  ccform提供两个类的接口， 功能页面调用与
    #### 新建接口
    - 新建一问卷记录的链接. 
    - /WF/Port.vue?DoWhat=NewFrmAskRec&FrmID=xxxx
    - 打开一问卷记录的链接. 
    - /WF/Port.vue?DoWhat=OpenFrmAskRec&FrmID=xxxx&OID=xxxx
    `}},a=class extends n{get GetNewEntity(){return new i}constructor(){super()}};export{i as FrmAsk,a as FrmAsks};