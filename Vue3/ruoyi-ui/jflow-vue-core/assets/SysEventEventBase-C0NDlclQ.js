var s=(p,e,t)=>new Promise((u,m)=>{var a=r=>{try{n(t.next(r))}catch(i){m(i)}},l=r=>{try{n(t.throw(r))}catch(i){m(i)}},n=r=>r.done?u(r.value):Promise.resolve(r.value).then(a,l);n((t=t.apply(p,e)).next())});import{UAC as c}from"./UAC-BKWMK1_Q.js";import{Map as d}from"./Map-CxAiKTAd.js";import{EntityMyPK as D}from"./EntityMyPK-DjObvKaj.js";import{SysEventAttr as o}from"./SysEvent-C3OLP7rb.js";import"./entry/index-C7Nxf_nc-1712545174056.js";import"./vue-D_JyjWda.js";import"./antd-DOCjsV4W.js";import"./Attrs-DwYWfaos.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DLHOqlKk.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-CB2hVmIm.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-C9c3Ls-H.js";import"./RefMethod-DV_grMzs.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-fotiapvE.js";import"./EnMapExt-_2iDRNkm.js";import"./Entities-CWTuYybL.js";class w extends D{constructor(e){super("TS.Sys.SysEventEventBase"),e&&(this.MyPK=e)}get HisUAC(){const e=new c;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new d("Sys_FrmEvent","事件基类");return e.AddMyPK(),e.AddTBString(o.RefPKVal,null,"关键值",!1,!1,0,100,10),e.AddTBString(o.EventDoType,null,"执行标记",!0,!0,0,100,100),e.AddTBString(o.EventDoTypeT,null,"执行标记",!0,!0,0,100,100),e.AddTBStringDoc(o.DoDoc,null,"事件基类",!0,!0,!0,`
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
    `),e.AddTBAtParas(4e3),this._enMap=e,this._enMap}beforeInsert(){return s(this,null,function*(){return Promise.resolve(!0)})}beforeUpdateInsertAction(){return s(this,null,function*(){return Promise.resolve(!0)})}}export{w as SysEventEventBase};
