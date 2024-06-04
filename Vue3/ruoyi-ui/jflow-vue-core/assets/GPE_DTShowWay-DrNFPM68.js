var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>(e(r,typeof t!="symbol"?t+"":t,i),i);import{F as s}from"./FrmDict-DAuSjqkl.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-CpQYhv2v.js";import"./entry/index-DWGGoYRS-1717460562400.js";import"./vue-BELWaG5H.js";import"./antd-CAq2h-hM.js";import"./FrmAdm-DquFAbb4.js";import"./MapData-_qwQNxar.js";import"./EnumLab-s73159Ri.js";import"./GloComm-B8Kshjnl.js";import"./FrmTrack-mZPJJXjQ.js";import"./DBAccess-Ddd0_14Y.js";import"./SysEvent-B7E6Yc5z.js";import"./Collection-D_TvJfZh.js";import"./PG_Group2Method-BJSzk5qd.js";import"./PageBasePanelGroup-C0iKq27X.js";import"./GroupMethod-OUBUQnnL.js";import"./PCenter-BgGpcvfl.js";import"./PowerCenter-CY0jNRQO.js";import"./Method-CCY-hllv.js";import"./SearchFKEnum-VeyR0pg3.js";import"./GPE_ActiveDDL-D3jEj39l.js";import"./GPEActiveDDLSFTable-CdVOitT6.js";import"./GPEActiveDDLSelfSetting-Ca5f6hAv.js";import"./Help-B-ydULcp.js";import"./GPE_AutoFullDLL-rx4KcybU.js";import"./GPEAutoFullDLL-2B56dHmr.js";import"./GPEAutoFullDDLSFTable-cEBUVsWT.js";import"./DBRole-CR_r4_h5.js";import"./RecReadonly-DmB80e67.js";import"./GPE_FrmType-DV_l-kRQ.js";class q extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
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
