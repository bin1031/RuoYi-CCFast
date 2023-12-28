var u=(a,e,n)=>new Promise((d,l)=>{var i=t=>{try{s(n.next(t))}catch(o){l(o)}},D=t=>{try{s(n.throw(t))}catch(o){l(o)}},s=t=>t.done?d(t.value):Promise.resolve(t.value).then(i,D);s((n=n.apply(a,e)).next())});import{d3 as c,as as S,cL as p}from"./index-68beeb37.js";import{SFDBSrc as E}from"./SFDBSrc-b5a81cac.js";import{SysEventAttr as r}from"./SysEvent-a3d35760.js";import"./BSEntity-04e1e554.js";class B extends c{constructor(e){super("TS.Sys.SysEventDBSrc"),e&&(this.MyPK=e)}get HisUAC(){const e=new S;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new p("Sys_FrmEvent","数据源事件");e.AddMyPK(),e.AddTBString(r.RefPKVal,null,"关键值",!1,!1,0,100,10),e.AddTBString(r.FK_Event,null,"事件ID",!0,!0,0,100,150),e.AddTBString(r.FK_EventT,null,"事件名称",!0,!0,0,100,150),e.AddTBString(r.EventDoType,null,"执行ID",!0,!0,0,100,100),e.AddTBString(r.EventDoTypeT,null,"执行标记",!0,!0,0,100,100),e.AddDDLEntities(r.FK_DBSrc,"local","数据源",new E,!0,null,!1);const n=`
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
    `;return e.AddTBStringDoc(r.DoDoc,null,"SQL/存储过程",!0,!1,!0,n),e.AddTBAtParas(4e3),this._enMap=e,this._enMap}beforeInsert(){return u(this,null,function*(){return!0})}beforeUpdateInsertAction(){return u(this,null,function*(){return!0})}}export{B as SysEventDBSrc};
