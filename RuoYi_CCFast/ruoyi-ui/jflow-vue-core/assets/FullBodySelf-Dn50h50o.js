import{bF as e,cP as t,hD as n,iP as r,kN as i}from"./mobile-app-CtoiDAbU.js";var a=class extends r{constructor(e){super(`TS.MapExt.FullBodySelf`),e&&(this.MyPK=e)}get HisUAC(){let t=new e;return t.IsDelete=!1,t.IsUpdate=!0,t.IsInsert=!1,t}get EnMap(){let e=new t(`Sys_MapExt`,`落值填充-主表`);return e.AddMyPK(),e.AddDDLEntities(n.FK_DBSrc,`local`,`数据源`,new i,!0,null,!1),e.AddTBStringDoc(n.Tag6,null,`填充表达式`,!0,!1,!0,this.DescSrc),e.AddTBString(n.FK_MapData,null,`主表`,!1,!1,0,100,20),e.SetHelperAlert(`Tag6`,`#### 帮助
    - 查询的数据返回一行多列,列名要与主表字段名称保持一致,就会填充.
    - 比如： SELECT Email,Tel FROM Demo_Student WHERE No=@Key
    - @Key 是系统默认选择的字段.   返回的列与目前表单的字段值对应系统就会自动填充.
    - 
    `),this._enMap=e,this._enMap}async beforeInsert(){return Promise.resolve(!0)}};export{a as FullBodySelf};