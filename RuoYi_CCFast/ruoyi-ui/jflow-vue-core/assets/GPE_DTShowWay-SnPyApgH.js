var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-DfJU2vnV.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-Ccfb3zj2.js";import"./entry/index-LSLZDryC-1760315960165.js";import"./vue-DTi-L95t.js";import"./antd-Dt_EHnxm.js";import"./FrmAdm-CwfAT3-G.js";import"./MapData-CqRwRjLg.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-D-Ns5Jd7.js";import"./Collection-g2t1Bfn4.js";import"./PG_Group2Method-CdDQy9zm.js";import"./PageBasePanelGroup-mb6pAEUo.js";import"./GroupMethod-BcWB1p5A.js";import"./PCenter-KAk86c88.js";import"./PowerCenter-CcBPtVW8.js";import"./Method-Dzq0aEkd.js";import"./SearchFKEnum-DsMZBLSe.js";import"./GPE_ActiveDDL-W2832_2-.js";import"./MapExt-CFXNjiDj.js";import"./GPEActiveDDLSelfSetting2025-De4sq3oA.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-1Dc57o55.js";import"./GPEAutoFullDLL-Dzza5MkY.js";import"./GPEAutoFullDDLSFTable-PeWwgjzz.js";import"./DBRole-MdXnzLcE.js";import"./GPE_FrmType-DkeVrUcu.js";import"./Flow-BjShIOBZ.js";import"./SelfCheck-oPL7SwQR.js";import"./ByEmpNo-CodBtKUN.js";import"./MapExtSearchCol-DZ7eRJhK.js";class q extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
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
