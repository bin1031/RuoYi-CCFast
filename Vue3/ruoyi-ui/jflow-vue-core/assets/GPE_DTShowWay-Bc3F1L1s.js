var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmDict-Dq0zhqyk.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-DpGRAgv1.js";import"./entry/index-tRmWMWwT-1719280569339.js";import"./vue-C-gSZsqJ.js";import"./antd-DrG0JCrJ.js";import"./FrmAdm-CjEws_Zj.js";import"./MapData-nfe17Z69.js";import"./EnumLab-C2seK_qd.js";import"./GloComm-D4qbQXIT.js";import"./FrmTrack-CegRnvk4.js";import"./DBAccess-CwDGanXL.js";import"./SysEvent-B146bMjn.js";import"./Collection-y2nDMWba.js";import"./PG_Group2Method-I7VNU50u.js";import"./PageBasePanelGroup-LuGFehEq.js";import"./GroupMethod-DILAdPtl.js";import"./PCenter-CjBFUGWO.js";import"./PowerCenter-DxLDCDQN.js";import"./Method-eAFzLnR0.js";import"./SearchFKEnum-tMgVBEqX.js";import"./GPE_ActiveDDL-O1PxHAe5.js";import"./GPEActiveDDLSFTable-Bd_8SE5g.js";import"./GPEActiveDDLSelfSetting-BNjy5wp2.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-D7ABRE25.js";import"./GPEAutoFullDLL-C04b2RQD.js";import"./GPEAutoFullDDLSFTable-CJv14A4G.js";import"./DBRole-CbeCRMvU.js";import"./RecReadonly-dxEvAVaS.js";import"./GPE_FrmType-N3IIyiBZ.js";class q extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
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
