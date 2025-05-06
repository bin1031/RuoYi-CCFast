var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-B8rjFXwR.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-CDRbGw5S.js";import"./entry/index-Dlt4hxz0-1746501533038.js";import"./vue-B6GVRDGm.js";import"./antd-QThCgqNC.js";import"./FrmAdm-BdAlyMeX.js";import"./MapData-CDRQLhjy.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-TKxbdcrR.js";import"./Collection-0__AvnOv.js";import"./PG_Group2Method-DOzOVKsd.js";import"./PageBasePanelGroup-BStG9Ift.js";import"./GroupMethod-BZ_ntp4R.js";import"./DBAccess-BAgl7LJ0.js";import"./SFTable-ZgGTlSqP.js";import"./SFDBSrc-pk7k2z4M.js";import"./SFPara-Cn30XUIo.js";import"./SFColumn-BCe1PXVP.js";import"./DataBankBase-CmUrVuC0.js";import"./MapAttr-DZtdphUi.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-CD3_17zK.js";import"./PCenter-B8eioh4J.js";import"./PowerCenter-D6sSTpnG.js";import"./Method-D3LKqKyZ.js";import"./GloComm-CJWM31jc.js";import"./FrmTrack-cVlCZLtC.js";import"./SearchFKEnum-CQvsSQDv.js";import"./GPE_ActiveDDL-Oc5AJjGD.js";import"./MapExt-B3tDazhB.js";import"./GPEActiveDDLSFTable-9V4NJTmI.js";import"./GPEActiveDDLSelfSetting-BAbGGlhJ.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-xPjcfS2d.js";import"./GPEAutoFullDLL-B6BTeC-V.js";import"./GPEAutoFullDDLSFTable-QSRLGbmd.js";import"./DBRole-B_1m1cEO.js";import"./GPE_FrmType-D-wwcYED.js";import"./Flow-C6nfKyrl.js";import"./SelfCheck-BE3vtXDQ.js";import"./ByEmpNo-DQ9xHtxE.js";import"./MapExtSearchCol-DIe0jnsd.js";class $ extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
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
