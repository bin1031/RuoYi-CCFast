var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmDict-B1Ggk68_.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-DQ5fjvSL.js";import"./entry/index-PnJsYBI7-1719817586061.js";import"./vue-C-gSZsqJ.js";import"./antd-ixASq6Bd.js";import"./FrmAdm-Y6GKPVJt.js";import"./MapData-Bqd0OPnP.js";import"./EnumLab-C2seK_qd.js";import"./GloComm-CY6qV_Vy.js";import"./FrmTrack-E5NqcaFZ.js";import"./DBAccess-CCBVzFRp.js";import"./SysEvent-wOj17zM8.js";import"./Collection-DHBIh0RK.js";import"./PG_Group2Method-BszjZrgc.js";import"./PageBasePanelGroup-BXqdgVMv.js";import"./GroupMethod-CCFPV7j6.js";import"./PCenter-YpeNhx7R.js";import"./PowerCenter-CF8zhsUg.js";import"./Method-DMnU-wB2.js";import"./SearchFKEnum-B8fBi58A.js";import"./GPE_ActiveDDL-DSNN6k7U.js";import"./GPEActiveDDLSFTable-CEY1Noo8.js";import"./GPEActiveDDLSelfSetting-o6SGL0iY.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-B6cgEXmn.js";import"./GPEAutoFullDLL-D1kRwfLM.js";import"./GPEAutoFullDDLSFTable-B49yS_SQ.js";import"./DBRole-pZ5E5bLJ.js";import"./RecReadonly-Cwm6uFEl.js";import"./GPE_FrmType-Du_7v58w.js";class q extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期字段值 进行查询。
  
  #### 效果图
  ![输入图片说明](/src/resource/CCBill/SearchCond/SearchKeyData.png "屏幕截图.png")  
 `);o(this,"Desc1",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期时间值 进行查询。
  `);this.PageTitle="日期展示方式"}AfterSave(i,p){if(i==p)return null}BtnClick(i,p,n){}Init(){this.entity=new s,this.KeyOfEn="DTShowWay",this.AddGroup("A","日期查询格式"),this.Blank("0","字段方式（日期从，到）",this.Desc0),this.Blank("1","日期Tab页（月份、季度、年度）",this.Desc0),this.Blank("2","日期Tab页（月份、季度、年度、自定义）(未解析)",this.Desc0)}}export{q as GPE_DTShowWay};
