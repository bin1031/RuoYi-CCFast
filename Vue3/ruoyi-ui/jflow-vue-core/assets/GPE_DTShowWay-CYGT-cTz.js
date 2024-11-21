var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-BZMlBaDK.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-Dn674Tpa.js";import"./entry/index-Co3Crwx_-1732159866005.js";import"./vue-DzcqfZyh.js";import"./antd-BwNFthHA.js";import"./FrmAdm-DqJuye_G.js";import"./MapData-Ci_yRPTz.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-iydK9o86.js";import"./Collection-BfnKSDOF.js";import"./PG_Group2Method-CUioktgN.js";import"./PageBasePanelGroup-W9coqQEi.js";import"./GroupMethod-BtISrKmd.js";import"./DBAccess-BYQiVbrx.js";import"./SFTable-COmcC0cy.js";import"./SFDBSrc-CL2hqgw9.js";import"./SFPara-BwiKBZ7n.js";import"./SFColumn-ChpkkAqP.js";import"./MapAttr-xkXMPCpA.js";import"./Events-D9tOL1Ad.js";import"./PCenter-D1Yr6_D5.js";import"./PowerCenter-eCbsSx70.js";import"./Method-DcJfP7Wi.js";import"./GloComm-CxMwVIUD.js";import"./FrmTrack-CyXBcRLr.js";import"./SearchFKEnum-B8JcbeZb.js";import"./GPE_ActiveDDL-CsiO3AOW.js";import"./MapExt-1bcpdkgI.js";import"./GPEActiveDDLSFTable-BYcbA6l3.js";import"./GPEActiveDDLSelfSetting-C9r38eMl.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-CDPHYK6x.js";import"./GPEAutoFullDLL-BoipLfuC.js";import"./GPEAutoFullDDLSFTable-a9we9FwT.js";import"./DBRole-Befhve4f.js";import"./GPE_FrmType-BipSv6f1.js";import"./Flow-DUUypJ-u.js";import"./SelfCheck-z51idqJY.js";import"./ByEmpNo-BIo9qND8.js";class X extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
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
