import{EN as e,XN as t,YN as n,bF as r,cP as i,kN as a}from"./mobile-app-CtoiDAbU.js";var o=class extends t{constructor(e){super(`TS.FrmUI.SFTableHandler`),e&&this.setPKVal(e)}get HisUAC(){let e=new r;return e.IsDelete=!0,e.IsUpdate=!0,e}get EnMap(){let t=new i(`Sys_SFTable`,`Handler字典表`);return t.AddTBStringPK(e.No,null,`编号`,!0,!0,1,200,20),t.AddTBString(e.Name,null,`名称`,!0,!1,0,200,20),t.AddDDLEntities(e.FK_SFDBSrc,`local`,`数据源`,new a,!0),t.AddDDLSysEnum(e.CodeStruct,0,`字典表类型`,!0,!0,e.CodeStruct,`@0=编号名称类型@1=树结构类型`),t.AddTBString(e.SelectStatement,null,`地址`,!0,!1,0,1e3,600,!0,`
        #### 帮助
         -  WebAPI的输入格式：@WebApiHost/DataUser/GetEmps?id=51184
         - 此处只支持用户定义好的内置参数，比如：id=51184
        #### 其它
        - 访问ccfrom提供的内置的handler,开发人员进行重写返回数据.
        - 表单在运行的时候,通过访问这个服务，携带设置的参数，解析返回的数据，展现在表单的控件上.
        `),t.AddTBString(e.RootVal,null,`根节点值`,!0,!1,0,1e3,600,!0,` 
        #### 帮助
        - 对树形结构的字段有效.
        - 根目录的parentNo数据.
        `),this._enMap=t,this._enMap}DoEdit(){}},s=class extends n{get GetNewEntity(){return new o}constructor(){super()}};export{o as SFTableHandler,s as SFTableHandlers};