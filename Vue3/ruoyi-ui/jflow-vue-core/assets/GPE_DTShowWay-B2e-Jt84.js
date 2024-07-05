var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmDict-DEfuTxHq.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-Ck8jgEW6.js";import"./entry/index-Q52-NmJg-1720170390331.js";import"./vue-C-gSZsqJ.js";import"./antd-ByTyTWuI.js";import"./FrmAdm-VynwOyld.js";import"./MapData-DWeTOcEI.js";import"./EnumLab-C2seK_qd.js";import"./GloComm-Cfu0YY5Z.js";import"./FrmTrack-CY3ABRJM.js";import"./DBAccess-B2AubMmQ.js";import"./SysEvent-CKwnHoPM.js";import"./Collection-wR1CQ_WG.js";import"./PG_Group2Method-DYnhVRuR.js";import"./PageBasePanelGroup-CPJc1fAD.js";import"./GroupMethod-BJKCLBrm.js";import"./PCenter-68LSToiB.js";import"./PowerCenter-Dq6U-74_.js";import"./Method-XBBXPTno.js";import"./SearchFKEnum-u5GFGw2K.js";import"./GPE_ActiveDDL-BQVE3IdX.js";import"./GPEActiveDDLSFTable-C90KKlog.js";import"./GPEActiveDDLSelfSetting-CanOrQ_F.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-Dxsj5DX5.js";import"./GPEAutoFullDLL-HAGGncbe.js";import"./GPEAutoFullDDLSFTable-Ce7o8S20.js";import"./DBRole-CCpVOWyh.js";import"./RecReadonly-BdPeWpgS.js";import"./GPE_FrmType-DR6JJ4M0.js";class q extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期字段值 进行查询。
  
  #### 效果图
  ![输入图片说明](/src/resource/CCBill/SearchCond/SearchKeyData.png "屏幕截图.png")  
 `);o(this,"Desc1",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期时间值 进行查询。
  `);this.PageTitle="日期展示方式"}AfterSave(i,p){if(i==p)return null}BtnClick(i,p,n){}Init(){this.entity=new s,this.KeyOfEn="DTShowWay",this.AddGroup("A","日期查询格式"),this.Blank("0","字段方式（日期从，到）",this.Desc0),this.Blank("1","日期Tab页（月份、季度、年度）",this.Desc0),this.Blank("2","日期Tab页（月份、季度、年度、自定义）(未解析)",this.Desc0)}}export{q as GPE_DTShowWay};
