var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-CIdiHzun.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-gwAlBhAh.js";import"./entry/index-D8zHszEx-1736818097689.js";import"./vue-Gs2A-FTJ.js";import"./antd-CYjn0DaE.js";import"./FrmAdm-h0ahOkc-.js";import"./MapData-DeaRtTE9.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-BcWHTsAW.js";import"./Collection-BaC1tV1Z.js";import"./PG_Group2Method-BGCsX09W.js";import"./PageBasePanelGroup-DTPtOrL8.js";import"./GroupMethod-BA3YUbnh.js";import"./DBAccess-Ck8N_1Zu.js";import"./SFTable-uzpddQsF.js";import"./SFDBSrc-hpGMq8Zb.js";import"./SFPara-DxVU7O06.js";import"./SFColumn-CMDMPqej.js";import"./MapAttr-Cbl9N57w.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-BTToeB0W.js";import"./PCenter-COKm9MI4.js";import"./PowerCenter-CNv_-t99.js";import"./Method-ByP0c0P_.js";import"./GloComm-CPLC07hf.js";import"./FrmTrack-Djw0sx_t.js";import"./SearchFKEnum-IU4sE4Du.js";import"./GPE_ActiveDDL-BHQZzaAt.js";import"./MapExt-UxoQTh77.js";import"./GPEActiveDDLSFTable-Cq1uzvg4.js";import"./GPEActiveDDLSelfSetting-Bp8AmMb_.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-D9L2BJgi.js";import"./GPEAutoFullDLL-DOrJ-RJj.js";import"./GPEAutoFullDDLSFTable-BUIBfDUu.js";import"./DBRole-Dipu6vnl.js";import"./GPE_FrmType-BTnNXstF.js";import"./Flow-DNOrZhlW.js";import"./SelfCheck-BZ-_72Pq.js";import"./ByEmpNo-M6Lx1wBZ.js";import"./MapExtSearchCol-CaFdKWF3.js";class Z extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期字段值 进行查询。
  
  #### 效果图
  ![输入图片说明](./resource/CCBill/SearchCond/SearchKeyData.png "屏幕截图.png")  
 `);o(this,"Desc1",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期时间值 进行查询。
  `);this.PageTitle="日期展示方式"}AfterSave(i,p){if(i==p)return null}BtnClick(i,p,n){}Init(){this.entity=new s,this.KeyOfEn="DTShowWay",this.AddGroup("A","日期查询格式"),this.Blank("0","字段方式（日期从，到）",this.Desc0),this.Blank("1","日期Tab页（月份、季度、年度）",this.Desc0),this.Blank("2","日期Tab页（月份、季度、年度、自定义）(未解析)",this.Desc0)}}export{Z as GPE_DTShowWay};
