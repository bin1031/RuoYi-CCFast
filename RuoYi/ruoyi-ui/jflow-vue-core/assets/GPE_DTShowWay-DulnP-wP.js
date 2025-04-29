var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-BfItRynK.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-Cjft6Hxh.js";import"./entry/index-DA4cOIAl-1745895433327.js";import"./vue-B6GVRDGm.js";import"./antd-QThCgqNC.js";import"./FrmAdm-DodHogOw.js";import"./MapData-CUtHWNMN.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-BvKtxBFn.js";import"./Collection-CUN_17_G.js";import"./PG_Group2Method-BU5MWQiq.js";import"./PageBasePanelGroup-C5lhkda6.js";import"./GroupMethod-C74diYni.js";import"./DBAccess-BUUhBw5H.js";import"./SFTable-Dd0YuJEF.js";import"./SFDBSrc-C6ZWmmV5.js";import"./SFPara-tYwQgQmo.js";import"./SFColumn-TWFtyKq1.js";import"./DataBankBase-v197I0SN.js";import"./MapAttr-Hcm614f3.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-CD3_17zK.js";import"./PCenter-CvpOh4mb.js";import"./PowerCenter-D--fKMaB.js";import"./Method-BVyIk36Y.js";import"./GloComm-ByUMS-gY.js";import"./FrmTrack-D38TMWFk.js";import"./SearchFKEnum-DbhQrvRB.js";import"./GPE_ActiveDDL-esR5MSS-.js";import"./MapExt-B2_PTsFl.js";import"./GPEActiveDDLSFTable-DcZWZr6q.js";import"./GPEActiveDDLSelfSetting-CXosetk9.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-DnzODKfN.js";import"./GPEAutoFullDLL-BYCaoRou.js";import"./GPEAutoFullDDLSFTable-CDq2wKEc.js";import"./DBRole-BU2x7nMZ.js";import"./GPE_FrmType-BHpm8u7b.js";import"./Flow-Dyv8z4-n.js";import"./SelfCheck-DcNZYItt.js";import"./ByEmpNo-m-teX5XL.js";import"./MapExtSearchCol-CqD4b9-k.js";class $ extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期字段值 进行查询。
  
  #### 效果图
  ![输入图片说明](./resource/CCBill/SearchCond/SearchKeyData.png "屏幕截图.png")  
 `);o(this,"Desc1",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期时间值 进行查询。
  `);this.PageTitle="日期展示方式"}AfterSave(i,p){if(i==p)return null}BtnClick(i,p,n){}Init(){this.entity=new s,this.KeyOfEn="DTShowWay",this.AddGroup("A","日期查询格式"),this.Blank("0","字段方式（日期从，到）",this.Desc0),this.Blank("1","日期Tab页（月份、季度、年度）",this.Desc0),this.Blank("2","日期Tab页（月份、季度、年度、自定义）(未解析)",this.Desc0)}}export{$ as GPE_DTShowWay};
