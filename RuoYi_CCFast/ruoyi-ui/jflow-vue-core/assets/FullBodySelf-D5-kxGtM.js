var p=(n,e,s)=>new Promise((i,o)=>{var u=t=>{try{r(s.next(t))}catch(a){o(a)}},c=t=>{try{r(s.throw(t))}catch(a){o(a)}},r=t=>t.done?i(t.value):Promise.resolve(t.value).then(u,c);r((s=s.apply(n,e)).next())});import{n as S,U as d,h as f,S as M}from"./entry/index-CrOumEr0-1756890935465.js";import{a as l}from"./MapExt-DnV1eGsS.js";import"./vue-DIUZ-5Ar.js";import"./antd-MhMRpmW_.js";class h extends S{constructor(e){super("TS.MapExt.FullBodySelf"),e&&(this.MyPK=e)}get HisUAC(){const e=new d;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new f("Sys_MapExt","落值填充-主表");return e.AddMyPK(),e.AddDDLEntities(l.FK_DBSrc,"local","数据源",new M,!0,null,!1),e.AddTBStringDoc(l.Tag6,null,"填充表达式",!0,!1,!0,this.DescSrc),e.AddTBString(l.FK_MapData,null,"主表",!1,!1,0,100,20),e.SetHelperAlert("Tag6",`#### 帮助
    - 查询的数据返回一行多列,列名要与主表字段名称保持一致,就会填充.
    - 比如： SELECT Email,Tel FROM Demo_Student WHERE No=@Key
    - @Key 是系统默认选择的字段.   返回的列与目前表单的字段值对应系统就会自动填充.
    - 
    `),this._enMap=e,this._enMap}beforeInsert(){return p(this,null,function*(){return Promise.resolve(!0)})}}export{h as FullBodySelf};
