import{bF as e,cP as t,hD as n,iP as r}from"./mobile-app-CtoiDAbU.js";var i=class extends r{constructor(e){super(`TS.MapExt.SelfFunc`),e&&(this.MyPK=e)}get HisUAC(){let t=new e;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){let e=new t(`Sys_MapExt`,`函数体`);return e.AddMyPK(),e.AddTBString(n.FK_MapData,null,`表单ID`,!0,!0,0,10,100),e.AddTBString(n.AttrOfOper,null,`字段ID`,!0,!0,0,10,100),e.AddTBString(n.Tag6,null,`模式名称`,!0,!0,0,10,100,!0),e.AddTBString(n.Tag,null,`事件类型`,!0,!0,0,10,100,!1),e.AddTBString(n.Tag1,null,`事件名称`,!0,!0,0,10,100,!1),e.AddTBStringDoc(n.Doc,null,`JS函数体`,!0,!1,!0,`
    #### 帮助
    - 输入正则表达式内容.
    - 格式: xxewssssss
    `),this._enMap=e,this._enMap}async beforeInsert(){return Promise.resolve(!0)}};export{i as SelfFunc};