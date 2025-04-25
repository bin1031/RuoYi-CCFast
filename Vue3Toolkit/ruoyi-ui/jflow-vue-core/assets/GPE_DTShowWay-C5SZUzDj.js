var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-CP8JY3wQ.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-DoxTrAUm.js";import"./entry/index-D1z5298x-1745570849431.js";import"./vue-DEq9IAYv.js";import"./antd-ckt9eM7f.js";import"./FrmAdm-DvL7if7C.js";import"./MapData-DrvuZqRl.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-Brh1Lcmx.js";import"./Collection-rEPEkQDS.js";import"./PG_Group2Method-DfqlNY5K.js";import"./PageBasePanelGroup-hJUBj6-1.js";import"./GroupMethod-DkSQ6JB3.js";import"./DBAccess-ChCIXeJ8.js";import"./SFTable-D2AzAN7M.js";import"./SFDBSrc-BPASxEP4.js";import"./SFPara-6A-ZT6E7.js";import"./SFColumn-Du98DZbL.js";import"./DataBankBase-DjJsdIca.js";import"./MapAttr-CYrGBndL.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-CD3_17zK.js";import"./PCenter-st17_OFE.js";import"./PowerCenter-1aoq6fgM.js";import"./Method-PFsG6-wC.js";import"./GloComm-Dy8Evzqc.js";import"./FrmTrack-QjQI8ylY.js";import"./SearchFKEnum--8Z59QJq.js";import"./GPE_ActiveDDL-Ce2PgwW7.js";import"./MapExt-vc4oW50P.js";import"./GPEActiveDDLSFTable-Cy19CSvW.js";import"./GPEActiveDDLSelfSetting-CnmHyohY.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-C7yyznRG.js";import"./GPEAutoFullDLL-CJhCiaHN.js";import"./GPEAutoFullDDLSFTable-Dhe3k5Sh.js";import"./DBRole-7ZkzmAo5.js";import"./GPE_FrmType-CaiPBokv.js";import"./Flow-BT9vDnum.js";import"./SelfCheck-4nwVZKHZ.js";import"./ByEmpNo-uHbkz_25.js";import"./MapExtSearchCol-BpnuckFm.js";class $ extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期字段值 进行查询。
  
  #### 效果图
  ![输入图片说明](./resource/CCBill/SearchCond/SearchKeyData.png "屏幕截图.png")  
 `);o(this,"Desc1",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期时间值 进行查询。
  `);this.PageTitle="日期展示方式"}AfterSave(i,p){if(i==p)return null}BtnClick(i,p,n){}Init(){this.entity=new s,this.KeyOfEn="DTShowWay",this.AddGroup("A","日期查询格式"),this.Blank("0","字段方式（日期从，到）",this.Desc0),this.Blank("1","日期Tab页（月份、季度、年度）",this.Desc0),this.Blank("2","日期Tab页（月份、季度、年度、自定义）(未解析)",this.Desc0)}}export{$ as GPE_DTShowWay};
