import{UAC as e}from"./UAC-BKWMK1_Q.js";import{Map as p}from"./Map-CxAiKTAd.js";import{EntityMyPK as i}from"./EntityMyPK-DjObvKaj.js";import{CCRoleAttr as r}from"./CCRole-DeLjiAx6.js";import{G as o}from"./DataType-DLHOqlKk.js";import"./entry/index-C7Nxf_nc-1712545174056.js";import"./vue-D_JyjWda.js";import"./antd-DOCjsV4W.js";import"./Attrs-DwYWfaos.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-C9c3Ls-H.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-CB2hVmIm.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./RefMethod-DV_grMzs.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-fotiapvE.js";import"./EnMapExt-_2iDRNkm.js";import"./Entities-CWTuYybL.js";import"./DBAccess-D6RZ6YH6.js";class G extends i{constructor(t){super("TS.MapExt.CCRoleByStation"),t&&(this.MyPK=t)}get HisUAC(){const t=new e;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!1,t}get EnMap(){const t=new p("WF_CCRole","按角色抄送");return t.AddMyPK(),t.AddDDLSysEnum(r.CCStaWay,0,"角色计算规则",!0,!0,r.CCStaWay,`
     @0=仅按角色计算
     @1=按角色智能计算(当前节点)
     @2=按角色智能计算(发送到节点)
     @3=按角色与部门的交集
     @4=按直线上级部门找角色下的人员(当前节点)
     @5=按直线上级部门找角色下的人员(接受节点)
     `),t.AddTBStringDoc(r.EnIDs,null,"角色",!0,!1,!0),t.SetPopGroupList(r.EnIDs,o.srcStationTypes,o.srcStations,!0),t.AddTBStringDoc(r.Tag2,null,"部门",!0,!1,!0,"只有选择按角色与部门的交集时配置部门信息"),t.SetPopTree(r.Tag2,o.srcDepts,o.srcDeptRoot,!0,"300px","500px","选择部门","icon-people"),t.AddTBAtParas(),this._enMap=t,this._enMap}}export{G as CCRoleByStation};
