var a=(u,e,r)=>new Promise((p,i)=>{var l=t=>{try{s(r.next(t))}catch(o){i(o)}},c=t=>{try{s(r.throw(t))}catch(o){i(o)}},s=t=>t.done?p(t.value):Promise.resolve(t.value).then(l,c);s((r=r.apply(u,e)).next())});import{n as d,U as D,i as E}from"./entry/index-CpK4w3HG-1748052766720.js";import{SysEventAttr as n}from"./SysEvent-Do-BIArA.js";import"./vue-DEq9IAYv.js";import"./antd-KleDYVtK.js";class v extends d{constructor(e){super("TS.Sys.SysEventEventBase"),e&&(this.MyPK=e)}get HisUAC(){const e=new D;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new E("Sys_FrmEvent","事件基类");return e.AddMyPK(),e.AddTBString(n.RefPKVal,null,"关键值",!1,!1,0,100,10),e.AddTBString(n.EventDoType,null,"执行标记",!0,!0,0,100,100),e.AddTBString(n.EventDoTypeT,null,"执行标记",!0,!0,0,100,100),e.AddTBStringDoc(n.DoDoc,null,"事件基类",!0,!0,!0,`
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
    `),e.AddTBAtParas(4e3),this._enMap=e,this._enMap}beforeInsert(){return a(this,null,function*(){return Promise.resolve(!0)})}beforeUpdateInsertAction(){return a(this,null,function*(){return Promise.resolve(!0)})}}export{v as SysEventEventBase};
