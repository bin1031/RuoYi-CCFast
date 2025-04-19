var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-DQxhuaxj.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-CJwEDYdA.js";import"./entry/index-DxmJisv3-1745050789291.js";import"./vue-B6GVRDGm.js";import"./antd-BhEPiM5R.js";import"./FrmAdm-CPlDR7ok.js";import"./MapData-D1xjCzNa.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-Bx-qZGov.js";import"./Collection-C4CP3DYZ.js";import"./PG_Group2Method-CaSa7bUW.js";import"./PageBasePanelGroup-D5i35K1-.js";import"./GroupMethod-DWZCNfKK.js";import"./DBAccess-C7DqpLtp.js";import"./SFTable-CJHw7wAH.js";import"./SFDBSrc-KfN0BatR.js";import"./SFPara-CGS8GfLc.js";import"./SFColumn-By9aXynk.js";import"./DataBankBase-fXEYpIcc.js";import"./MapAttr-BvpMtkiu.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-CD3_17zK.js";import"./PCenter-CjehrMur.js";import"./PowerCenter-DYn7ap-x.js";import"./Method-DVrGKyyQ.js";import"./GloComm-B_-fRtuA.js";import"./FrmTrack-DnMqCU7p.js";import"./SearchFKEnum-BvU80ToD.js";import"./GPE_ActiveDDL-DDg_QQsX.js";import"./MapExt-RfXpUSrZ.js";import"./GPEActiveDDLSFTable-DMmu1y-I.js";import"./GPEActiveDDLSelfSetting-1ewI8mKh.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-DDhdZsHG.js";import"./GPEAutoFullDLL-BBGs0Yu_.js";import"./GPEAutoFullDDLSFTable-DBFHIgM-.js";import"./DBRole-B6KHAyzv.js";import"./GPE_FrmType-D-aBzh4m.js";import"./Flow-BqxUXm70.js";import"./SelfCheck-CD5smC0z.js";import"./ByEmpNo-BvbpdiqQ.js";import"./MapExtSearchCol-BaS9lbUG.js";class $ extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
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
