var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-CgDC87rk.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-D2pJ6mnC.js";import"./entry/index-CinVnSFM-1743393561289.js";import"./vue-w_TgOjuH.js";import"./antd-3rgsTWO0.js";import"./FrmAdm-hbi_UsOP.js";import"./MapData-DjqcfISF.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-O9BZG3rD.js";import"./Collection-D5WOcbZq.js";import"./PG_Group2Method-Dojms0he.js";import"./PageBasePanelGroup-JBVygOuk.js";import"./GroupMethod-YhMVqLWM.js";import"./DBAccess-DuHyOzBh.js";import"./SFTable-BCTj0JAA.js";import"./SFDBSrc-BeVQeYSJ.js";import"./SFPara-yhY7yWkf.js";import"./SFColumn-D9xpTFLJ.js";import"./MapAttr-4ArVNfy0.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-CD3_17zK.js";import"./PCenter-CiHsNMsb.js";import"./PowerCenter-DDgY52rm.js";import"./Method-CMKRXpXu.js";import"./GloComm-BvCxMmIj.js";import"./FrmTrack-Dg7HjB8g.js";import"./SearchFKEnum-Cv85yLz7.js";import"./GPE_ActiveDDL-DN6veThH.js";import"./MapExt-BH2nZnU8.js";import"./GPEActiveDDLSFTable-e9GBjKeh.js";import"./GPEActiveDDLSelfSetting-mPX4TvBN.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-Drqpax51.js";import"./GPEAutoFullDLL-c_wxfOH8.js";import"./GPEAutoFullDDLSFTable-BOqBk5rW.js";import"./DBRole-DuJ-9bbY.js";import"./GPE_FrmType-CZFhNkJQ.js";import"./Flow-CBBdyOyc.js";import"./SelfCheck-XubkyQwJ.js";import"./ByEmpNo-DHzELaPG.js";import"./MapExtSearchCol-CGKbmZvC.js";class Z extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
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
