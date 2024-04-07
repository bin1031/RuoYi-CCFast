var s=(p,e,t)=>new Promise((u,m)=>{var a=r=>{try{n(t.next(r))}catch(i){m(i)}},l=r=>{try{n(t.throw(r))}catch(i){m(i)}},n=r=>r.done?u(r.value):Promise.resolve(r.value).then(a,l);n((t=t.apply(p,e)).next())});import{UAC as c}from"./UAC-DLBlKWjS.js";import{Map as d}from"./Map-BkyVcPMS.js";import{EntityMyPK as D}from"./EntityMyPK-D0wMUuTS.js";import{SysEventAttr as o}from"./SysEvent-CX6vS6P8.js";import"./entry/index-BvRMAq0p-1712492094059.js";import"./vue-D_JyjWda.js";import"./antd-DOCjsV4W.js";import"./Attrs-W9NDTQLV.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DpTs4Ny-.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-N-n8JtmH.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-DYBneIdb.js";import"./RefMethod-D-Xns3Pa.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Dka5PQlu.js";import"./EnMapExt-BT0shwX0.js";import"./Entities-4-e8iIgz.js";class w extends D{constructor(e){super("TS.Sys.SysEventEventBase"),e&&(this.MyPK=e)}get HisUAC(){const e=new c;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new d("Sys_FrmEvent","事件基类");return e.AddMyPK(),e.AddTBString(o.RefPKVal,null,"关键值",!1,!1,0,100,10),e.AddTBString(o.EventDoType,null,"执行标记",!0,!0,0,100,100),e.AddTBString(o.EventDoTypeT,null,"执行标记",!0,!0,0,100,100),e.AddTBStringDoc(o.DoDoc,null,"事件基类",!0,!0,!0,`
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
