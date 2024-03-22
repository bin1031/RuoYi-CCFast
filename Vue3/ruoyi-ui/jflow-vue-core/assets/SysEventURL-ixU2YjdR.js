var s=(p,e,o)=>new Promise((u,m)=>{var l=r=>{try{n(o.next(r))}catch(i){m(i)}},a=r=>{try{n(o.throw(r))}catch(i){m(i)}},n=r=>r.done?u(r.value):Promise.resolve(r.value).then(l,a);n((o=o.apply(p,e)).next())});import{UAC as d}from"./UAC-CQQW0w-B.js";import{Map as c}from"./Map-B3DQZdLL.js";import{EntityMyPK as D}from"./EntityMyPK-mZ7_lwI_.js";import{SysEventAttr as t}from"./SysEvent-DZMbma8h.js";import"./entry/index-B8LV66Yq-1711106914228.js";import"./vue-DQhlw3Fp.js";import"./antd-bxgYqXvL.js";import"./Attrs-BA5LgYJz.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DAH1XG6G.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-BIkSBShB.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-DeGrIgTa.js";import"./RefMethod-pkK99_Sa.js";import"./Config-B_WBn3-T.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Cc8NRwXN.js";import"./EnMapExt-25wET449.js";import"./Entities-B_wY8bsy.js";class X extends D{constructor(e){super("TS.Sys.SysEventURL"),e&&(this.MyPK=e)}get HisUAC(){const e=new d;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new c("Sys_FrmEvent","服务事件");return e.AddMyPK(),e.AddTBString(t.RefPKVal,null,"关键值",!1,!1,0,100,10),e.AddTBString(t.EventID,null,"事件标记",!0,!0,0,100,150),e.AddTBString(t.EventName,null,"事件名称",!0,!0,0,100,150),e.AddTBString(t.EventDoType,null,"执行标记",!1,!1,0,100,100),e.AddTBString(t.EventDoTypeT,null,"执行标记",!0,!0,0,100,100),e.AddTBStringDoc(t.DoDoc,null,"URL/WebServices",!0,!1,!0,`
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
    `),e.AddTBAtParas(4e3),this._enMap=e,this._enMap}beforeInsert(){return s(this,null,function*(){return Promise.resolve(!0)})}beforeUpdateInsertAction(){return s(this,null,function*(){return Promise.resolve(!0)})}}export{X as SysEventURL};
