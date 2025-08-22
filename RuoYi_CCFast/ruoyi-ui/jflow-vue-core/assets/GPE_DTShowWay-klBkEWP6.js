var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-DQpuZwqy.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-D1uMH_4p.js";import"./entry/index-DvfQ_1dU-1755742809327.js";import"./vue-DIUZ-5Ar.js";import"./antd-DgRu8-Aq.js";import"./FrmAdm-BBhOf8aL.js";import"./MapData-gJJonOAJ.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-BkOAzYJl.js";import"./Collection-C_MRX9iZ.js";import"./PG_Group2Method-JJNf--eO.js";import"./PageBasePanelGroup-DHIVUZKM.js";import"./GroupMethod-DcA_0Gjg.js";import"./PCenter-DHa3GhSY.js";import"./PowerCenter-DH80bbb8.js";import"./Method-DnNJzwGL.js";import"./SearchFKEnum-DlecQB9I.js";import"./GPE_ActiveDDL-H4N6DF2R.js";import"./MapExt-CAd4f4eL.js";import"./GPEActiveDDLSFTable-DxWhSbie.js";import"./GPEActiveDDLSelfSetting-BF7u5pxR.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-BldfMfmf.js";import"./GPEAutoFullDLL-CQOQ0aeg.js";import"./GPEAutoFullDDLSFTable-DeCaBmzS.js";import"./DBRole-CT2x8hw9.js";import"./GPE_FrmType-NpL53vhI.js";import"./Flow-MojuIwT5.js";import"./SelfCheck-DWpNEEaq.js";import"./ByEmpNo-DTZrt8xH.js";import"./MapExtSearchCol-DMwbJdf4.js";class z extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期字段值 进行查询。
  
  #### 效果图
  ![输入图片说明](./resource/CCBill/SearchCond/SearchKeyData.png "屏幕截图.png")  
 `);o(this,"Desc1",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期时间值 进行查询。
  `);this.PageTitle="日期展示方式"}AfterSave(i,p){if(i==p)return null}BtnClick(i,p,n){}Init(){this.entity=new s,this.KeyOfEn="DTShowWay",this.AddGroup("A","日期查询格式"),this.Blank("0","字段方式（日期从，到）",this.Desc0),this.Blank("1","日期Tab页（月份、季度、年度）",this.Desc0),this.Blank("2","日期Tab页（月份、季度、年度、自定义）(未解析)",this.Desc0)}}export{z as GPE_DTShowWay};
