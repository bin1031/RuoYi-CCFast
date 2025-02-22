var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-D32iksdG.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-CQ_K7Qfi.js";import"./entry/index-CPYS8kCF-1740047470353.js";import"./vue-Gs2A-FTJ.js";import"./antd-BjVZPC8d.js";import"./FrmAdm-BvVpjAVa.js";import"./MapData-DyQ9_fTS.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-CBqUvzXE.js";import"./Collection-BJNqzqO2.js";import"./PG_Group2Method-0WvZCEEm.js";import"./PageBasePanelGroup-CpPEpj4w.js";import"./GroupMethod-pDZxjsZC.js";import"./DBAccess-CykQDYP9.js";import"./SFTable-D6lfkwkL.js";import"./SFDBSrc-D02VIm5o.js";import"./SFPara-DZT-WFaQ.js";import"./SFColumn-BIr7aLKc.js";import"./MapAttr-B7ZYeCFv.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-DVlEo8rl.js";import"./PCenter-QiolYhRP.js";import"./PowerCenter-B7ZDMIOe.js";import"./Method-DnntK4lB.js";import"./GloComm-KAyZsTG5.js";import"./FrmTrack-BYvTfa2u.js";import"./SearchFKEnum-Su_aCprW.js";import"./GPE_ActiveDDL-B1nDxo91.js";import"./MapExt-DnM3d8N5.js";import"./GPEActiveDDLSFTable-eGupwV77.js";import"./GPEActiveDDLSelfSetting-Dt_mRJG8.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-M3phlssj.js";import"./GPEAutoFullDLL-D2ymJjmd.js";import"./GPEAutoFullDDLSFTable-BmUY_cok.js";import"./DBRole-D7OfHNi9.js";import"./GPE_FrmType-DvhMKmWg.js";import"./Flow-CH42ilvG.js";import"./SelfCheck-njU2_gLX.js";import"./ByEmpNo-itO_QwnN.js";import"./MapExtSearchCol-BkA33rSs.js";class Z extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期字段值 进行查询。
  
  #### 效果图
  ![输入图片说明](./resource/CCBill/SearchCond/SearchKeyData.png "屏幕截图.png")  
 `);o(this,"Desc1",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期时间值 进行查询。
  `);this.PageTitle="日期展示方式"}AfterSave(i,p){if(i==p)return null}BtnClick(i,p,n){}Init(){this.entity=new s,this.KeyOfEn="DTShowWay",this.AddGroup("A","日期查询格式"),this.Blank("0","字段方式（日期从，到）",this.Desc0),this.Blank("1","日期Tab页（月份、季度、年度）",this.Desc0),this.Blank("2","日期Tab页（月份、季度、年度、自定义）(未解析)",this.Desc0)}}export{Z as GPE_DTShowWay};
