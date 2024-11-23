var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-BmaBwL2m.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-BnqjY7t-.js";import"./entry/index-BZw8_39J-1732326510411.js";import"./vue-DVVmW_Fd.js";import"./antd-CouFdzf6.js";import"./FrmAdm-D9k7cOpk.js";import"./MapData-DIkw0WI4.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-DK6B6fy6.js";import"./Collection-Dk1bo9kE.js";import"./PG_Group2Method-DMhc5ybA.js";import"./PageBasePanelGroup-Bmo-jTOl.js";import"./GroupMethod-Po50t6u3.js";import"./DBAccess-DaxxA9Fj.js";import"./SFTable-Ca0QIIaa.js";import"./SFDBSrc-DknCi2d7.js";import"./SFPara-DxBV0I55.js";import"./SFColumn-BqQiWFNR.js";import"./MapAttr-nXmQLLgT.js";import"./Events-D9tOL1Ad.js";import"./PCenter-D9RJCZl6.js";import"./PowerCenter-CChrWw16.js";import"./Method-BtMbYoX0.js";import"./GloComm-CJmlIjqd.js";import"./FrmTrack-D-riHyII.js";import"./SearchFKEnum-BMqxOa3k.js";import"./GPE_ActiveDDL-DD7pjnlR.js";import"./MapExt-CFyDGWql.js";import"./GPEActiveDDLSFTable-B4Sx1tdX.js";import"./GPEActiveDDLSelfSetting-C2cEVkzf.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-CSj6WUxu.js";import"./GPEAutoFullDLL-DkYF-twJ.js";import"./GPEAutoFullDDLSFTable-CSH_YtoA.js";import"./DBRole-BJY-Z_GN.js";import"./GPE_FrmType-C0Uhn5Og.js";import"./Flow-C7ZR3kr0.js";import"./SelfCheck-fj-ahxPD.js";import"./ByEmpNo-CM9uQiCW.js";class X extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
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
