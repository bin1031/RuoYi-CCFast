var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-Dwqo0kmt.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-DAVcRbgm.js";import"./entry/index-CpK4w3HG-1748052766720.js";import"./vue-DEq9IAYv.js";import"./antd-KleDYVtK.js";import"./FrmAdm-DidzBsV5.js";import"./MapData-CceTFOZX.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-Do-BIArA.js";import"./Collection-DhoFalPb.js";import"./PG_Group2Method-DLdl-mKu.js";import"./PageBasePanelGroup-DgErxQqk.js";import"./GroupMethod-DfYFE2Ne.js";import"./DBAccess-Cs8UGi0v.js";import"./SFTable-DVSQaRAf.js";import"./SFDBSrc-EvtW794K.js";import"./SFPara-fUTotpHn.js";import"./SFColumn-D5l2erI3.js";import"./DataBankBase-edXZJy_D.js";import"./MapAttr-CPZ-uFgb.js";import"./Events-D9tOL1Ad.js";import"./form-pA-UwV0J.js";import"./GloDBSrcHelper-By3LKfe3.js";import"./PCenter-B-IzDs9Q.js";import"./PowerCenter-DVIXe0Ry.js";import"./Method-4hA_uMu-.js";import"./GloComm-u6E2PC7W.js";import"./FrmTrack-CYIIKw3o.js";import"./SearchFKEnum-DF98Dr5G.js";import"./GPE_ActiveDDL-CqGWofJI.js";import"./MapExt-Cw2Lxfut.js";import"./GPEActiveDDLSFTable-1goZcDm2.js";import"./GPEActiveDDLSelfSetting-FJqTdF5X.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-BulFfi4L.js";import"./GPEAutoFullDLL-ChK2oaJK.js";import"./GPEAutoFullDDLSFTable-Bh2q4Wfi.js";import"./DBRole-guf0DtrN.js";import"./GPE_FrmType-BgwDThNl.js";import"./Flow-CcG8J54X.js";import"./SelfCheck-CuZf98f4.js";import"./ByEmpNo-vZ7f1zUq.js";import"./MapExtSearchCol-D2qs3bbW.js";class tt extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期字段值 进行查询。
  
  #### 效果图
  ![输入图片说明](./resource/CCBill/SearchCond/SearchKeyData.png "屏幕截图.png")  
 `);o(this,"Desc1",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期时间值 进行查询。
  `);this.PageTitle="日期展示方式"}AfterSave(i,p){if(i==p)return null}BtnClick(i,p,n){}Init(){this.entity=new s,this.KeyOfEn="DTShowWay",this.AddGroup("A","日期查询格式"),this.Blank("0","字段方式（日期从，到）",this.Desc0),this.Blank("1","日期Tab页（月份、季度、年度）",this.Desc0),this.Blank("2","日期Tab页（月份、季度、年度、自定义）(未解析)",this.Desc0)}}export{tt as GPE_DTShowWay};
