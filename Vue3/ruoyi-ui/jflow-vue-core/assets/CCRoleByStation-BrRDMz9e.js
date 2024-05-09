import{UAC as e}from"./UAC-BLq0l7mQ.js";import{M as p}from"./Map-DaJJGl-W.js";import{EntityMyPK as i}from"./EntityMyPK-CjrjYcEL.js";import{CCRoleAttr as r}from"./CCRole-ChSqQO9l.js";import{G as o}from"./entry/index-BSHCvnYS-1715227668914.js";import"./vue-BELWaG5H.js";import"./antd-CNeq-Lum.js";import"./Attrs-B3EJItRE.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-5-n6SgZE.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-BCt6vpgE.js";import"./EnMapExt-DiN_7kQJ.js";import"./EntityNoName-0NWMTgM7.js";import"./Entities-CcpKESzn.js";import"./BSEntity-BjZ0MsOq.js";import"./Events-D9tOL1Ad.js";import"./DBAccess-Doz6vvk5.js";class R extends i{constructor(t){super("TS.MapExt.CCRoleByStation"),t&&(this.MyPK=t)}get HisUAC(){const t=new e;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!1,t}get EnMap(){const t=new p("WF_CCRole","按角色抄送");return t.AddMyPK(),t.AddDDLSysEnum(r.CCStaWay,0,"角色计算规则",!0,!0,r.CCStaWay,`
     @0=仅按角色计算
     @1=按角色智能计算(当前节点)
     @2=按角色智能计算(发送到节点)
     @3=按角色与部门的交集
     @4=按直线上级部门找角色下的人员(当前节点)
     @5=按直线上级部门找角色下的人员(接受节点)
     `),t.AddTBStringDoc(r.EnIDs,null,"角色",!0,!1,!0),t.SetPopGroupList(r.EnIDs,o.srcStationTypes,o.srcStations,!0),t.AddTBStringDoc(r.Tag2,null,"部门",!0,!1,!0,"只有选择按角色与部门的交集时配置部门信息"),t.SetPopTree(r.Tag2,o.srcDepts,o.srcDeptRoot,!0,"300px","500px","选择部门","icon-people"),t.AddTBAtParas(),this._enMap=t,this._enMap}}export{R as CCRoleByStation};
