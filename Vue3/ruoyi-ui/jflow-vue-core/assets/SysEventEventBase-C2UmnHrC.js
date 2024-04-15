var p=(s,r,e)=>new Promise((a,m)=>{var u=t=>{try{i(e.next(t))}catch(n){m(n)}},l=t=>{try{i(e.throw(t))}catch(n){m(n)}},i=t=>t.done?a(t.value):Promise.resolve(t.value).then(u,l);i((e=e.apply(s,r)).next())});import{UAC as c}from"./UAC-C7rnFDyS.js";import{M as d}from"./Map-DG7CJ33j.js";import{EntityMyPK as D}from"./EntityMyPK-BTNpWrZP.js";import{SysEventAttr as o}from"./SysEvent-Bf3TCncb.js";import"./entry/index-BPbEso6l-1713150479245.js";import"./vue-D_JyjWda.js";import"./antd-7b27jOKk.js";import"./Attrs-CcIn2p-a.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DrcXN9Uj.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-DOusMqy6.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-6XSs2Vfb.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D8AjsWgR.js";import"./EnMapExt-D0WXSP1-.js";import"./EntityNoName-C1d3eDmu.js";import"./Entities-CpY6kRvo.js";import"./BSEntity-tVmykP0k.js";import"./Events-D9tOL1Ad.js";class H extends D{constructor(r){super("TS.Sys.SysEventEventBase"),r&&(this.MyPK=r)}get HisUAC(){const r=new c;return r.IsDelete=!0,r.IsUpdate=!0,r.IsInsert=!0,r}get EnMap(){const r=new d("Sys_FrmEvent","事件基类");return r.AddMyPK(),r.AddTBString(o.RefPKVal,null,"关键值",!1,!1,0,100,10),r.AddTBString(o.EventDoType,null,"执行标记",!0,!0,0,100,100),r.AddTBString(o.EventDoTypeT,null,"执行标记",!0,!0,0,100,100),r.AddTBStringDoc(o.DoDoc,null,"事件基类",!0,!0,!0,`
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
    `),r.AddTBAtParas(4e3),this._enMap=r,this._enMap}beforeInsert(){return p(this,null,function*(){return Promise.resolve(!0)})}beforeUpdateInsertAction(){return p(this,null,function*(){return Promise.resolve(!0)})}}export{H as SysEventEventBase};
