var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-D8mwQ4hy.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-CLMTjP9h.js";import"./entry/index-DY8n7aG7-1763381859104.js";import"./vue-D0O2LKXO.js";import"./antd-BlWSGu0I.js";import"./FrmAdm-tv8bWx2s.js";import"./MapData-DQ4XLzVf.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-DNgdWQr-.js";import"./Collection-wgFtEEft.js";import"./PG_Group2Method-COC1irgz.js";import"./PageBasePanelGroup-C5aa49Fw.js";import"./GroupMethod-BUKWAK4l.js";import"./PCenter-Bb3FjHHO.js";import"./PowerCenter-GRFYe0tz.js";import"./Method-CCOtlJ1L.js";import"./SearchFKEnum-BMk627PD.js";import"./GPE_ActiveDDL-CzW47vld.js";import"./MapExt-5x8moZ35.js";import"./GPEActiveDDLSelfSetting2025-DQVgj1DW.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-CfiTvMbw.js";import"./GPEAutoFullDLL-Chh4ZEtP.js";import"./GPEAutoFullDDLSFTable-DBOrMiks.js";import"./DBRole-Bel-TS5-.js";import"./GPE_FrmType-BAjW3DSx.js";import"./Flow-DFkrUoN9.js";import"./SelfCheck-4T_j56qJ.js";import"./ByEmpNo-SBAc2-Lc.js";import"./MapExtSearchCol-BjzLcRaY.js";class q extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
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
