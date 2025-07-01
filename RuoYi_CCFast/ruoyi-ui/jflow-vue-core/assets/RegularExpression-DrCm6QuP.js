var o=(n,t,s)=>new Promise((i,l)=>{var p=e=>{try{u(s.next(e))}catch(a){l(a)}},d=e=>{try{u(s.throw(e))}catch(a){l(a)}},u=e=>e.done?i(e.value):Promise.resolve(e.value).then(p,d);u((s=s.apply(n,t)).next())});import{o as g,U as c,j as A,n as M}from"./entry/index-Br7ZFFRK-1751329685562.js";import{a as r}from"./MapExt-BrdOk0Xb.js";import"./vue-BGZ6ssbR.js";import"./antd-rNwP4Z5g.js";class T extends g{constructor(t){super("TS.MapExt.RegularExpression"),t&&(this.MyPK=t)}get HisUAC(){const t=new c;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){const t=new A("Sys_MapExt","正则表达式");return t.AddMyPK(),t.AddTBString(r.FK_MapData,null,"表单ID",!0,!0,0,10,100),t.AddTBString(r.AttrOfOper,null,"字段ID",!0,!0,0,10,100),t.AddTBString(r.Tag6,null,"模式名称",!0,!0,0,10,100,!0),t.AddTBString(r.Tag,null,"事件类型",!0,!0,0,10,100,!1),t.AddTBString(r.Tag1,null,"事件名称",!0,!0,0,10,100,!1),t.AddTBString(r.Tag2,null,"提示信息",!0,!1,0,100,200,!0,`
    #### 帮助
    - 当验证不通过的时，提示的信息.
    - 提示信息不要有特殊字符.
    - 比如：电话号码输入不正确.
    `),t.AddTBStringDoc(r.Doc,null,"表达式",!0,!1,!0,`
    #### 帮助
    - 输入正则表达式内容.
    - 格式: xxewssssss
    `),this._enMap=t,this._enMap}beforeInsert(){return o(this,null,function*(){return Promise.resolve(!0)})}}class y extends M{get GetNewEntity(){return new T}constructor(){super()}}export{T as RegularExpression,y as RegularExpressions};
