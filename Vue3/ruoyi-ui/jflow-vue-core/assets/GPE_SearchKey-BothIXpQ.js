var m=Object.defineProperty;var e=(i,r,t)=>r in i?m(i,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[r]=t;var o=(i,r,t)=>(e(i,typeof r!="symbol"?r+"":r,t),t);import{F as s}from"./FrmDict-CyUuVQKd.js";import{PageBaseGroupEdit as n}from"./PageBaseGroupEdit-DMFJHAQk.js";import"./EntityNoName-BwMautX2.js";import"./DataType-Co6YmCWq.js";import"./entry/index-DYiKYbb9-1712995621163.js";import"./vue-D_JyjWda.js";import"./antd-BpIQzwDt.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-D34y_6Wk.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-BTQWhsy5.js";import"./Entities-Cvq59Y9g.js";import"./UAC-VFI77870.js";import"./Map-CV7g1c7m.js";import"./Attrs-BJGdUTzy.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-DcpvuTNZ.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D_U-k6Wz.js";import"./EnMapExt-CZrMjlo3.js";import"./EntityMyPK-CRo-VxAb.js";import"./BSEntity-DPXERJ0s.js";import"./Events-D9tOL1Ad.js";import"./FrmAdm-CKNExWDB.js";import"./MapData-BzI_22Ss.js";import"./EnumLab-s73159Ri.js";import"./GloComm-Bf03pjTs.js";import"./FrmTrack-Crc_RKAG.js";import"./DBAccess-CKvFHTuI.js";import"./SysEvent-CfO7Ejei.js";import"./Collection-oR0wLAXu.js";import"./PG_Group2Method-BntVbuFq.js";import"./PageBasePanelGroup-5ObcuU2t.js";import"./PageBaseGroupNew-C_RT4dOi.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";import"./GroupMethod-DFs0lULX.js";import"./PCenter-BEsIKcaS.js";import"./PowerCenter-Bn4s2nQ8.js";import"./Method-KD4CQHvG.js";import"./SearchFKEnum-DzdO3yr2.js";import"./GPE_ActiveDDL-voHuUwTP.js";import"./GPEActiveDDLSFTable-BohOf7i-.js";import"./GPEActiveDDLSelfSetting-B4Rou_hg.js";import"./Help-B-ydULcp.js";import"./GPE_AutoFullDLL-BnLbQmuZ.js";import"./GPEAutoFullDLL-COT_bRV3.js";import"./GPEAutoFullDDLSFTable-J0fexY5G.js";import"./DBRole-CgOgv0zF.js";import"./RecReadonly-CUdo4w9K.js";import"./GPE_FrmType-BqW9feGI.js";class lr extends n{constructor(){super("GPE_SearchKey");o(this,"Desc0",`
  #### 帮助
  - 关键字查询是接受用户输入一个关键字，在整个报表的显示列中使用like查询(外键、枚举、数值类型的除外)
  - 关键字搜索提示, 默认为:请输入关键字...
  #### 效果图
  -  ![输入图片说明](/src/resource/CCBill/SearchCond/SearchKey.png "屏幕截图.png")  
 `);o(this,"Desc1",`
  #### 帮助
  - 选择特定字段，在报表中根据 like 模糊查询
  #### 配置图
  ![输入图片说明](/src/resource/CCBill/SearchCond/StringSearchKeysetting.png "屏幕截图.png")  
  #### 效果图
  ![输入图片说明](/src/resource/CCBill/SearchCond/StringSearchKey.png "屏幕截图.png")  
  `);this.PageTitle="关键字查询"}AfterSave(t,p){if(t==p)return null}BtnClick(t,p,c){}Init(){this.entity=new s,this.KeyOfEn="IsSearchKey",this.AddGroup("A","关键字查询"),this.Blank("0","不设置","不设置"),this.Blank("1","全部关键字查询",this.Desc0)}}export{lr as GPE_SearchKey};
