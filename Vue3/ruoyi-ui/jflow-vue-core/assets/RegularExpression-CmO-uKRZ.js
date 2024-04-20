var a=(n,t,s)=>new Promise((u,p)=>{var l=r=>{try{i(s.next(r))}catch(o){p(o)}},m=r=>{try{i(s.throw(r))}catch(o){p(o)}},i=r=>r.done?u(r.value):Promise.resolve(r.value).then(l,m);i((s=s.apply(n,t)).next())});import{UAC as d}from"./UAC-CtO-Z2jb.js";import{e,M as g}from"./Map-C1mETfYf.js";import{EntityMyPK as c,EntitiesMyPK as M}from"./EntityMyPK-CJBtjYGl.js";import"./entry/index-Dg1RUsML-1713602805609.js";import"./vue-D_JyjWda.js";import"./antd-CCCkxUT9.js";import"./Attrs-CcdPU7qp.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-FvxxhqPB.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-DLF_axCP.js";import"./EnMapExt-D6goHrh-.js";import"./EntityNoName-B1jB5WXN.js";import"./Entities-Cernt-Oe.js";import"./BSEntity-BTaLRCNS.js";import"./Events-D9tOL1Ad.js";class A extends c{constructor(t){super("TS.MapExt.RegularExpression"),t&&(this.MyPK=t)}get HisUAC(){const t=new d;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){const t=new g("Sys_MapExt","正则表达式");return t.AddMyPK(),t.AddTBString(e.FK_MapData,null,"表单ID",!0,!0,0,10,100),t.AddTBString(e.AttrOfOper,null,"字段ID",!0,!0,0,10,100),t.AddTBString(e.Tag6,null,"模式名称",!0,!0,0,10,100,!0),t.AddTBString(e.Tag,null,"事件类型",!0,!0,0,10,100,!1),t.AddTBString(e.Tag1,null,"事件名称",!0,!0,0,10,100,!1),t.AddTBString(e.Tag2,null,"提示信息",!0,!1,0,10,200,!0,`
    #### 帮助
    - 当验证不通过的时，提示的信息.
    - 提示信息不要有特殊字符.
    - 比如：电话号码输入不正确.
    `),t.AddTBStringDoc(e.Doc,null,"表达式",!0,!1,!0,`
    #### 帮助
    - 输入正则表达式内容.
    - 格式: xxewssssss
    `),this._enMap=t,this._enMap}beforeInsert(){return a(this,null,function*(){return Promise.resolve(!0)})}}class F extends M{get GetNewEntity(){return new A}constructor(){super()}}export{A as RegularExpression,F as RegularExpressions};
