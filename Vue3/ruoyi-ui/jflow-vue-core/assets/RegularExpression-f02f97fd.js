var l=(n,t,s)=>new Promise((u,o)=>{var p=r=>{try{a(s.next(r))}catch(i){o(i)}},d=r=>{try{a(s.throw(r))}catch(i){o(i)}},a=r=>r.done?u(r.value):Promise.resolve(r.value).then(p,d);a((s=s.apply(n,t)).next())});import{d3 as g,d4 as c,as as M,cL as A}from"./index-68beeb37.js";import{M as e}from"./MapExt-1de51b77.js";import"./MapAttr-b9cf931d.js";import"./Events-141c34ea.js";import"./SFTable-39daafd0.js";import"./SFDBSrc-b5a81cac.js";import"./BSEntity-04e1e554.js";class T extends g{constructor(t){super("TS.MapExt.RegularExpression"),t&&(this.MyPK=t)}get HisUAC(){const t=new M;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){const t=new A("Sys_MapExt","正则表达式");t.AddMyPK(),t.AddTBString(e.FK_MapData,null,"表单ID",!0,!0,0,10,100),t.AddTBString(e.AttrOfOper,null,"字段ID",!0,!0,0,10,100),t.AddTBString(e.Tag6,null,"模式名称",!0,!0,0,10,100,!0),t.AddTBString(e.Tag,null,"事件类型",!0,!0,0,10,100,!1),t.AddTBString(e.Tag1,null,"事件名称",!0,!0,0,10,100,!1);const s=`
    #### 帮助
    - 当验证不通过的时，提示的信息.
    - 提示信息不要有特殊字符.
    - 比如：电话号码输入不正确.
    `;t.AddTBString(e.Tag2,null,"提示信息",!0,!1,0,10,200,!0,s);const u=`
    #### 帮助
    - 输入正则表达式内容.
    - 格式: xxewssssss
    `;return t.AddTBStringDoc(e.Doc,null,"表达式",!0,!1,!0,u),this._enMap=t,this._enMap}beforeInsert(){return l(this,null,function*(){return!0})}}class D extends c{get GetNewEntity(){return new T}constructor(){super()}}export{T as RegularExpression,D as RegularExpressions};
