var m=Object.defineProperty;var e=(i,r,t)=>r in i?m(i,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[r]=t;var o=(i,r,t)=>(e(i,typeof r!="symbol"?r+"":r,t),t);import{F as s}from"./FrmDict-BdifSVsz.js";import{PageBaseGroupEdit as n}from"./PageBaseGroupEdit-6O7bUXcT.js";import"./EntityNoName-Dlr8WPKc.js";import"./DataType-D4WUbkqR.js";import"./entry/index-CQmH7rRW-1713343369009.js";import"./vue-D_JyjWda.js";import"./antd-CCCkxUT9.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-Dz9IKQHU.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-CewCwZkY.js";import"./Entities-Dh922teF.js";import"./UAC-CDxo8lnT.js";import"./Map-R7LKWN_C.js";import"./Attrs-BfoAXiGu.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-BHMeXQ49.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-5S60Bf7R.js";import"./EnMapExt-CUbHpOJ7.js";import"./EntityMyPK-DhpZMrPv.js";import"./BSEntity-BP3vbkx3.js";import"./Events-D9tOL1Ad.js";import"./FrmAdm-CI985IBF.js";import"./MapData-CTSjl98M.js";import"./EnumLab-s73159Ri.js";import"./GloComm-DQxw9lJE.js";import"./FrmTrack-V1rmfEvX.js";import"./DBAccess-BDE-304E.js";import"./SysEvent-zYzvbfLP.js";import"./Collection-pzQOZURe.js";import"./PG_Group2Method-7Iep3Aft.js";import"./PageBasePanelGroup-BYOCtLAi.js";import"./PageBaseGroupNew-DfUdnV5x.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";import"./GroupMethod-nic8UMI5.js";import"./PCenter-sYbdjLOq.js";import"./PowerCenter-BPO2buRi.js";import"./Method-CDmqynQy.js";import"./SearchFKEnum-D1itPRVr.js";import"./GPE_ActiveDDL-fhQUf3C6.js";import"./GPEActiveDDLSFTable-BWi_Bmq8.js";import"./GPEActiveDDLSelfSetting-DATA8cHc.js";import"./Help-B-ydULcp.js";import"./GPE_AutoFullDLL-CLUuxfkD.js";import"./GPEAutoFullDLL-CPzcUZHZ.js";import"./GPEAutoFullDDLSFTable-D-8tJM2U.js";import"./DBRole-DIgTFOkg.js";import"./RecReadonly-BcrgR3Yy.js";import"./GPE_FrmType-YbwnTzlJ.js";class lr extends n{constructor(){super("GPE_SearchKey");o(this,"Desc0",`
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
