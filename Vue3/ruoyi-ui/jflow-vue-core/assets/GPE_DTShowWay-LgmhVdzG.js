var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-DkAHRaNN.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-BkMiEOXT.js";import"./entry/index-Bd4KPsjM-1734602840581.js";import"./vue-CFLg8W-6.js";import"./antd-CqfG1Rgm.js";import"./FrmAdm-Cp6w7ekZ.js";import"./MapData-p0zYr777.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-BtRhiy8Q.js";import"./Collection-CaAfQjxu.js";import"./PG_Group2Method-B7azoxKx.js";import"./PageBasePanelGroup-CQxgSrgj.js";import"./GroupMethod-Bugad6G_.js";import"./DBAccess-DrIh8LQs.js";import"./SFTable-zVhdtbbM.js";import"./SFDBSrc-CRJ9ALeC.js";import"./SFPara-Ch4bj9lq.js";import"./SFColumn-DTWk1klX.js";import"./MapAttr-CN-wlggi.js";import"./Events-D9tOL1Ad.js";import"./PCenter-CK74s_EO.js";import"./PowerCenter-BmGSMGdZ.js";import"./Method-CL8Wgu4G.js";import"./GloComm-DoqtT3fh.js";import"./FrmTrack-Ch93Yoqo.js";import"./SearchFKEnum-bY5uTBL5.js";import"./GPE_ActiveDDL-Cf9fNbwo.js";import"./MapExt-BHGiYJUt.js";import"./GPEActiveDDLSFTable-JETjDIhH.js";import"./GPEActiveDDLSelfSetting-BlUeHTyz.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-DCNk_JSY.js";import"./GPEAutoFullDLL-Bv3c1Gq8.js";import"./GPEAutoFullDDLSFTable-BUaMSbLw.js";import"./DBRole-DlYTk1jx.js";import"./GPE_FrmType-BXJXEw5Z.js";import"./Flow-cBGKfwi1.js";import"./SelfCheck-B-2YRw_x.js";import"./ByEmpNo-CQyuvs5L.js";class X extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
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
