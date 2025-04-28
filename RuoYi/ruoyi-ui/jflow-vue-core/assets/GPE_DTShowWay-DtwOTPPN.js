var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-Db3KVoCO.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-f69YrlN2.js";import"./entry/index-DtyeS729-1745826863008.js";import"./vue-B6GVRDGm.js";import"./antd-QThCgqNC.js";import"./FrmAdm-DdPzXszk.js";import"./MapData-DrNG1Lo4.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-csQsfs7y.js";import"./Collection-BJ6eBXys.js";import"./PG_Group2Method-G9k_5PNN.js";import"./PageBasePanelGroup-C2OtTOd8.js";import"./GroupMethod-CwC3bFBt.js";import"./DBAccess-CHeiKVpi.js";import"./SFTable-nGXCqBKj.js";import"./SFDBSrc-Ddqzd-3-.js";import"./SFPara-CxTmK0Gv.js";import"./SFColumn-BTg4D_6z.js";import"./DataBankBase-CdxB1WOt.js";import"./MapAttr-BeI8S33o.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-CD3_17zK.js";import"./PCenter-Db2pe5m1.js";import"./PowerCenter-5MaU1p7i.js";import"./Method-CrKLLYnq.js";import"./GloComm-DUUReCZE.js";import"./FrmTrack-BZTf8kvp.js";import"./SearchFKEnum-jYYV4ZVx.js";import"./GPE_ActiveDDL-B8wW8xKm.js";import"./MapExt-Db5rR1GH.js";import"./GPEActiveDDLSFTable-ChzVCeyb.js";import"./GPEActiveDDLSelfSetting-BJoPKyly.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-BzdTgYEW.js";import"./GPEAutoFullDLL-BPP-nmfi.js";import"./GPEAutoFullDDLSFTable-B6IUpi5I.js";import"./DBRole-DMcjAU8H.js";import"./GPE_FrmType-DxhdU0o5.js";import"./Flow-CxHiAF0K.js";import"./SelfCheck-CBk_GCi4.js";import"./ByEmpNo-kJ1MOnyx.js";import"./MapExtSearchCol-DSwH-Qq-.js";class $ extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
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
