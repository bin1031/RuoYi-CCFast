var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-B6dS_UEO.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-abv3gsoj.js";import"./entry/index-ETNacvIp-1735630793213.js";import"./vue-Gs2A-FTJ.js";import"./antd-CYjn0DaE.js";import"./FrmAdm-D-ZpGztw.js";import"./MapData-K2O7pI_N.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-B3Glpbtt.js";import"./Collection-D8sV8jdU.js";import"./PG_Group2Method-Cp42TIHV.js";import"./PageBasePanelGroup-6iTByy9P.js";import"./GroupMethod-Zgynf_-P.js";import"./DBAccess-BHQ0U-35.js";import"./SFTable-CAzEMmvh.js";import"./SFDBSrc-D0vphJWE.js";import"./SFPara-D9in35Yl.js";import"./SFColumn-C6oyQB22.js";import"./MapAttr-BpV4KZOP.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-BTToeB0W.js";import"./PCenter-CxofTPnb.js";import"./PowerCenter-BJQ_kGK9.js";import"./Method-BJwR5utM.js";import"./GloComm-D1DvRoAG.js";import"./FrmTrack-DucIIQay.js";import"./SearchFKEnum-Dap5pt2w.js";import"./GPE_ActiveDDL-Ov3Nj9px.js";import"./MapExt-CEHNibj6.js";import"./GPEActiveDDLSFTable-B_VXz0H9.js";import"./GPEActiveDDLSelfSetting-B0ixib-2.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-Bf3C4WHQ.js";import"./GPEAutoFullDLL-C2Q94t31.js";import"./GPEAutoFullDDLSFTable-Ci9Cs7oF.js";import"./DBRole-1VkmCTZH.js";import"./GPE_FrmType-C_VDJ14J.js";import"./Flow-w6WNQh_-.js";import"./SelfCheck-pqmXKjAT.js";import"./ByEmpNo-VBXTlc1u.js";class Y extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期字段值 进行查询。
  
  #### 效果图
  ![输入图片说明](./resource/CCBill/SearchCond/SearchKeyData.png "屏幕截图.png")  
 `);o(this,"Desc1",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期时间值 进行查询。
  `);this.PageTitle="日期展示方式"}AfterSave(i,p){if(i==p)return null}BtnClick(i,p,n){}Init(){this.entity=new s,this.KeyOfEn="DTShowWay",this.AddGroup("A","日期查询格式"),this.Blank("0","字段方式（日期从，到）",this.Desc0),this.Blank("1","日期Tab页（月份、季度、年度）",this.Desc0),this.Blank("2","日期Tab页（月份、季度、年度、自定义）(未解析)",this.Desc0)}}export{Y as GPE_DTShowWay};
