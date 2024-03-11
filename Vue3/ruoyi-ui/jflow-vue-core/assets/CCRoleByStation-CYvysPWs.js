import{UAC as e}from"./UAC-CJnUDkUl.js";import{Map as p}from"./Map-CLwG4W0y.js";import{EntityMyPK as i}from"./EntityMyPK-BnqUziEV.js";import{CCRoleAttr as r}from"./CCRole-5aGcUC9M.js";import{G as o}from"./DataType-C5GXGwio.js";import"./entry/index-BPOj_xeY-1710129341684.js";import"./vue-B0MSvQD-.js";import"./antd-VpienqVS.js";import"./Attrs-dcm49MEw.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-pupUsr-v.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-8n-EjYlj.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./RefMethod-CMdZNb9i.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-CR_tcwpR.js";import"./EnMapExt-MUEw1q_z.js";import"./Entities-DavnJT3l.js";import"./DBAccess--t_dwML8.js";class h extends i{constructor(t){super("TS.MapExt.CCRoleByStation"),t&&(this.MyPK=t)}get HisUAC(){const t=new e;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!1,t}get EnMap(){const t=new p("WF_CCRole","按角色抄送");return t.AddMyPK(),t.AddDDLSysEnum(r.CCStaWay,0,"角色计算规则",!0,!0,r.CCStaWay,`
     @0=仅按角色计算
     @1=按角色智能计算(当前节点)
     @2=按角色智能计算(发送到节点)
     @3=按角色与部门的交集
     @4=按直线上级部门找角色下的人员(当前节点)
     @5=按直线上级部门找角色下的人员(接受节点)
     `),t.AddTBStringDoc(r.EnIDs,null,"角色",!0,!1,!0),t.SetPopGroupList(r.EnIDs,o.srcStationTypes,o.srcStations,!0),t.AddTBStringDoc(r.Tag2,null,"部门",!0,!1,!0,"只有选择按角色与部门的交集时配置部门信息"),t.SetPopTree(r.Tag2,o.srcDepts,o.srcDeptRoot,!0,"300px","500px","选择部门","icon-people"),t.AddTBAtParas(),this._enMap=t,this._enMap}}export{h as CCRoleByStation};
