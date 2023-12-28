import{d3 as r,eX as s,as as n,cL as o}from"./index-68beeb37.js";import{CCRoleAttr as e}from"./CCRole-67dff94d.js";class p extends r{constructor(t){super("TS.MapExt.CCRoleByStation"),t&&(this.MyPK=t)}get HisUAC(){const t=new n;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!1,t}get EnMap(){const t=new o("WF_CCRole","按角色抄送");t.AddMyPK();const a=`
     @0=仅按角色计算
     @1=按角色智能计算(当前节点)
     @2=按角色智能计算(发送到节点)
     @3=按角色与部门的交集
     @4=按直线上级部门找角色下的人员(当前节点)
     @5=按直线上级部门找角色下的人员(接受节点)
     `;return t.AddDDLSysEnum(e.CCStaWay,0,"角色计算规则",!0,!0,e.CCStaWay,a),t.AddTBStringDoc(e.EnIDs,null,"角色",!0,!1,!0),t.SetPopGroupList(e.EnIDs,s.srcStationTypes,s.srcStations,!0),t.AddTBAtParas(),this._enMap=t,this._enMap}}export{p as CCRoleByStation};
