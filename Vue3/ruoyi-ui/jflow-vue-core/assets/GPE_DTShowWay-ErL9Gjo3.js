var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-DeFFZW0T.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-BFM7z41M.js";import"./entry/index-CEghkpg4-1732349436706.js";import"./vue-DVVmW_Fd.js";import"./antd-CouFdzf6.js";import"./FrmAdm-C0bzDXt-.js";import"./MapData-BOLIY11x.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-D8SMM5kl.js";import"./Collection-BAKk0STl.js";import"./PG_Group2Method-CKGN9LoZ.js";import"./PageBasePanelGroup-BQQai_iP.js";import"./GroupMethod-B2nDRsAJ.js";import"./DBAccess-CRLbvuWm.js";import"./SFTable-DgvSyZTr.js";import"./SFDBSrc-C1VFzL_1.js";import"./SFPara-DvlK4W_O.js";import"./SFColumn-wnRS1wrK.js";import"./MapAttr-DmaYWC3J.js";import"./Events-D9tOL1Ad.js";import"./PCenter-McGtDjPS.js";import"./PowerCenter-tRMBw3Q6.js";import"./Method-C9IkKzm7.js";import"./GloComm-B6MCPg7X.js";import"./FrmTrack-BhtBhdX0.js";import"./SearchFKEnum-B-bMOTzS.js";import"./GPE_ActiveDDL-DdBejLzU.js";import"./MapExt-D4Hj1sB-.js";import"./GPEActiveDDLSFTable-D3trHNEV.js";import"./GPEActiveDDLSelfSetting-Bz0BXKnt.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-TKR3fr3B.js";import"./GPEAutoFullDLL-CX3VD9R4.js";import"./GPEAutoFullDDLSFTable-DpqsY1eu.js";import"./DBRole-DTfrFGKW.js";import"./GPE_FrmType-Hz_6mkFJ.js";import"./Flow-lSSXo49w.js";import"./SelfCheck-CFR1hfWN.js";import"./ByEmpNo-CCT7gc36.js";class X extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期字段值 进行查询。
  
  #### 效果图
  ![输入图片说明](/resource/CCBill/SearchCond/SearchKeyData.png "屏幕截图.png")  
 `);o(this,"Desc1",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期时间值 进行查询。
  `);this.PageTitle="日期展示方式"}AfterSave(i,p){if(i==p)return null}BtnClick(i,p,n){}Init(){this.entity=new s,this.KeyOfEn="DTShowWay",this.AddGroup("A","日期查询格式"),this.Blank("0","字段方式（日期从，到）",this.Desc0),this.Blank("1","日期Tab页（月份、季度、年度）",this.Desc0),this.Blank("2","日期Tab页（月份、季度、年度、自定义）(未解析)",this.Desc0)}}export{X as GPE_DTShowWay};
