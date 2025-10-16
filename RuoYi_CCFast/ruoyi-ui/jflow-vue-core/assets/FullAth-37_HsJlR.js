var f=(s,e,l)=>new Promise((a,o)=>{var i=r=>{try{n(l.next(r))}catch(u){o(u)}},d=r=>{try{n(l.throw(r))}catch(u){o(u)}},n=r=>r.done?a(r.value):Promise.resolve(r.value).then(i,d);n((l=l.apply(s,e)).next())});import{m as p,U as c,f as S,S as m,l as A}from"./entry/index-BMZcAQo7-1760608356090.js";import{a as t}from"./MapExt-Mmp5Ylg4.js";import"./vue-BLfRiYCM.js";import"./antd-cEIZCWN5.js";class y extends p{constructor(e){super("TS.MapExt.FullAth"),e&&(this.MyPK=e)}get HisUAC(){const e=new c;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new S("Sys_MapExt","填充附件");e.AddMyPK(),e.AddTBString(t.FK_MapData,null,"表单ID",!1,!1,0,10,50,!0),e.AddTBString(t.RefPKVal,null,"RefPKVal",!1,!1,0,10,50,!0),e.AddTBString(t.ExtType,null,"ExtType",!1,!1,0,10,50,!0);const l=`
    #### 帮助
    - 目前仅仅支持从ccform的表单里获取附件数据并填充.
    - 当前填充关联的表单ID, 以及附件ID.
    `,a=`
    #### 帮助
    - 返回三个列(有先后顺序)FileName,FileFullName,Sort
    - SQL示例：select FileName,FileFullName,Sort FROM sys_frmattachmentdb where RefPKVal='@Key' and NoOfObj='Ath1'.
    `;return e.AddTBString(t.Tag1,null,"附件NoOfObj",!0,!1,0,150,150,!1,l),e.AddTBString(t.Tag2,null,"附件名称",!0,!1,0,150,150,!1,l),e.AddDDLSysEnum(t.DBType,0,"数据源类型",!0,!0,"DBType","@0=执行SQL@1=执行url返回JSON@2=执行CCFromRef.js返回JSON",null,!1),e.AddDDLEntities(t.FK_DBSrc,"local","数据源",new m,!0,null,!1),e.AddTBStringDoc(t.Doc,null,"表达式",!0,!1,!0,a),this._enMap=e,this._enMap}beforeInsert(){return f(this,null,function*(){return Promise.resolve(!0)})}}class h extends A{get GetNewEntity(){return new y}constructor(){super()}}export{y as FullAth,h as FullAths};
