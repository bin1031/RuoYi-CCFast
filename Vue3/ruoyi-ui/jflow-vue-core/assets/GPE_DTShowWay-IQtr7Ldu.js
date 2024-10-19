var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-CtuLkJAO.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-CeqWY_eH.js";import"./entry/index-DP0_HBWS-1729348513419.js";import"./vue-DGeTOT5N.js";import"./antd-DTUppLOT.js";import"./FrmAdm-Cuiy6ICI.js";import"./MapData-DBfbwNFO.js";import"./EnumLab-CzismWql.js";import"./SysEvent-Hxs3mP9f.js";import"./Collection-BxJdNESB.js";import"./PG_Group2Method-Cwow97NH.js";import"./PageBasePanelGroup-a5SWdwc1.js";import"./GroupMethod-B5ved5Fn.js";import"./DBAccess-BN6KXAxF.js";import"./SFTable-CDCitgij.js";import"./SFDBSrc-BKUggsgR.js";import"./SFPara-BGM5mU4P.js";import"./SFColumn-DF3Ii5m3.js";import"./MapAttr-D0muQFTf.js";import"./Events-D9tOL1Ad.js";import"./PCenter-CSvG-zK6.js";import"./PowerCenter-uxhyLhVb.js";import"./Method-D7ROy2Ld.js";import"./GloComm-LubVU4Tp.js";import"./FrmTrack-Dg_p8-L8.js";import"./SearchFKEnum-BK9IBL5O.js";import"./GPE_ActiveDDL-BYlW0NHH.js";import"./MapExt-B3C3Ytlo.js";import"./GPEActiveDDLSFTable-DwX_CAR-.js";import"./GPEActiveDDLSelfSetting-BR_QOYb8.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-CZskTMFH.js";import"./GPEAutoFullDLL-AHQOiLrd.js";import"./GPEAutoFullDDLSFTable-DpvUjn1_.js";import"./DBRole-DiIGqX8v.js";import"./GPE_FrmType-BsZXImcU.js";import"./Flow-CCxJIQC8.js";import"./SelfCheck-B0oZ-z7i.js";import"./ByEmpNo-CwjG-J7d.js";class X extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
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
