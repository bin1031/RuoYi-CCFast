var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmDict-CkDLLoWv.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-K9cNe62W.js";import"./entry/index-CB5p2wlT-1720231562198.js";import"./vue-C-gSZsqJ.js";import"./antd-dl81Zd4M.js";import"./FrmAdm-BXsg5DQR.js";import"./MapData-CBrlu9kq.js";import"./EnumLab-C2seK_qd.js";import"./GloComm-D2lqIWXF.js";import"./FrmTrack-D98niN1X.js";import"./DBAccess-DJopNyDC.js";import"./SysEvent-VEiaXOpM.js";import"./Collection-CH-G-nqw.js";import"./PG_Group2Method-VvwJm5kD.js";import"./PageBasePanelGroup-CK16HA4u.js";import"./GroupMethod-DPtSnH2q.js";import"./PCenter-DPLpmzBo.js";import"./PowerCenter-Bo5Tii_I.js";import"./Method-DCvIkFrz.js";import"./SearchFKEnum-CZn_WPIQ.js";import"./GPE_ActiveDDL-2EZfe4Vi.js";import"./GPEActiveDDLSFTable-BjncDr9J.js";import"./GPEActiveDDLSelfSetting-mxWioDRQ.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-BTj0hKtE.js";import"./GPEAutoFullDLL-C6WDdD1E.js";import"./GPEAutoFullDDLSFTable-CFx64twF.js";import"./DBRole-D9kO5nUz.js";import"./RecReadonly-Dqem8uhK.js";import"./GPE_FrmType-Byf_lrRW.js";class q extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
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
