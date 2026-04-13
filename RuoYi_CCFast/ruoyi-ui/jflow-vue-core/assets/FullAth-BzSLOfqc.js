import{bF as e,cP as t,hD as n,iP as r,kN as i,rP as a}from"./mobile-app-CtoiDAbU.js";var o=class extends r{constructor(e){super(`TS.MapExt.FullAth`),e&&(this.MyPK=e)}get HisUAC(){let t=new e;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){let e=new t(`Sys_MapExt`,`填充附件`);e.AddMyPK(),e.AddTBString(n.FK_MapData,null,`表单ID`,!1,!1,0,10,50,!0),e.AddTBString(n.RefPKVal,null,`RefPKVal`,!1,!1,0,10,50,!0),e.AddTBString(n.ExtType,null,`ExtType`,!1,!1,0,10,50,!0);let r=`
    #### 帮助
    - 目前仅仅支持从ccform的表单里获取附件数据并填充.
    - 当前填充关联的表单ID, 以及附件ID.
    `;return e.AddTBString(n.Tag1,null,`附件NoOfObj`,!0,!1,0,150,150,!1,r),e.AddTBString(n.Tag2,null,`附件名称`,!0,!1,0,150,150,!1,r),e.AddDDLSysEnum(n.DBType,0,`数据源类型`,!0,!0,`DBType`,`@0=执行SQL@1=执行url返回JSON@2=执行CCFromRef.js返回JSON`,null,!1),e.AddDDLEntities(n.FK_DBSrc,`local`,`数据源`,new i,!0,null,!1),e.AddTBStringDoc(n.Doc,null,`表达式`,!0,!1,!0,`
    #### 帮助
    - 返回三个列(有先后顺序)FileName,FileFullName,Sort
    - SQL示例：select FileName,FileFullName,Sort FROM sys_frmattachmentdb where RefPKVal='@Key' and NoOfObj='Ath1'.
    `),e.AddTBAtParas(4e3),this._enMap=e,this._enMap}async beforeInsert(){return Promise.resolve(!0)}},s=class extends a{get GetNewEntity(){return new o}constructor(){super()}};export{o as FullAth,s as FullAths};