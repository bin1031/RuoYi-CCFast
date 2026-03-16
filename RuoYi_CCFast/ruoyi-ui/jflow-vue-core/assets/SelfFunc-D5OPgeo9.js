import{SM as e,VT as t,_j as n,yj as r}from"./mobile-app-B7PGQM-Z.js";var i=class extends n{constructor(e){super(`TS.MapExt.SelfFunc`),e&&(this.MyPK=e)}get HisUAC(){let t=new e;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){let e=new r(`Sys_MapExt`,`函数体`);return e.AddMyPK(),e.AddTBString(t.FK_MapData,null,`表单ID`,!0,!0,0,10,100),e.AddTBString(t.AttrOfOper,null,`字段ID`,!0,!0,0,10,100),e.AddTBString(t.Tag6,null,`模式名称`,!0,!0,0,10,100,!0),e.AddTBString(t.Tag,null,`事件类型`,!0,!0,0,10,100,!1),e.AddTBString(t.Tag1,null,`事件名称`,!0,!0,0,10,100,!1),e.AddTBStringDoc(t.Doc,null,`JS函数体`,!0,!1,!0,`
    #### 帮助
    - 输入正则表达式内容.
    - 格式: xxewssssss
    `),this._enMap=e,this._enMap}async beforeInsert(){return Promise.resolve(!0)}};export{i as SelfFunc};