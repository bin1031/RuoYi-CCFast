var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-DQjYNN1K.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-D3ecndIy.js";import"./entry/index-B5LEtuKi-1745719132088.js";import"./vue-DLQVkvFQ.js";import"./antd-Dk_xkhQn.js";import"./FrmAdm-Ccdw0vx8.js";import"./MapData-C4XmYpUI.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-C8JH5pUm.js";import"./Collection-BZogZGjJ.js";import"./PG_Group2Method-Bmb55B2N.js";import"./PageBasePanelGroup-Ddva7yj4.js";import"./GroupMethod-DAmbSAps.js";import"./DBAccess-BagjaTXw.js";import"./SFTable-B9Lk_N0D.js";import"./SFDBSrc-CkRKe1Gx.js";import"./SFPara-Dfy--2d4.js";import"./SFColumn-DWxwR2iL.js";import"./DataBankBase-DAXNOg-7.js";import"./MapAttr-Cd0iXwPe.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-CD3_17zK.js";import"./PCenter-DHgek4si.js";import"./PowerCenter-BR1xzJbI.js";import"./Method-Dfus8MS3.js";import"./GloComm-BKiGzs2a.js";import"./FrmTrack-DvGWnOCG.js";import"./SearchFKEnum-CjfK03a6.js";import"./GPE_ActiveDDL-OwX64i24.js";import"./MapExt-wcbNvJZf.js";import"./GPEActiveDDLSFTable-D7jFUvYq.js";import"./GPEActiveDDLSelfSetting-GYFRWDa5.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-DzvBZTpO.js";import"./GPEAutoFullDLL-CJw-YY_y.js";import"./GPEAutoFullDDLSFTable-Bn0zSsMX.js";import"./DBRole-joVCUlBB.js";import"./GPE_FrmType-DtZxSCrP.js";import"./Flow-CRRxw4qn.js";import"./SelfCheck-CMY_FEkM.js";import"./ByEmpNo-uqjbTns_.js";import"./MapExtSearchCol-BBsydXwt.js";class $ extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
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
