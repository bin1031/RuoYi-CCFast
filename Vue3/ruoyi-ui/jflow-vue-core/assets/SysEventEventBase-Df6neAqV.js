var i=(p,e,t)=>new Promise((a,m)=>{var u=r=>{try{n(t.next(r))}catch(s){m(s)}},l=r=>{try{n(t.throw(r))}catch(s){m(s)}},n=r=>r.done?a(r.value):Promise.resolve(r.value).then(u,l);n((t=t.apply(p,e)).next())});import{UAC as c}from"./UAC-va2iRNfK.js";import{M as d}from"./Map-BDrNqjlo.js";import{EntityMyPK as D}from"./EntityMyPK-DUW6R2Dr.js";import{SysEventAttr as o}from"./SysEvent-CHF8zm7l.js";import"./entry/index-DAbfIRJ9-1713492720770.js";import"./vue-D_JyjWda.js";import"./antd-CCCkxUT9.js";import"./Attrs-UKZio8KW.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-BZra1JAd.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-DBXeaxMM.js";import"./EnMapExt-CaGanTpk.js";import"./EntityNoName-BofygSJI.js";import"./Entities-uf4CcVER.js";import"./BSEntity-PnMnp-tP.js";import"./Events-D9tOL1Ad.js";class Q extends D{constructor(e){super("TS.Sys.SysEventEventBase"),e&&(this.MyPK=e)}get HisUAC(){const e=new c;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new d("Sys_FrmEvent","事件基类");return e.AddMyPK(),e.AddTBString(o.RefPKVal,null,"关键值",!1,!1,0,100,10),e.AddTBString(o.EventDoType,null,"执行标记",!0,!0,0,100,100),e.AddTBString(o.EventDoTypeT,null,"执行标记",!0,!0,0,100,100),e.AddTBStringDoc(o.DoDoc,null,"事件基类",!0,!0,!0,`
    #### 帮助
    - 请填写SQL或者存储过程
    - 支持ccbpm表达式.
    #### SQL的demo.
    - 支持ccbpm表达式.
    - UPDATE MyTable SET XXX='@QingJiaTianshu', DoWorkerID='@WebUser.No', 
        DoWorkerName='@WebUser.Name', DoWorkerDept='@WebUser.DeptNo',
       WHERE xxxx=@WorkID
    #### 存储过程DEMO
    - @yln 完善.
    - 执行的结果返回string类型的数据，如果
    `),e.AddTBAtParas(4e3),this._enMap=e,this._enMap}beforeInsert(){return i(this,null,function*(){return Promise.resolve(!0)})}beforeUpdateInsertAction(){return i(this,null,function*(){return Promise.resolve(!0)})}}export{Q as SysEventEventBase};
