var m=Object.defineProperty;var o=(e,r,t)=>r in e?m(e,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[r]=t;var i=(e,r,t)=>(o(e,typeof r!="symbol"?r+"":r,t),t);import{UAC as s}from"./UAC-BKWMK1_Q.js";import{Map as a}from"./Map-CxAiKTAd.js";import{EntityMyPK as n}from"./EntityMyPK-DjObvKaj.js";import{a as p}from"./MapExt-B0932w4C.js";import"./entry/index-C7Nxf_nc-1712545174056.js";import"./vue-D_JyjWda.js";import"./antd-DOCjsV4W.js";import"./Attrs-DwYWfaos.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DLHOqlKk.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-CB2hVmIm.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-C9c3Ls-H.js";import"./RefMethod-DV_grMzs.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-fotiapvE.js";import"./EnMapExt-_2iDRNkm.js";import"./Entities-CWTuYybL.js";import"./MapAttr-By9RhnnK.js";import"./Events-D9tOL1Ad.js";import"./SFTable-5u9VD-RD.js";import"./EntityNoName-BQlRc5nK.js";import"./SFDBSrc-CDcY4riA.js";import"./BSEntity-CrY6xuqO.js";class B extends n{constructor(t){super("TS.MapExt.EnumHidItem");i(this,"Desc1",`
  #### 说明
   - 设置格式
   - @0=1,2,3
   - @1=4,5
   - 标识当选项是0的时候,枚举值隐藏1,2,3 当选项=1的时候，隐藏4,5.
   #### 枚举值
   - 请打开枚举库查看, 对应的IntKey.
   - 也可以通过,select * from sys_enum WHERE EnumKey='xxxxx' 查看 枚举的键值.
  `);this.RefEnName="TS.Sys.MapExt",t&&(this.MyPK=t)}get HisUAC(){const t=new s;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){const t=new a("Sys_MapExt","点击事件隐藏选项");return t.AddMyPK(),t.AddTBString(p.FK_MapData,null,"表单ID",!0,!0,100),t.AddDDLSQL(p.Tag,null,"联动的控件",`
    SELECT KeyOfEn as No, Name FROM Sys_MapAttr 
    WHERE LGType=1 AND UIVisible=1 AND UIIsEnable=1 AND FK_MapData='@FK_MapData' AND KeyOfEn!='@AttrKey'`,!0,null,!1,100),t.AddTBStringDoc(p.Tag4,null,"配置项",!0,!1,!0,this.Desc1),this._enMap=t,this._enMap}}export{B as EnumHidItem};
