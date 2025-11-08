var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-33k4OHQe.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-BVt_K_J6.js";import"./entry/index-HS4fR-_V-1762592299580.js";import"./vue-DTi-L95t.js";import"./antd-DI4oMVqw.js";import"./FrmAdm-DDhs67XF.js";import"./MapData-C1-qmOvU.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-C1i6678r.js";import"./Collection-Bih9gPg9.js";import"./PG_Group2Method-BpgGX4ig.js";import"./PageBasePanelGroup-DAIeqr4z.js";import"./GroupMethod-DtQSNFf2.js";import"./PCenter-C6HYpBXT.js";import"./PowerCenter-LOr3Gq58.js";import"./Method-B7vFPuUl.js";import"./SearchFKEnum-Ct4YhQKL.js";import"./GPE_ActiveDDL-DGpfNqc2.js";import"./MapExt-CwK-eRK4.js";import"./GPEActiveDDLSelfSetting2025-B6cL3e_A.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-CFS7tAJ5.js";import"./GPEAutoFullDLL-C4sv-lVS.js";import"./GPEAutoFullDDLSFTable-BFMxMEc4.js";import"./DBRole-f15S0r5J.js";import"./GPE_FrmType-De4LZbbX.js";import"./Flow-BqUyAh-n.js";import"./SelfCheck-DvNKnSD_.js";import"./ByEmpNo-yXGmQHH2.js";import"./MapExtSearchCol-BoZZaVbv.js";class q extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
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
