var o=(u,e,r)=>new Promise((d,l)=>{var i=t=>{try{s(r.next(t))}catch(a){l(a)}},c=t=>{try{s(r.throw(t))}catch(a){l(a)}},s=t=>t.done?d(t.value):Promise.resolve(t.value).then(i,c);s((r=r.apply(u,e)).next())});import{d3 as p,as as D,cL as S}from"./index-68beeb37.js";import{SysEventAttr as n}from"./SysEvent-a3d35760.js";class A extends p{constructor(e){super("TS.Sys.SysEventURL"),e&&(this.MyPK=e)}get HisUAC(){const e=new D;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new S("Sys_FrmEvent","服务事件");e.AddMyPK(),e.AddTBString(n.RefPKVal,null,"关键值",!1,!1,0,100,10),e.AddTBString(n.EventID,null,"事件标记",!0,!0,0,100,150),e.AddTBString(n.EventName,null,"事件名称",!0,!0,0,100,150),e.AddTBString(n.EventDoType,null,"执行标记",!1,!1,0,100,100),e.AddTBString(n.EventDoTypeT,null,"执行标记",!0,!0,0,100,100);const r=`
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
    `;return e.AddTBStringDoc(n.DoDoc,null,"URL/WebServices",!0,!1,!0,r),e.AddTBAtParas(4e3),this._enMap=e,this._enMap}beforeInsert(){return o(this,null,function*(){return!0})}beforeUpdateInsertAction(){return o(this,null,function*(){return!0})}}export{A as SysEventURL};
