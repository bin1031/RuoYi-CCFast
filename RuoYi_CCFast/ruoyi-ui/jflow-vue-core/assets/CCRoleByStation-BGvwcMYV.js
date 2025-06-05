import{n as o,U as s,i as p,K as e}from"./entry/index-BYomc_Fl-1749084528906.js";import{CCRoleAttr as r}from"./CCRole-d5VYxGz5.js";import"./vue-DEq9IAYv.js";import"./antd-KleDYVtK.js";import"./DBAccess-rs0SUkLF.js";import"./SFTable-Tn99I9ym.js";import"./SFDBSrc-W835P7Ex.js";import"./SFPara-fwfsBtAu.js";import"./SFColumn-BJFOoRkU.js";import"./DataBankBase-Cb4k_geI.js";import"./MapAttr-D8CQNjNz.js";import"./Events-D9tOL1Ad.js";import"./form-pA-UwV0J.js";import"./GloDBSrcHelper-By3LKfe3.js";class g extends o{constructor(t){super("TS.MapExt.CCRoleByStation"),t&&(this.MyPK=t)}get HisUAC(){const t=new s;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!1,t}get EnMap(){const t=new p("WF_CCRole","按角色抄送");return t.AddMyPK(),t.AddTBString(r.FlowNo,null,"流程编号",!1,!1,0,10,50,!0),t.AddDDLSysEnum(r.CCStaWay,0,"角色计算规则",!0,!0,r.CCStaWay,`
     @0=仅按角色计算
     @1=按角色智能计算(当前节点)
     @2=按角色智能计算(发送到节点)
     @3=按角色与部门的交集
     @4=按直线上级部门找角色下的人员(当前节点)
     @5=按直线上级部门找角色下的人员(接受节点)
     `),t.AddTBStringDoc(r.EnIDs,null,"角色",!0,!1,!0),t.SetPopGroupList(r.EnIDs,e.srcStationTypes,e.srcStations,!0),t.AddTBStringDoc(r.Tag2,null,"部门",!0,!1,!0,"只有选择按角色与部门的交集时配置部门信息"),t.SetPopTree(r.Tag2,e.srcDepts,e.srcDeptRoot,!0,"300px","500px","选择部门","icon-people"),t.AddTBAtParas(),this._enMap=t,this._enMap}}export{g as CCRoleByStation};
