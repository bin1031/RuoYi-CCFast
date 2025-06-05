var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-BhaigITT.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-Bp-0uC5s.js";import"./entry/index-BYomc_Fl-1749084528906.js";import"./vue-DEq9IAYv.js";import"./antd-KleDYVtK.js";import"./FrmAdm-D3Ix_VeG.js";import"./MapData-CacT8lkr.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-AvKS6R01.js";import"./Collection-DZb4hV0x.js";import"./PG_Group2Method-no_sLzLm.js";import"./PageBasePanelGroup-4HJ89L2X.js";import"./GroupMethod-zXQAgj_e.js";import"./DBAccess-rs0SUkLF.js";import"./SFTable-Tn99I9ym.js";import"./SFDBSrc-W835P7Ex.js";import"./SFPara-fwfsBtAu.js";import"./SFColumn-BJFOoRkU.js";import"./DataBankBase-Cb4k_geI.js";import"./MapAttr-D8CQNjNz.js";import"./Events-D9tOL1Ad.js";import"./form-pA-UwV0J.js";import"./GloDBSrcHelper-By3LKfe3.js";import"./PCenter-CPsN88ec.js";import"./PowerCenter-GZJ9bobc.js";import"./Method-DB2e8ylO.js";import"./GloComm-Ba8SqtSr.js";import"./FrmTrack-OJeS0aCs.js";import"./SearchFKEnum-CCsH6dH0.js";import"./GPE_ActiveDDL-BhNRISb1.js";import"./MapExt-DZeFodAN.js";import"./GPEActiveDDLSFTable-CQ5L1j2u.js";import"./GPEActiveDDLSelfSetting-QWYC60l9.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-DVBH78tK.js";import"./GPEAutoFullDLL-3MtUCBwP.js";import"./GPEAutoFullDDLSFTable-J70AUd9n.js";import"./DBRole-C3N214YD.js";import"./GPE_FrmType-AoxxUwOD.js";import"./Flow-CpBaQk2D.js";import"./SelfCheck-BZn_jiKZ.js";import"./ByEmpNo-BNkvDTqV.js";import"./MapExtSearchCol-ChUcA_6p.js";class tt extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期字段值 进行查询。
  
  #### 效果图
  ![输入图片说明](./resource/CCBill/SearchCond/SearchKeyData.png "屏幕截图.png")  
 `);o(this,"Desc1",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期时间值 进行查询。
  `);this.PageTitle="日期展示方式"}AfterSave(i,p){if(i==p)return null}BtnClick(i,p,n){}Init(){this.entity=new s,this.KeyOfEn="DTShowWay",this.AddGroup("A","日期查询格式"),this.Blank("0","字段方式（日期从，到）",this.Desc0),this.Blank("1","日期Tab页（月份、季度、年度）",this.Desc0),this.Blank("2","日期Tab页（月份、季度、年度、自定义）(未解析)",this.Desc0)}}export{tt as GPE_DTShowWay};
