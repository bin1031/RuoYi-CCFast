import{UAC as o}from"./UAC-CDxo8lnT.js";import{k as e,h as i,M as n}from"./Map-R7LKWN_C.js";import{EntityNoName as s,EntitiesNoName as m}from"./EntityNoName-Dlr8WPKc.js";import"./entry/index-CQmH7rRW-1713343369009.js";import"./vue-D_JyjWda.js";import"./antd-CCCkxUT9.js";import"./Attrs-BfoAXiGu.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-D4WUbkqR.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-Dz9IKQHU.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-CewCwZkY.js";import"./Attr-BHMeXQ49.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-5S60Bf7R.js";import"./EnMapExt-CUbHpOJ7.js";import"./EntityMyPK-DhpZMrPv.js";import"./Entities-Dh922teF.js";import"./BSEntity-BP3vbkx3.js";import"./Events-D9tOL1Ad.js";class p extends s{constructor(t){super("TS.FrmUI.SFTableHandler"),t&&this.setPKVal(t)}get HisUAC(){const t=new o;return t.IsDelete=!0,t.IsUpdate=!0,t}get EnMap(){const t=new n("Sys_SFTable","Handler字典表");return t.AddTBStringPK(e.No,null,"编号",!0,!0,1,200,20),t.AddTBString(e.Name,null,"名称",!0,!1,0,200,20),t.AddDDLEntities(e.FK_SFDBSrc,"local","数据源",new i,!0),t.AddDDLSysEnum(e.CodeStruct,0,"字典表类型",!0,!0,e.CodeStruct,"@0=编号名称类型@1=树结构类型"),t.AddTBString(e.SelectStatement,null,"地址",!0,!1,0,1e3,600,!0,`
        #### 帮助
         -  WebAPI的输入格式：@WebApiHost/DataUser/GetEmps?id=51184
         - 此处只支持用户定义好的固定参数，比如：id=51184
        #### 其它
        - 访问ccfrom提供的内置的handler,开发人员进行重写返回数据.
        - 表单在运行的时候,通过访问这个服务，携带设置的参数，解析返回的数据，展现在表单的控件上.
        `),t.AddTBString(e.RootVal,null,"根节点值",!0,!1,0,1e3,600,!0,` 
        #### 帮助
        - 对树形结构的字段有效.
        - 根目录的parentNo数据.
        `),this._enMap=t,this._enMap}DoEdit(){}}class K extends m{get GetNewEntity(){return new p}constructor(){super()}}export{p as SFTableHandler,K as SFTableHandlers};
