var i=(p,e,o)=>new Promise((u,m)=>{var l=r=>{try{n(o.next(r))}catch(s){m(s)}},a=r=>{try{n(o.throw(r))}catch(s){m(s)}},n=r=>r.done?u(r.value):Promise.resolve(r.value).then(l,a);n((o=o.apply(p,e)).next())});import{UAC as D}from"./UAC-BLq0l7mQ.js";import{S as d,M as S}from"./Map-DaJJGl-W.js";import{EntityMyPK as c}from"./EntityMyPK-CjrjYcEL.js";import{SysEventAttr as t}from"./SysEvent-rND-dzze.js";import"./entry/index-BSHCvnYS-1715227668914.js";import"./vue-BELWaG5H.js";import"./antd-CNeq-Lum.js";import"./Attrs-B3EJItRE.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-5-n6SgZE.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-BCt6vpgE.js";import"./EnMapExt-DiN_7kQJ.js";import"./EntityNoName-0NWMTgM7.js";import"./Entities-CcpKESzn.js";import"./BSEntity-BjZ0MsOq.js";import"./Events-D9tOL1Ad.js";class _ extends c{constructor(e){super("TS.Sys.SysEventDBSrc"),e&&(this.MyPK=e)}get HisUAC(){const e=new D;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new S("Sys_FrmEvent","数据源事件");return e.AddMyPK(),e.AddTBString(t.RefPKVal,null,"关键值",!1,!1,0,100,10),e.AddTBString(t.EventID,null,"事件ID",!0,!0,0,100,150),e.AddTBString(t.EventName,null,"事件名称",!0,!0,0,100,150),e.AddTBString(t.EventDoType,null,"执行ID",!0,!0,0,100,100),e.AddTBString(t.EventDoTypeT,null,"执行标记",!0,!0,0,100,100),e.AddDDLEntities(t.FK_DBSrc,"local","数据源",new d,!0,null,!1),e.AddTBStringDoc(t.DoDoc,null,"SQL/存储过程",!0,!1,!0,`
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
    `),e.AddTBAtParas(4e3),this._enMap=e,this._enMap}beforeInsert(){return i(this,null,function*(){return Promise.resolve(!0)})}beforeUpdateInsertAction(){return i(this,null,function*(){return Promise.resolve(!0)})}}export{_ as SysEventDBSrc};
