var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-BWLPpOBc.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-Cp8ZmZHV.js";import"./entry/index-DdcqAyfM-1743557192760.js";import"./vue-B6GVRDGm.js";import"./antd-sjPPzB7V.js";import"./FrmAdm-jRQreKIU.js";import"./MapData-B4DpqbPE.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-CPTdXj4m.js";import"./Collection-CgPU_VuV.js";import"./PG_Group2Method-DtgIM72O.js";import"./PageBasePanelGroup-DEB8zMy9.js";import"./GroupMethod-C_289eGS.js";import"./DBAccess-DOVxkPkU.js";import"./SFTable-BP5VkBdf.js";import"./SFDBSrc-nn98xxDy.js";import"./SFPara-BRsfx97o.js";import"./SFColumn-CixwXqkD.js";import"./MapAttr-DY6loZFI.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-CD3_17zK.js";import"./PCenter-Y1Rk_qMf.js";import"./PowerCenter-BpMqVGE8.js";import"./Method-DRv3U_NA.js";import"./GloComm-CEzuEPaV.js";import"./FrmTrack-BRSzEjix.js";import"./SearchFKEnum-Bpcm2h3O.js";import"./GPE_ActiveDDL-Bk65U8dY.js";import"./MapExt-CnYZs2m2.js";import"./GPEActiveDDLSFTable-B9Dpli62.js";import"./GPEActiveDDLSelfSetting-IgnzNPo-.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-CXhzK6ri.js";import"./GPEAutoFullDLL-BSOVJRUO.js";import"./GPEAutoFullDDLSFTable-Clp0tfMV.js";import"./DBRole-DgFoK1Dc.js";import"./GPE_FrmType-CUVO-Gpx.js";import"./Flow-L5KwW88X.js";import"./SelfCheck-Cn44ovEU.js";import"./ByEmpNo-p69v14TL.js";import"./MapExtSearchCol-BON0fM0Y.js";class Z extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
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
