var i=(s,u,e)=>new Promise((m,p)=>{var E=r=>{try{o(e.next(r))}catch(n){p(n)}},B=r=>{try{o(e.throw(r))}catch(n){p(n)}},o=r=>r.done?m(r.value):Promise.resolve(r.value).then(E,B);o((e=e.apply(s,u)).next())});import{UAC as l}from"./UAC-dc6622bc.js";import{Map as D}from"./Map-b61a8645.js";import{EntityMyPK as a}from"./EntityMyPK-4a6df16d.js";import{SFDBSrc as d}from"./SFDBSrc-f0f1d570.js";import{SysEventAttr as t}from"./SysEvent-6e7a06f7.js";import"./index-4c4dabc4.js";import"./Attrs-00035ec4.js";import"./EnumLab-3cbd0812.js";import"./DataType-3ed4ce4c.js";import"./ParamUtils-cdc24dd6.js";import"./SystemConfig-63048e84.js";import"./bignumber-cf158d26.js";import"./ParamsUtils-3cbc5822.js";import"./Attr-20cc6993.js";import"./RefMethod-ee7caf91.js";import"./SearchNormal-5c7fda42.js";import"./SearchFKEnum-31a3a609.js";import"./Glo-6163fa71.js";import"./EnMapExt-8e17025c.js";import"./Entities-f8f3afcb.js";import"./EntityNoName-32b52c9b.js";import"./BSEntity-6054bffa.js";class k extends a{constructor(u){super("TS.Sys.SysEventDBSrc"),u&&(this.MyPK=u)}get HisUAC(){const u=new l;return u.IsDelete=!0,u.IsUpdate=!0,u.IsInsert=!0,u}get EnMap(){const u=new D("Sys_FrmEvent","\u6570\u636E\u6E90\u4E8B\u4EF6");u.AddMyPK(),u.AddTBString(t.RefPKVal,null,"\u5173\u952E\u503C",!1,!1,0,100,10),u.AddTBString(t.EventID,null,"\u4E8B\u4EF6ID",!0,!0,0,100,150),u.AddTBString(t.EventName,null,"\u4E8B\u4EF6\u540D\u79F0",!0,!0,0,100,150),u.AddTBString(t.EventDoType,null,"\u6267\u884CID",!0,!0,0,100,100),u.AddTBString(t.EventDoTypeT,null,"\u6267\u884C\u6807\u8BB0",!0,!0,0,100,100),u.AddDDLEntities(t.FK_DBSrc,"local","\u6570\u636E\u6E90",new d,!0,null,!1);const e=`
    #### \u5E2E\u52A9
    - \u8BF7\u586B\u5199SQL\u6216\u8005\u5B58\u50A8\u8FC7\u7A0B
    - \u652F\u6301ccbpm\u8868\u8FBE\u5F0F.
    #### SQL\u7684demo.
    - \u652F\u6301ccbpm\u8868\u8FBE\u5F0F.
    - UPDATE MyTable SET XXX='@QingJiaTianshu', DoWorkerID='@WebUser.No', 
        DoWorkerName='@WebUser.Name', DoWorkerDept='@WebUser.DeptNo',
       WHERE xxxx=@WorkID
    #### \u5B58\u50A8\u8FC7\u7A0BDEMO
    - @yln \u5B8C\u5584.
    - \u6267\u884C\u7684\u7ED3\u679C\u8FD4\u56DEstring\u7C7B\u578B\u7684\u6570\u636E\uFF0C\u5982\u679C
    `;return u.AddTBStringDoc(t.DoDoc,null,"SQL/\u5B58\u50A8\u8FC7\u7A0B",!0,!1,!0,e),u.AddTBAtParas(4e3),this._enMap=u,this._enMap}beforeInsert(){return i(this,null,function*(){return Promise.resolve(!0)})}beforeUpdateInsertAction(){return i(this,null,function*(){return Promise.resolve(!0)})}}export{k as SysEventDBSrc};
