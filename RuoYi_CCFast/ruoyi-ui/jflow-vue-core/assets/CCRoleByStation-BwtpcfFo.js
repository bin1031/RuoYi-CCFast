import{Vi as e,ZP as t,bF as n,cP as r,iP as i}from"./mobile-app-CtoiDAbU.js";var a=class extends i{constructor(e){super(`TS.AttrNode.CCRoleByStation`),e&&(this.MyPK=e)}get HisUAC(){let e=new n;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){let n=new r(`WF_CCRole`,`按角色抄送`);return n.AddMyPK(),n.AddTBString(e.FlowNo,null,`流程编号`,!1,!1,0,10,50,!0),n.AddDDLSysEnum(e.CCStaWay,0,`角色计算规则`,!0,!0,e.CCStaWay,`
     @0=仅按角色计算
     @1=按角色智能计算(当前节点)
     @2=按角色智能计算(发送到节点)
     @3=按角色与部门的交集
     @4=按直线上级部门找角色下的人员(当前节点)
     @5=按直线上级部门找角色下的人员(接受节点)
     `),n.AddTBStringDoc(e.EnIDs,null,`角色`,!0,!1,!0),n.SetPopGroupList(e.EnIDs,t.srcStationTypes,t.srcStations,!0),n.AddTBStringDoc(e.Tag2,null,`部门`,!0,!1,!0,`只有选择按角色与部门的交集时配置部门信息`),n.SetPopTree(e.Tag2,t.srcDepts,t.srcDeptRoot,!0,`300px`,`500px`,`选择部门`,`icon-people`),n.AddTBAtParas(),this._enMap=n,this._enMap}};export{a as CCRoleByStation};