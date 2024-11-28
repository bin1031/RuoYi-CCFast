var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-BYpjgQyp.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-CGTC2L1Q.js";import"./entry/index-Co02YvdY-1732759190516.js";import"./vue-Gs2A-FTJ.js";import"./antd-CjGRpSY6.js";import"./FrmAdm-DsS4bnuP.js";import"./MapData-DTvUmpn2.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-BVj0k5IV.js";import"./Collection-D-ev--aF.js";import"./PG_Group2Method-BrFpVYgo.js";import"./PageBasePanelGroup-HmQM8YPF.js";import"./GroupMethod-BoMoZCih.js";import"./DBAccess-BilnGl6p.js";import"./SFTable-BVD5dSBk.js";import"./SFDBSrc-Chf6tTk4.js";import"./SFPara-0g5DPhxs.js";import"./SFColumn-DEI0utMI.js";import"./MapAttr-CxEclb1D.js";import"./Events-D9tOL1Ad.js";import"./PCenter-DwSum9IZ.js";import"./PowerCenter-CAIfD2Td.js";import"./Method-FCr0zWUD.js";import"./GloComm-BDn7wQeg.js";import"./FrmTrack-CxDnBk6A.js";import"./SearchFKEnum-e6kcxqlH.js";import"./GPE_ActiveDDL-DTxoNfar.js";import"./MapExt-BFV83lJR.js";import"./GPEActiveDDLSFTable-CrUgBslh.js";import"./GPEActiveDDLSelfSetting-BAlYXOOC.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-Co06oGhv.js";import"./GPEAutoFullDLL-BXned1xO.js";import"./GPEAutoFullDDLSFTable-CLJLqMVm.js";import"./DBRole-DojHcE7e.js";import"./GPE_FrmType-BdpBV5HW.js";import"./Flow-DHUUKBzW.js";import"./SelfCheck-BLKktU3K.js";import"./ByEmpNo-DjdKHiYr.js";class X extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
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
