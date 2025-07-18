var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-CVRajLdM.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-D0kIewRS.js";import"./entry/index-Bji4p783-1752833097746.js";import"./vue-Csu46N3s.js";import"./antd-B3yMtpc6.js";import"./FrmAdm-Dn0N1OxB.js";import"./MapData-dDbyvn_R.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-DL_IML1U.js";import"./Collection-BXXQqCtf.js";import"./PG_Group2Method-nVoJjCBz.js";import"./PageBasePanelGroup-C0mPwtrQ.js";import"./GroupMethod-kGOdXanr.js";import"./PCenter-wYweOPO-.js";import"./PowerCenter-DywWS0_5.js";import"./Method-By_gttqY.js";import"./SearchFKEnum-BXUrNfm5.js";import"./GPE_ActiveDDL-BvhgklxR.js";import"./MapExt-BmpJs54t.js";import"./GPEActiveDDLSFTable-C8avdBi0.js";import"./GPEActiveDDLSelfSetting-MYqlkAzn.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-DRGcA2vN.js";import"./GPEAutoFullDLL-rpS0R_nM.js";import"./GPEAutoFullDDLSFTable-xlfr6lyo.js";import"./DBRole-BeIvFkfO.js";import"./GPE_FrmType-CexJqWyR.js";import"./Flow-VbvkGZIJ.js";import"./SelfCheck-BlEUZJ-V.js";import"./ByEmpNo-CoFHLWro.js";import"./MapExtSearchCol-CQIxsM3f.js";class z extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期字段值 进行查询。
  
  #### 效果图
  ![输入图片说明](./resource/CCBill/SearchCond/SearchKeyData.png "屏幕截图.png")  
 `);o(this,"Desc1",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期时间值 进行查询。
  `);this.PageTitle="日期展示方式"}AfterSave(i,p){if(i==p)return null}BtnClick(i,p,n){}Init(){this.entity=new s,this.KeyOfEn="DTShowWay",this.AddGroup("A","日期查询格式"),this.Blank("0","字段方式（日期从，到）",this.Desc0),this.Blank("1","日期Tab页（月份、季度、年度）",this.Desc0),this.Blank("2","日期Tab页（月份、季度、年度、自定义）(未解析)",this.Desc0)}}export{z as GPE_DTShowWay};
