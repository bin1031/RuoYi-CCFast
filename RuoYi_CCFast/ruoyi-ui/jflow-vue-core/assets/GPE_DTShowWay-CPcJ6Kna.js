var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-Iayn14Zd.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-Cvrb-_w3.js";import"./entry/index-D6-ypoeZ-1757859415989.js";import"./vue-Csu46N3s.js";import"./antd-Bb2oDYpU.js";import"./FrmAdm-gKfyjgOZ.js";import"./MapData-mJ2zUrpb.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-BdTuvumJ.js";import"./Collection-3wnSHHxA.js";import"./PG_Group2Method-CD1w3TFz.js";import"./PageBasePanelGroup-HdFlyHh-.js";import"./GroupMethod-D2Enf6Lu.js";import"./PCenter-Ch-eaaoC.js";import"./PowerCenter-C7__CwVf.js";import"./Method-C_rGuWV0.js";import"./SearchFKEnum-6YCwhrwg.js";import"./GPE_ActiveDDL-_qLSju-v.js";import"./MapExt-DWBaimOb.js";import"./GPEActiveDDLSFTable-DQeik4BW.js";import"./GPEActiveDDLSelfSetting-BlUlpbXr.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-WGMMEjT0.js";import"./GPEAutoFullDLL-ga09GpAY.js";import"./GPEAutoFullDDLSFTable-B16bjhj8.js";import"./DBRole-BSJ24WzH.js";import"./GPE_FrmType-CTl8cy8V.js";import"./Flow-DT1e3Pky.js";import"./SelfCheck-Pe5KLsXg.js";import"./ByEmpNo-CTIi0e6m.js";import"./MapExtSearchCol-AMl0VXWY.js";class z extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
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
