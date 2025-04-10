import{U as s,f as n}from"./entry/index-niFhzabF-1744277898813.js";import{EntityNodeID as o,EntitiesNodeID as a}from"./EntityNodeID-DeyivsGB.js";import{NodeAttr as t}from"./Node-B78V1cMK.js";import"./vue-B6GVRDGm.js";import"./antd-HF0yLngh.js";class d extends o{constructor(e){super("TS.WF.NodeAccepter"),e&&(this.NodeID=e)}get HisUAC(){const e=new s;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new n("WF_Node","接受人规则");return e.AddTBIntPK("NodeID",0,"节点ID",!0),e.AddTBString(t.Name,null,"名称",!0,!0,0,200,200),e.AddTBString(t.FK_Flow,null,"流程编号",!1,!1,0,5,50),e.AddDDLSysEnum(t.DeliveryWay,0,"接受人规则",!0,!0,"DeliveryWayExt",`@0=按角色智能计算
    @14=仅按绑定的角色计算
    @3=按绑定的人员计算@4=自由选择(海选)@9=按绑定的角色与部门交集计算
    @11=按指定节点的人员角色计算
    @16=按绑定部门计算，该部门一人处理标识该工作结束(子线程)`,"",!1,100),e.AddTBString(t.DeliveryParas,null,"参数",!0,!0,0,5,50),this._enMap=e,this._enMap}}class A extends a{get GetNewEntity(){return new d}constructor(){super()}}export{d as NodeAccepter,A as NodeAccepters};
