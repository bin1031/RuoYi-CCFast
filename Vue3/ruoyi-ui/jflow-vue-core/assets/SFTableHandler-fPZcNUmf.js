import{UAC as o}from"./UAC-Bf0Kp6Qe.js";import{k as e,h as n,M as i}from"./Map-DTegMGFL.js";import{EntityNoName as s,EntitiesNoName as a}from"./EntityNoName-VgCDnIhS.js";import"./entry/index-Cd3mirsX-1713775451301.js";import"./vue-D_JyjWda.js";import"./antd-C_yzycpo.js";import"./Attrs-DIeNkkQx.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-DaPlIJbU.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D18E1nqa.js";import"./EnMapExt-BqT6MgMp.js";import"./EntityMyPK-CpIVflHZ.js";import"./Entities-CpXplQzw.js";import"./BSEntity-CuNDulLz.js";import"./Events-D9tOL1Ad.js";class m extends s{constructor(t){super("TS.FrmUI.SFTableHandler"),t&&this.setPKVal(t)}get HisUAC(){const t=new o;return t.IsDelete=!0,t.IsUpdate=!0,t}get EnMap(){const t=new i("Sys_SFTable","Handler字典表");return t.AddTBStringPK(e.No,null,"编号",!0,!0,1,200,20),t.AddTBString(e.Name,null,"名称",!0,!1,0,200,20),t.AddDDLEntities(e.FK_SFDBSrc,"local","数据源",new n,!0),t.AddDDLSysEnum(e.CodeStruct,0,"字典表类型",!0,!0,e.CodeStruct,"@0=编号名称类型@1=树结构类型"),t.AddTBString(e.SelectStatement,null,"地址",!0,!1,0,1e3,600,!0,`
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
        `),this._enMap=t,this._enMap}DoEdit(){}}class U extends a{get GetNewEntity(){return new m}constructor(){super()}}export{m as SFTableHandler,U as SFTableHandlers};
