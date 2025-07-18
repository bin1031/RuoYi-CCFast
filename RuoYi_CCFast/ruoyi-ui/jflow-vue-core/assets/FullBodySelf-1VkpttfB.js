var o=(l,e,r)=>new Promise((i,n)=>{var u=t=>{try{s(r.next(t))}catch(a){n(a)}},c=t=>{try{s(r.throw(t))}catch(a){n(a)}},s=t=>t.done?i(t.value):Promise.resolve(t.value).then(u,c);s((r=r.apply(l,e)).next())});import{n as S,U as d,h as E,S as M}from"./entry/index-Bji4p783-1752833097746.js";import{a as p}from"./MapExt-BmpJs54t.js";import"./vue-Csu46N3s.js";import"./antd-B3yMtpc6.js";class A extends S{constructor(e){super("TS.MapExt.FullBodySelf"),e&&(this.MyPK=e)}get HisUAC(){const e=new d;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new E("Sys_MapExt","落值填充-主表");return e.AddMyPK(),e.AddDDLEntities(p.FK_DBSrc,"local","数据源",new M,!0,null,!1),e.AddTBStringDoc(p.Tag6,null,"填充表达式",!0,!1,!0,this.DescSrc),e.SetHelperAlert("Tag6",`#### 帮助
    - 查询的数据返回一行多列,列名要与主表字段名称保持一致,就会填充.
    - 比如： SELECT Email,Tel FROM Demo_Student WHERE No=@Key
    - @Key 是系统默认选择的字段.   返回的列与目前表单的字段值对应系统就会自动填充.
    - 
    `),this._enMap=e,this._enMap}beforeInsert(){return o(this,null,function*(){return Promise.resolve(!0)})}}export{A as FullBodySelf};
