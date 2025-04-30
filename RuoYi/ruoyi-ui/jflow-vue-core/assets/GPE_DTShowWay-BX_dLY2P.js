var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-C8XktAIT.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-CC2uT0mj.js";import"./entry/index-Bc3rJUcx-1745985089950.js";import"./vue-B6GVRDGm.js";import"./antd-QThCgqNC.js";import"./FrmAdm-Bz9621Ax.js";import"./MapData-DtLgc7p-.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-CB_gPeLy.js";import"./Collection-BUCn8nKU.js";import"./PG_Group2Method-DaHXmQMa.js";import"./PageBasePanelGroup-CFPwitQW.js";import"./GroupMethod-DxvPPlnX.js";import"./DBAccess-DJOUBYoW.js";import"./SFTable-DxfiHaCG.js";import"./SFDBSrc-BQZ9oKkY.js";import"./SFPara-CQJok7Wg.js";import"./SFColumn-Ckujn6gx.js";import"./DataBankBase-6gBHgLwA.js";import"./MapAttr-BrbcU94i.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-CD3_17zK.js";import"./PCenter-CtOcc3Nl.js";import"./PowerCenter-nJknZX_I.js";import"./Method-OSCttrl5.js";import"./GloComm-DLJoKZl_.js";import"./FrmTrack-C0eYsR7F.js";import"./SearchFKEnum-DmfoOiJ8.js";import"./GPE_ActiveDDL-D_g0m0qu.js";import"./MapExt-BRAIosRI.js";import"./GPEActiveDDLSFTable-BmBuhQpg.js";import"./GPEActiveDDLSelfSetting-CZY6B0ao.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-D_vSskhp.js";import"./GPEAutoFullDLL-B8irRAt6.js";import"./GPEAutoFullDDLSFTable-CvYVOIXO.js";import"./DBRole-N0Ohp7Wt.js";import"./GPE_FrmType-XhWDuMcp.js";import"./Flow-B4L_MZaf.js";import"./SelfCheck-4GQPQzQN.js";import"./ByEmpNo-Dff5ezdI.js";import"./MapExtSearchCol-Ddd86pEP.js";class $ extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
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
