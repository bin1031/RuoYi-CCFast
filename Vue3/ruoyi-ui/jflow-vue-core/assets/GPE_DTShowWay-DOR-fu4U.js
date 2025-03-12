var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-CKEda1Fg.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-GET5GMH3.js";import"./entry/index-B2V5RcSP-1740100844139.js";import"./vue-Gs2A-FTJ.js";import"./antd-BjVZPC8d.js";import"./FrmAdm-D7KAeHtQ.js";import"./MapData-DNHTzcwB.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-CI2zUwxW.js";import"./Collection-DIliUyME.js";import"./PG_Group2Method-FTVtr-pT.js";import"./PageBasePanelGroup-DMkcrzKT.js";import"./GroupMethod-B0j2jcdd.js";import"./DBAccess-BTHnA1l4.js";import"./SFTable-Awmsd6-y.js";import"./SFDBSrc-BjcRSiKO.js";import"./SFPara-BhrArjH2.js";import"./SFColumn-DqF3OTnU.js";import"./MapAttr-CrtJErt9.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-DVlEo8rl.js";import"./PCenter-CkVNnPqZ.js";import"./PowerCenter-DKU_iFk-.js";import"./Method-ECKUp5xm.js";import"./GloComm-C_Iy-CYN.js";import"./FrmTrack-BF9AatgR.js";import"./SearchFKEnum-B5QCqziu.js";import"./GPE_ActiveDDL-Ctk43MRX.js";import"./MapExt-DeVhfmww.js";import"./GPEActiveDDLSFTable-BpFsvxPs.js";import"./GPEActiveDDLSelfSetting-BTyYtWah.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-BJEh6VO5.js";import"./GPEAutoFullDLL-ZKCvI1YM.js";import"./GPEAutoFullDDLSFTable-CoGThAz-.js";import"./DBRole-CfNoIvEZ.js";import"./GPE_FrmType-CjbVvdLV.js";import"./Flow-BSpq9yEr.js";import"./SelfCheck-sxbJV6d4.js";import"./ByEmpNo-qd-8zlis.js";import"./MapExtSearchCol-Dqx33_F7.js";class Z extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期字段值 进行查询。
  
  #### 效果图
  ![输入图片说明](./resource/CCBill/SearchCond/SearchKeyData.png "屏幕截图.png")  
 `);o(this,"Desc1",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期时间值 进行查询。
  `);this.PageTitle="日期展示方式"}AfterSave(i,p){if(i==p)return null}BtnClick(i,p,n){}Init(){this.entity=new s,this.KeyOfEn="DTShowWay",this.AddGroup("A","日期查询格式"),this.Blank("0","字段方式（日期从，到）",this.Desc0),this.Blank("1","日期Tab页（月份、季度、年度）",this.Desc0),this.Blank("2","日期Tab页（月份、季度、年度、自定义）(未解析)",this.Desc0)}}export{Z as GPE_DTShowWay};
