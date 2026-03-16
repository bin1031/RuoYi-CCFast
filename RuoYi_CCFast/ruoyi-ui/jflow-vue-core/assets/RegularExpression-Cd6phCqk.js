import{SM as e,VT as t,_j as n,gj as r,yj as i}from"./mobile-app-B7PGQM-Z.js";var a=class extends n{constructor(e){super(`TS.MapExt.RegularExpression`),e&&(this.MyPK=e)}get HisUAC(){let t=new e;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){let e=new i(`Sys_MapExt`,`正则表达式`);return e.AddMyPK(),e.AddTBString(t.FK_MapData,null,`表单ID`,!0,!0,0,10,100),e.AddTBString(t.AttrOfOper,null,`字段ID`,!0,!0,0,10,100),e.AddTBString(t.Tag6,null,`模式名称`,!0,!0,0,10,100,!0),e.AddTBString(t.Tag,null,`事件类型`,!0,!0,0,10,100,!1),e.AddTBString(t.Tag1,null,`事件名称`,!0,!0,0,10,100,!1),e.AddTBString(t.Tag2,null,`提示信息`,!0,!1,0,100,200,!0,`
    #### 帮助
    - 当验证不通过的时，提示的信息.
    - 提示信息不要有特殊字符.
    - 比如：电话号码输入不正确.
    `),e.AddTBStringDoc(t.Doc,null,`表达式`,!0,!1,!0,`
    #### 帮助
    - 输入正则表达式内容.
    - 格式: xxewssssss
    `),this._enMap=e,this._enMap}async beforeInsert(){return Promise.resolve(!0)}},o=class extends r{get GetNewEntity(){return new a}constructor(){super()}};export{a as RegularExpression,o as RegularExpressions};