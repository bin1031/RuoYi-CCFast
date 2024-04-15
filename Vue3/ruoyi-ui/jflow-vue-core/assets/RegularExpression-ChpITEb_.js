var a=(i,t,s)=>new Promise((p,u)=>{var m=r=>{try{o(s.next(r))}catch(n){u(n)}},l=r=>{try{o(s.throw(r))}catch(n){u(n)}},o=r=>r.done?p(r.value):Promise.resolve(r.value).then(m,l);o((s=s.apply(i,t)).next())});import{UAC as d}from"./UAC-C7rnFDyS.js";import{e,M as g}from"./Map-DG7CJ33j.js";import{EntityMyPK as c,EntitiesMyPK as M}from"./EntityMyPK-BTNpWrZP.js";import"./entry/index-BPbEso6l-1713150479245.js";import"./vue-D_JyjWda.js";import"./antd-7b27jOKk.js";import"./Attrs-CcIn2p-a.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DrcXN9Uj.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-DOusMqy6.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-6XSs2Vfb.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D8AjsWgR.js";import"./EnMapExt-D0WXSP1-.js";import"./EntityNoName-C1d3eDmu.js";import"./Entities-CpY6kRvo.js";import"./BSEntity-tVmykP0k.js";import"./Events-D9tOL1Ad.js";class A extends c{constructor(t){super("TS.MapExt.RegularExpression"),t&&(this.MyPK=t)}get HisUAC(){const t=new d;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){const t=new g("Sys_MapExt","正则表达式");return t.AddMyPK(),t.AddTBString(e.FK_MapData,null,"表单ID",!0,!0,0,10,100),t.AddTBString(e.AttrOfOper,null,"字段ID",!0,!0,0,10,100),t.AddTBString(e.Tag6,null,"模式名称",!0,!0,0,10,100,!0),t.AddTBString(e.Tag,null,"事件类型",!0,!0,0,10,100,!1),t.AddTBString(e.Tag1,null,"事件名称",!0,!0,0,10,100,!1),t.AddTBString(e.Tag2,null,"提示信息",!0,!1,0,10,200,!0,`
    #### 帮助
    - 当验证不通过的时，提示的信息.
    - 提示信息不要有特殊字符.
    - 比如：电话号码输入不正确.
    `),t.AddTBStringDoc(e.Doc,null,"表达式",!0,!1,!0,`
    #### 帮助
    - 输入正则表达式内容.
    - 格式: xxewssssss
    `),this._enMap=t,this._enMap}beforeInsert(){return a(this,null,function*(){return Promise.resolve(!0)})}}class q extends M{get GetNewEntity(){return new A}constructor(){super()}}export{A as RegularExpression,q as RegularExpressions};
