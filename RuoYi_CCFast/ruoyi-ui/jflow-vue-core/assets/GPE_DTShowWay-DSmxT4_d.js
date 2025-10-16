var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-Dt4KCc2x.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-ldXH8Jb7.js";import"./entry/index-BMZcAQo7-1760608356090.js";import"./vue-BLfRiYCM.js";import"./antd-cEIZCWN5.js";import"./FrmAdm-UV59YukZ.js";import"./MapData-BpIlY8Nk.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-D29PhH1W.js";import"./Collection-DpQTHtQL.js";import"./PG_Group2Method-pOe9XJiz.js";import"./PageBasePanelGroup-RisdSOYY.js";import"./GroupMethod-cuX9xczy.js";import"./PCenter-BMD16e1X.js";import"./PowerCenter-CQVcM8bb.js";import"./Method-DxcPy-zq.js";import"./SearchFKEnum-vEehMF6o.js";import"./GPE_ActiveDDL-CdMqlqEa.js";import"./MapExt-Mmp5Ylg4.js";import"./GPEActiveDDLSelfSetting2025-YlzRkOn4.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-tCEfm_Vb.js";import"./GPEAutoFullDLL-DwrbPW0z.js";import"./GPEAutoFullDDLSFTable-C85DlZHL.js";import"./DBRole-ghP6n3bZ.js";import"./GPE_FrmType-CB0qeNR4.js";import"./Flow-BPnk_hrX.js";import"./SelfCheck-LKL4jRH1.js";import"./ByEmpNo-tsCv1Ad7.js";import"./MapExtSearchCol-zd2Ur7Vl.js";class q extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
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
