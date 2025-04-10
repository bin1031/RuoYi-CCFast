var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-VzIlfZC-.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-Cs48U0MU.js";import"./entry/index-niFhzabF-1744277898813.js";import"./vue-B6GVRDGm.js";import"./antd-HF0yLngh.js";import"./FrmAdm-GZQpRUwg.js";import"./MapData-C_6m8Afq.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent--a6dOYeR.js";import"./Collection-BvHCAViK.js";import"./PG_Group2Method-Dx4cmJ7n.js";import"./PageBasePanelGroup-Dn3-jJow.js";import"./GroupMethod-3gIVTu0_.js";import"./DBAccess-Dv5z3UlO.js";import"./SFTable-BA9xCvjQ.js";import"./SFDBSrc-rCl9rT39.js";import"./SFPara-CmRN4ALl.js";import"./SFColumn-DemJ3GQj.js";import"./MapAttr-FqAuWpwa.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-CD3_17zK.js";import"./PCenter-H2ixPV9p.js";import"./PowerCenter-DQMcc4zW.js";import"./Method-IXGnVzrU.js";import"./GloComm-3NvcMt8l.js";import"./FrmTrack--F-vegK8.js";import"./SearchFKEnum-BinHAXrO.js";import"./GPE_ActiveDDL-CVafMG_c.js";import"./MapExt-BVfuPNKC.js";import"./GPEActiveDDLSFTable-1N-Qq_Dv.js";import"./GPEActiveDDLSelfSetting-DF44HB72.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-BVwKdlkE.js";import"./GPEAutoFullDLL-BfgTTNRp.js";import"./GPEAutoFullDDLSFTable-urs9P5fM.js";import"./DBRole-Dle3zBsD.js";import"./GPE_FrmType-OzUzxUA8.js";import"./Flow-cXH4xHcz.js";import"./SelfCheck-Ceg21k65.js";import"./ByEmpNo-QQSBE1hb.js";import"./MapExtSearchCol-VwoOxf0F.js";class Z extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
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
