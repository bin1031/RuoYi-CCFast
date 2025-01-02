var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-cZitknQk.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-B6cBwNc9.js";import"./entry/index-eeHD39R2-1735783847367.js";import"./vue-Gs2A-FTJ.js";import"./antd-CYjn0DaE.js";import"./FrmAdm-DiGnzqp2.js";import"./MapData-CPMRRSAt.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-CHZnqLy2.js";import"./Collection-DT7gHvaB.js";import"./PG_Group2Method-DCDgXGTn.js";import"./PageBasePanelGroup-D1b5qgHQ.js";import"./GroupMethod-mleHE6Su.js";import"./DBAccess-Bz5tfTo3.js";import"./SFTable-CUFokBBu.js";import"./SFDBSrc-YuZRZGbf.js";import"./SFPara-BpYVe9TZ.js";import"./SFColumn-B6c7NSYh.js";import"./MapAttr-Cs_2Jh5a.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-BTToeB0W.js";import"./PCenter-AdBSXxaA.js";import"./PowerCenter-MY8Np7kx.js";import"./Method-Bnb8PFXi.js";import"./GloComm-BFDRQmhO.js";import"./FrmTrack-Cx2FyKy9.js";import"./SearchFKEnum-CvNzsF29.js";import"./GPE_ActiveDDL-BEbEbWLs.js";import"./MapExt-BWDuR3eR.js";import"./GPEActiveDDLSFTable-CJux9NkC.js";import"./GPEActiveDDLSelfSetting-CRHA6PUD.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-lKBObRhK.js";import"./GPEAutoFullDLL-miY2-ZeQ.js";import"./GPEAutoFullDDLSFTable-1xgfanaQ.js";import"./DBRole-D0U7E-SS.js";import"./GPE_FrmType-9216Tsf_.js";import"./Flow-XQ6OTugp.js";import"./SelfCheck-CNT48HD6.js";import"./ByEmpNo-DXJc3Mjh.js";class Y extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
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
