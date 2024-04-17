var s=(p,r,o)=>new Promise((u,m)=>{var a=e=>{try{i(o.next(e))}catch(n){m(n)}},l=e=>{try{i(o.throw(e))}catch(n){m(n)}},i=e=>e.done?u(e.value):Promise.resolve(e.value).then(a,l);i((o=o.apply(p,r)).next())});import{UAC as d}from"./UAC-CDxo8lnT.js";import{M as c}from"./Map-R7LKWN_C.js";import{EntityMyPK as D}from"./EntityMyPK-DhpZMrPv.js";import{SysEventAttr as t}from"./SysEvent-zYzvbfLP.js";import"./entry/index-CQmH7rRW-1713343369009.js";import"./vue-D_JyjWda.js";import"./antd-CCCkxUT9.js";import"./Attrs-BfoAXiGu.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-D4WUbkqR.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-Dz9IKQHU.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-CewCwZkY.js";import"./Attr-BHMeXQ49.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-5S60Bf7R.js";import"./EnMapExt-CUbHpOJ7.js";import"./EntityNoName-Dlr8WPKc.js";import"./Entities-Dh922teF.js";import"./BSEntity-BP3vbkx3.js";import"./Events-D9tOL1Ad.js";class C extends D{constructor(r){super("TS.Sys.SysEventURL"),r&&(this.MyPK=r)}get HisUAC(){const r=new d;return r.IsDelete=!0,r.IsUpdate=!0,r.IsInsert=!0,r}get EnMap(){const r=new c("Sys_FrmEvent","服务事件");return r.AddMyPK(),r.AddTBString(t.RefPKVal,null,"关键值",!1,!1,0,100,10),r.AddTBString(t.EventID,null,"事件标记",!0,!0,0,100,150),r.AddTBString(t.EventName,null,"事件名称",!0,!0,0,100,150),r.AddTBString(t.EventDoType,null,"执行标记",!1,!1,0,100,100),r.AddTBString(t.EventDoTypeT,null,"执行标记",!0,!0,0,100,100),r.AddTBStringDoc(t.DoDoc,null,"URL/WebServices",!0,!1,!0,`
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
    `),r.AddTBAtParas(4e3),this._enMap=r,this._enMap}beforeInsert(){return s(this,null,function*(){return Promise.resolve(!0)})}beforeUpdateInsertAction(){return s(this,null,function*(){return Promise.resolve(!0)})}}export{C as SysEventURL};
