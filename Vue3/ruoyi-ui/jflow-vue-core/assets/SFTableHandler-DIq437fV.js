import{UAC as o}from"./UAC-CJnUDkUl.js";import{Map as i}from"./Map-CLwG4W0y.js";import{EntityNoName as n,EntitiesNoName as m}from"./EntityNoName-EBlid65I.js";import{SFTableAttr as e}from"./SFTable-CcWQpMtW.js";import{SFDBSrc as p}from"./SFDBSrc-iKD5cDmp.js";import"./entry/index-BPOj_xeY-1710129341684.js";import"./vue-B0MSvQD-.js";import"./antd-VpienqVS.js";import"./Attrs-dcm49MEw.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-C5GXGwio.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-8n-EjYlj.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-pupUsr-v.js";import"./RefMethod-CMdZNb9i.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-CR_tcwpR.js";import"./EnMapExt-MUEw1q_z.js";import"./Entities-DavnJT3l.js";import"./BSEntity-BTZV6UXd.js";class s extends n{constructor(t){super("TS.FrmUI.SFTableHandler"),t&&this.setPKVal(t)}get HisUAC(){const t=new o;return t.IsDelete=!0,t.IsUpdate=!0,t}get EnMap(){const t=new i("Sys_SFTable","Handler字典表");return t.AddTBStringPK(e.No,null,"编号",!0,!0,1,200,20),t.AddTBString(e.Name,null,"名称",!0,!1,0,200,20),t.AddDDLEntities(e.FK_SFDBSrc,"local","数据源",new p,!0),t.AddDDLSysEnum(e.CodeStruct,0,"字典表类型",!0,!0,e.CodeStruct,"@0=编号名称类型@1=树结构类型"),t.AddTBString(e.SelectStatement,null,"地址",!0,!1,0,1e3,600,!0,`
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
        `),this._enMap=t,this._enMap}DoEdit(){}}class x extends m{get GetNewEntity(){return new s}constructor(){super()}}export{s as SFTableHandler,x as SFTableHandlers};
