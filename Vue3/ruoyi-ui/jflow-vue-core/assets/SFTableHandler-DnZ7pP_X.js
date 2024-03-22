import{UAC as o}from"./UAC-CQQW0w-B.js";import{Map as i}from"./Map-B3DQZdLL.js";import{EntityNoName as n,EntitiesNoName as m}from"./EntityNoName-BfU375Wb.js";import{SFTableAttr as e}from"./SFTable-C-uGSGg9.js";import{SFDBSrc as p}from"./SFDBSrc-DogFmeGs.js";import"./entry/index-B8LV66Yq-1711106914228.js";import"./vue-DQhlw3Fp.js";import"./antd-bxgYqXvL.js";import"./Attrs-BA5LgYJz.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DAH1XG6G.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-BIkSBShB.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-DeGrIgTa.js";import"./RefMethod-pkK99_Sa.js";import"./Config-B_WBn3-T.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Cc8NRwXN.js";import"./EnMapExt-25wET449.js";import"./Entities-B_wY8bsy.js";import"./BSEntity-NhA5yziU.js";class s extends n{constructor(t){super("TS.FrmUI.SFTableHandler"),t&&this.setPKVal(t)}get HisUAC(){const t=new o;return t.IsDelete=!0,t.IsUpdate=!0,t}get EnMap(){const t=new i("Sys_SFTable","Handler字典表");return t.AddTBStringPK(e.No,null,"编号",!0,!0,1,200,20),t.AddTBString(e.Name,null,"名称",!0,!1,0,200,20),t.AddDDLEntities(e.FK_SFDBSrc,"local","数据源",new p,!0),t.AddDDLSysEnum(e.CodeStruct,0,"字典表类型",!0,!0,e.CodeStruct,"@0=编号名称类型@1=树结构类型"),t.AddTBString(e.SelectStatement,null,"地址",!0,!1,0,1e3,600,!0,`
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
        `),this._enMap=t,this._enMap}DoEdit(){}}class K extends m{get GetNewEntity(){return new s}constructor(){super()}}export{s as SFTableHandler,K as SFTableHandlers};
