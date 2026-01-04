var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-D-laEkAB.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-DtM3K1mU.js";import"./entry/index-BxABNOAN-1767487484436.js";import"./vue-3QyFLXOr.js";import"./antd-D6ttgieH.js";import"./FrmAdm-DJtupKSO.js";import"./MapData-BxpWC_RX.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-JnZ9mqbX.js";import"./Collection-BqEJO20I.js";import"./PG_Group2Method-djXDK-2O.js";import"./PageBasePanelGroup-By6ZJNxt.js";import"./GroupMethod-y5wfjcjo.js";import"./PCenter-B4BV-EUm.js";import"./PowerCenter-CV_GqKwp.js";import"./Method-BQzB-TJo.js";import"./SearchFKEnum-zCnwBjLj.js";import"./GPE_ActiveDDL-BAiW16ub.js";import"./MapExt-mycgyRsX.js";import"./GPEActiveDDLSelfSetting2025-LJAN4owb.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-DM4WQ274.js";import"./GPEAutoFullDLL-DFsqm4bH.js";import"./GPEAutoFullDDLSFTable-DKiX5ATB.js";import"./DBRole-y8w6eXZn.js";import"./GPE_FrmType-Dr19XGDn.js";import"./Flow-CJob2iik.js";import"./SelfCheck-Cue1Zq8O.js";import"./ByEmpNo-B9NaQl7I.js";import"./MapExtSearchCol-Dj0Hdx4g.js";class q extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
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
