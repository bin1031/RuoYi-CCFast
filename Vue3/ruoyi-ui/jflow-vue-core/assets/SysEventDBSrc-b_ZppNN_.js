var p=(s,r,o)=>new Promise((u,m)=>{var l=t=>{try{n(o.next(t))}catch(i){m(i)}},a=t=>{try{n(o.throw(t))}catch(i){m(i)}},n=t=>t.done?u(t.value):Promise.resolve(t.value).then(l,a);n((o=o.apply(s,r)).next())});import{UAC as D}from"./UAC-BKWMK1_Q.js";import{Map as d}from"./Map-CxAiKTAd.js";import{EntityMyPK as c}from"./EntityMyPK-DjObvKaj.js";import{SFDBSrc as S}from"./SFDBSrc-CDcY4riA.js";import{SysEventAttr as e}from"./SysEvent-C3OLP7rb.js";import"./entry/index-C7Nxf_nc-1712545174056.js";import"./vue-D_JyjWda.js";import"./antd-DOCjsV4W.js";import"./Attrs-DwYWfaos.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DLHOqlKk.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-CB2hVmIm.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-C9c3Ls-H.js";import"./RefMethod-DV_grMzs.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-fotiapvE.js";import"./EnMapExt-_2iDRNkm.js";import"./Entities-CWTuYybL.js";import"./EntityNoName-BQlRc5nK.js";import"./BSEntity-CrY6xuqO.js";class H extends c{constructor(r){super("TS.Sys.SysEventDBSrc"),r&&(this.MyPK=r)}get HisUAC(){const r=new D;return r.IsDelete=!0,r.IsUpdate=!0,r.IsInsert=!0,r}get EnMap(){const r=new d("Sys_FrmEvent","数据源事件");return r.AddMyPK(),r.AddTBString(e.RefPKVal,null,"关键值",!1,!1,0,100,10),r.AddTBString(e.EventID,null,"事件ID",!0,!0,0,100,150),r.AddTBString(e.EventName,null,"事件名称",!0,!0,0,100,150),r.AddTBString(e.EventDoType,null,"执行ID",!0,!0,0,100,100),r.AddTBString(e.EventDoTypeT,null,"执行标记",!0,!0,0,100,100),r.AddDDLEntities(e.FK_DBSrc,"local","数据源",new S,!0,null,!1),r.AddTBStringDoc(e.DoDoc,null,"SQL/存储过程",!0,!1,!0,`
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
    `),r.AddTBAtParas(4e3),this._enMap=r,this._enMap}beforeInsert(){return p(this,null,function*(){return Promise.resolve(!0)})}beforeUpdateInsertAction(){return p(this,null,function*(){return Promise.resolve(!0)})}}export{H as SysEventDBSrc};
