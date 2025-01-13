var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-gjKl27BJ.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-CL6NnNHz.js";import"./entry/index-C_RM7np7-1736749489674.js";import"./vue-CFLg8W-6.js";import"./antd-Bx0gJLvA.js";import"./FrmAdm-BdDJAyjX.js";import"./MapData-BbxVr6fM.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-D40ggEMK.js";import"./Collection-BovumQPT.js";import"./PG_Group2Method-C6TGNJ1U.js";import"./PageBasePanelGroup-Bgl9arVS.js";import"./GroupMethod-BiYG2Xt0.js";import"./DBAccess-09yUeO86.js";import"./SFTable-CVRf2lVj.js";import"./SFDBSrc-EUpGZjhG.js";import"./SFPara-BpQKt-U1.js";import"./SFColumn-379yQWjj.js";import"./MapAttr-DpxWWG8_.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-BTToeB0W.js";import"./PCenter-8GakYUvU.js";import"./PowerCenter-DbMkMcyy.js";import"./Method-rEvT0J5c.js";import"./GloComm-CLviCZho.js";import"./FrmTrack-Drld-fOL.js";import"./SearchFKEnum-jHBAG-vb.js";import"./GPE_ActiveDDL-DPtJcvoU.js";import"./MapExt-CWPuAlLF.js";import"./GPEActiveDDLSFTable-VSim1nw5.js";import"./GPEActiveDDLSelfSetting-B9_OwTJv.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-D0_dbsKu.js";import"./GPEAutoFullDLL-Dh0TJeuf.js";import"./GPEAutoFullDDLSFTable-j_YXtFbb.js";import"./DBRole-DV_Zb1ch.js";import"./GPE_FrmType-CDTZuOn6.js";import"./Flow-BaDZ1W-u.js";import"./SelfCheck-CjEHjbMW.js";import"./ByEmpNo-CXiZ2w3O.js";import"./MapExtSearchCol-x-skmUUF.js";class Z extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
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
