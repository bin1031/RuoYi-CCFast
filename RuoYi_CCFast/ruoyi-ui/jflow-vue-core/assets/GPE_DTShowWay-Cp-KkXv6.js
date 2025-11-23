var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-a6NPqg-L.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-DWljQyYg.js";import"./entry/index-B6rqEUac-1763899207088.js";import"./vue-D0O2LKXO.js";import"./antd-BlWSGu0I.js";import"./FrmAdm-9wxS94f6.js";import"./MapData-CRLhMbE-.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-nYD6o_ff.js";import"./Collection-CJtWATK1.js";import"./PG_Group2Method-DaHi-U0T.js";import"./PageBasePanelGroup-Bb57I7Uz.js";import"./GroupMethod-lsBDTrLw.js";import"./PCenter-D9pSBoot.js";import"./PowerCenter-CJiX6DtS.js";import"./Method-Dm8M6kNn.js";import"./SearchFKEnum-C_dct1ob.js";import"./GPE_ActiveDDL-DhHzrxe4.js";import"./MapExt-Di_QsW8L.js";import"./GPEActiveDDLSelfSetting2025-CW-UXSSP.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-O0EeN3xr.js";import"./GPEAutoFullDLL-DaLWL2Op.js";import"./GPEAutoFullDDLSFTable-fT7hOWjH.js";import"./DBRole-BH7_noTs.js";import"./GPE_FrmType-ex-1j7rS.js";import"./Flow-DHgj1yey.js";import"./SelfCheck-BlGR1Y2w.js";import"./ByEmpNo-BBLJkJQO.js";import"./MapExtSearchCol-CMJjWoym.js";class q extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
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
