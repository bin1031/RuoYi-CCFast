import{GA as e,SM as t,VT as n,_j as r,yj as i}from"./mobile-app-B7PGQM-Z.js";var a=class extends r{constructor(e){super(`TS.MapExt.FullBodySelf`),e&&(this.MyPK=e)}get HisUAC(){let e=new t;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){let t=new i(`Sys_MapExt`,`落值填充-主表`);return t.AddMyPK(),t.AddDDLEntities(n.FK_DBSrc,`local`,`数据源`,new e,!0,null,!1),t.AddTBStringDoc(n.Tag6,null,`填充表达式`,!0,!1,!0,this.DescSrc),t.AddTBString(n.FK_MapData,null,`主表`,!1,!1,0,100,20),t.SetHelperAlert(`Tag6`,`#### 帮助
    - 查询的数据返回一行多列,列名要与主表字段名称保持一致,就会填充.
    - 比如： SELECT Email,Tel FROM Demo_Student WHERE No=@Key
    - @Key 是系统默认选择的字段.   返回的列与目前表单的字段值对应系统就会自动填充.
    - 
    `),this._enMap=t,this._enMap}async beforeInsert(){return Promise.resolve(!0)}};export{a as FullBodySelf};