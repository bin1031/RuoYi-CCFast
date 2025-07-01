var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-qQwtBC1F.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-BCnS2zyc.js";import"./entry/index-Br7ZFFRK-1751329685562.js";import"./vue-BGZ6ssbR.js";import"./antd-rNwP4Z5g.js";import"./FrmAdm-BNXWckhW.js";import"./MapData-B5I_X0B5.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-CwuZPF6N.js";import"./Collection-BpE-Ozan.js";import"./PG_Group2Method-DApkR6LM.js";import"./PageBasePanelGroup-BXZICFzg.js";import"./GroupMethod-CZu5xUuG.js";import"./PCenter-CnTyoany.js";import"./PowerCenter-c31VqqJO.js";import"./Method-UREiT2a0.js";import"./SearchFKEnum-CWzkbRfG.js";import"./GPE_ActiveDDL-CX0kfQ_k.js";import"./MapExt-BrdOk0Xb.js";import"./GPEActiveDDLSFTable-Bxxh2rz6.js";import"./GPEActiveDDLSelfSetting-B4FVNAKv.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-Bn-F3b2E.js";import"./GPEAutoFullDLL-Df9sIevw.js";import"./GPEAutoFullDDLSFTable-5_c8Wqzh.js";import"./DBRole-BkG_ZIXK.js";import"./GPE_FrmType-F-36CNxx.js";import"./Flow-C9cyyz7L.js";import"./SelfCheck-eRxaMd0p.js";import"./ByEmpNo-xA2YOFwg.js";import"./MapExtSearchCol-BPZs1PSu.js";class z extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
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
