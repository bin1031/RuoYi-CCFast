var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-4VJErnqo.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-DgBlor_5.js";import"./entry/index-DnhXABIT-1745717015487.js";import"./vue-DLQVkvFQ.js";import"./antd-Dk_xkhQn.js";import"./FrmAdm-CiBs2MYJ.js";import"./MapData-zwk5-EDC.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-BQ6w5CMA.js";import"./Collection-BWG72D2M.js";import"./PG_Group2Method-BcugqGer.js";import"./PageBasePanelGroup-DH3nr9bv.js";import"./GroupMethod-Cmvl3e1w.js";import"./DBAccess-Ga-SoT2T.js";import"./SFTable-CjRjnm3w.js";import"./SFDBSrc-n1CC1rk8.js";import"./SFPara-CulhjTv_.js";import"./SFColumn-ChswqSlt.js";import"./DataBankBase-Bt_xZZeU.js";import"./MapAttr-DD_P3YVM.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-CD3_17zK.js";import"./PCenter-B0-H4iPN.js";import"./PowerCenter-BsWcHPG5.js";import"./Method-iDfiYLR4.js";import"./GloComm-4M4Q43hH.js";import"./FrmTrack-D5lTKo77.js";import"./SearchFKEnum-DVxStZ1p.js";import"./GPE_ActiveDDL-BdOu_6t8.js";import"./MapExt-CxP18ENp.js";import"./GPEActiveDDLSFTable-9J_QBlAR.js";import"./GPEActiveDDLSelfSetting-p5REbp20.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-y2sq1CS0.js";import"./GPEAutoFullDLL-X4vBEhPv.js";import"./GPEAutoFullDDLSFTable-0zv4Xug-.js";import"./DBRole-qHx4Io31.js";import"./GPE_FrmType-CVbN180x.js";import"./Flow-CdAls--E.js";import"./SelfCheck-ChOztog1.js";import"./ByEmpNo-dWuXXvc9.js";import"./MapExtSearchCol-BnJkFrmN.js";class $ extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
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
