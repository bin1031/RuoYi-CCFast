var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-Ch0ns2OM.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-5yzN1rmM.js";import"./entry/index-DH2PiaXz-1760670841976.js";import"./vue-BLfRiYCM.js";import"./antd-C5ejuQXR.js";import"./FrmAdm-BUsOlj0s.js";import"./MapData-HxcxpwB3.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-BCaB3x2h.js";import"./Collection-Bwh61XyR.js";import"./PG_Group2Method-BL912lw3.js";import"./PageBasePanelGroup-CV1HvheB.js";import"./GroupMethod-CmG_WgTQ.js";import"./PCenter-DPLIhEcg.js";import"./PowerCenter-DdaUyfU7.js";import"./Method-CeU6y1R3.js";import"./SearchFKEnum-BFGCJKQp.js";import"./GPE_ActiveDDL-uvKJWioo.js";import"./MapExt-DR-5zjIF.js";import"./GPEActiveDDLSelfSetting2025-Gk32US7X.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-C8okOBro.js";import"./GPEAutoFullDLL-Mzmobot6.js";import"./GPEAutoFullDDLSFTable-DrPfP0PE.js";import"./DBRole-BKbjDUT-.js";import"./GPE_FrmType-BNMILGYN.js";import"./Flow-vIrFISvq.js";import"./SelfCheck-C6nvPFGR.js";import"./ByEmpNo-BkGOs59y.js";import"./MapExtSearchCol-BMjpv4Ro.js";class q extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期字段值 进行查询。
  
  #### 效果图
  ![输入图片说明](./resource/CCBill/SearchCond/SearchKeyData.png "屏幕截图.png")  
 `);o(this,"Desc1",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期时间值 进行查询。
  `);this.PageTitle="日期展示方式"}AfterSave(i,p){if(i==p)return null}BtnClick(i,p,n){}Init(){this.entity=new s,this.KeyOfEn="DTShowWay",this.AddGroup("A","日期查询格式"),this.Blank("0","字段方式（日期从，到）",this.Desc0),this.Blank("1","日期Tab页（月份、季度、年度）",this.Desc0),this.Blank("2","日期Tab页（月份、季度、年度、自定义）(未解析)",this.Desc0)}}export{q as GPE_DTShowWay};
