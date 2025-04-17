var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-BEOdwExo.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-CMX21smB.js";import"./entry/index-UPvV1eud-1744855712139.js";import"./vue-DEq9IAYv.js";import"./antd-CuKVyN6-.js";import"./FrmAdm-DOiATmEm.js";import"./MapData-B1KZs4To.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-DO2ODVTE.js";import"./Collection-DT0aPGaP.js";import"./PG_Group2Method-CUML7HyE.js";import"./PageBasePanelGroup-Z91dWcWK.js";import"./GroupMethod-Q8rY37BA.js";import"./DBAccess-C4BVhNyY.js";import"./SFTable-BAPQE70w.js";import"./SFDBSrc-BXTNwHWr.js";import"./SFPara-De14j-ew.js";import"./SFColumn-BQ49BbaL.js";import"./DataBankBase-CesfW9TG.js";import"./MapAttr-CqupD4Td.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-CD3_17zK.js";import"./PCenter-B0Es-7kB.js";import"./PowerCenter-OzHxRqfA.js";import"./Method-4v3IhUte.js";import"./GloComm-C0mZ-cog.js";import"./FrmTrack-D07gdNul.js";import"./SearchFKEnum-Bde0Pa0b.js";import"./GPE_ActiveDDL-CiKX0Nwk.js";import"./MapExt-C0iHfkDs.js";import"./GPEActiveDDLSFTable-DjW17-cg.js";import"./GPEActiveDDLSelfSetting-Cjs4UQAA.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-ptQEG_f6.js";import"./GPEAutoFullDLL-DoDvmYOM.js";import"./GPEAutoFullDDLSFTable-DjapHg8Y.js";import"./DBRole-DgvEDy9N.js";import"./GPE_FrmType-GnrMTLW_.js";import"./Flow-D_sN3E8W.js";import"./SelfCheck-C_x5vOB0.js";import"./ByEmpNo-CUp3Ohn2.js";import"./MapExtSearchCol-A8N3F3Uf.js";class $ extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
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
