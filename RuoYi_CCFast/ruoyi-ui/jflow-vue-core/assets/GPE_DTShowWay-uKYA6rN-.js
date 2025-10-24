var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-BtGbS1En.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-DcpHY4Dc.js";import"./entry/index-CAik1gEW-1761303463927.js";import"./vue-DTi-L95t.js";import"./antd-COCqnrzr.js";import"./FrmAdm-MGhAb-Tu.js";import"./MapData-Dy6lWsp3.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-CtwOtshP.js";import"./Collection-lXEsR2Uk.js";import"./PG_Group2Method-BdIk9JRt.js";import"./PageBasePanelGroup-Cw2Mr9bQ.js";import"./GroupMethod-CYpSHGaW.js";import"./PCenter--aMTn_cI.js";import"./PowerCenter-ev37mahs.js";import"./Method-DpSx1G-O.js";import"./SearchFKEnum-DhazB4fX.js";import"./GPE_ActiveDDL-BK9bb0q_.js";import"./MapExt-Dy57cvkN.js";import"./GPEActiveDDLSelfSetting2025-CcuGHz2n.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-D7oXyZ7X.js";import"./GPEAutoFullDLL-BvEi29Dw.js";import"./GPEAutoFullDDLSFTable-n1aWPE0g.js";import"./DBRole-DRhVV3ny.js";import"./GPE_FrmType-Bt5pFo5w.js";import"./Flow-At79PT84.js";import"./SelfCheck-DZGJXtBB.js";import"./ByEmpNo-6-BTbOOs.js";import"./MapExtSearchCol-HebUUwyJ.js";class q extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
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
