var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-CaY3_Jh4.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-BhqKgDlh.js";import"./entry/index-CfdZBBFB-1731986039578.js";import"./vue-Cp3CQV_d.js";import"./antd-1i707usv.js";import"./FrmAdm-26J8YhKQ.js";import"./MapData-CLBPorgC.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-C5dSOMCz.js";import"./Collection-C1nP2-Vy.js";import"./PG_Group2Method-BG__QRH8.js";import"./PageBasePanelGroup-n16CK_h5.js";import"./GroupMethod-BHx2qAb8.js";import"./DBAccess-BMYLHD85.js";import"./SFTable-BuAuXYFR.js";import"./SFDBSrc-YDcOJhyC.js";import"./SFPara-cc3BAucH.js";import"./SFColumn-DnxlbGtB.js";import"./MapAttr-DqafV2PQ.js";import"./Events-D9tOL1Ad.js";import"./PCenter-C17HP2xx.js";import"./PowerCenter-CKnjRyfE.js";import"./Method-DJUv598k.js";import"./GloComm-DBHsXxNc.js";import"./FrmTrack-Bqpj-5tF.js";import"./SearchFKEnum-i9aZl6Ve.js";import"./GPE_ActiveDDL-5mI2kKfK.js";import"./MapExt-Oc4C-ZZe.js";import"./GPEActiveDDLSFTable-B3wZV9k5.js";import"./GPEActiveDDLSelfSetting-CstudopQ.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-tcWm4mro.js";import"./GPEAutoFullDLL-D4w4waw1.js";import"./GPEAutoFullDDLSFTable-BlznWVev.js";import"./DBRole-CFXjX86L.js";import"./GPE_FrmType-BAfE3lN4.js";import"./Flow-C4MTyXF4.js";import"./SelfCheck-rASZvwOk.js";import"./ByEmpNo-Bo1Q6a0U.js";class X extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期字段值 进行查询。
  
  #### 效果图
  ![输入图片说明](/resource/CCBill/SearchCond/SearchKeyData.png "屏幕截图.png")  
 `);o(this,"Desc1",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期时间值 进行查询。
  `);this.PageTitle="日期展示方式"}AfterSave(i,p){if(i==p)return null}BtnClick(i,p,n){}Init(){this.entity=new s,this.KeyOfEn="DTShowWay",this.AddGroup("A","日期查询格式"),this.Blank("0","字段方式（日期从，到）",this.Desc0),this.Blank("1","日期Tab页（月份、季度、年度）",this.Desc0),this.Blank("2","日期Tab页（月份、季度、年度、自定义）(未解析)",this.Desc0)}}export{X as GPE_DTShowWay};
