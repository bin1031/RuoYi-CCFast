var p=Object.defineProperty;var m=(o,r,t)=>r in o?p(o,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[r]=t;var e=(o,r,t)=>(m(o,typeof r!="symbol"?r+"":r,t),t);import{UAC as s}from"./UAC-BKWMK1_Q.js";import{Map as a}from"./Map-CxAiKTAd.js";import{EntityMyPK as n}from"./EntityMyPK-DjObvKaj.js";import{a as i}from"./MapExt-B0932w4C.js";import{SFDBSrc as l}from"./SFDBSrc-CDcY4riA.js";import"./entry/index-C7Nxf_nc-1712545174056.js";import"./vue-D_JyjWda.js";import"./antd-DOCjsV4W.js";import"./Attrs-DwYWfaos.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DLHOqlKk.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-CB2hVmIm.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-C9c3Ls-H.js";import"./RefMethod-DV_grMzs.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-fotiapvE.js";import"./EnMapExt-_2iDRNkm.js";import"./Entities-CWTuYybL.js";import"./MapAttr-By9RhnnK.js";import"./Events-D9tOL1Ad.js";import"./SFTable-5u9VD-RD.js";import"./EntityNoName-BQlRc5nK.js";import"./BSEntity-CrY6xuqO.js";class b extends n{constructor(t){super("TS.MapExt.PageLoadFull");e(this,"Desc0",`
  #### 执行内容
   - 首先要选择数据源,根据数据源填写执行内容.
   - 执行内容后返回的是数据源，对数据源要要求是一行一列数据.
  #### SQL格式
   - SQL填写帮助.
   - 必须返回一行数据的 SQL或者数据源.
   - 返回的列名要与字段名进行对应，如果匹配的不管控件类型系统就会自动赋值。
   - 实例： SELECT Name as MingCheng, Tel as DianHua, Email FROM WF_EMP WHERE No='@WebUser.No'
   - @WebUser.No 系统约定的标记。
   - @WorkID 替换流程中的数据
  #### URL格式
   - 必须返回一行数据的的json格式的数据源。
   - 返回的列名要与字段名进行对应，如果匹配的不管控件类型系统就会自动赋值。
   - 实例： /App/Handler.ashx?DoType=EmpFull&Key=@Key
   - @Key 就是指选择的主键. 是系统约定的标记。
  `);e(this,"Desc1",`
  #### 帮助
   - 该选项可以为空,弹出框确定后执行的JS，可以直接写方法名或者方法()。
   - 用户数据返回填充后，对数据的处理。
   `);t&&(this.MyPK=t)}get HisUAC(){const t=new s;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){const t=new a("Sys_MapExt","装载填充主表");return t.AddGroupAttr("填充主表"),t.AddMyPK(),t.AddDDLEntities(i.FK_DBSrc,"local","数据源",new l,!0,null,!1),t.AddTBStringDoc(i.Doc,null,"执行内容",!0,!1,!0,this.Desc0),t.AddTBStringDoc(i.Tag2,null,"确定后执行的JS",!0,!1,!0,this.Desc1),this._enMap=t,this._enMap}}export{b as PageLoadFull};
