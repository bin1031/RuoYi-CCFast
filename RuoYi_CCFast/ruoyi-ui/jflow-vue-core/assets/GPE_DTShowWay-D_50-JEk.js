var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-CpEVyAxH.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-BOIRpTjj.js";import"./entry/index-Buhqu8bR-1757646854002.js";import"./vue-DIUZ-5Ar.js";import"./antd-CT8yTubd.js";import"./FrmAdm-5DmvgjqD.js";import"./MapData-DHDGJX43.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-CfWA4k0t.js";import"./Collection-3Jy-Nl_M.js";import"./PG_Group2Method-D_6sa013.js";import"./PageBasePanelGroup-BSJBqsQT.js";import"./GroupMethod-BAUsV6J1.js";import"./PCenter-DBg6toNq.js";import"./PowerCenter-CixhTQR3.js";import"./Method-DeI8cBeL.js";import"./SearchFKEnum-CVTFflDV.js";import"./GPE_ActiveDDL-C9bQUS-f.js";import"./MapExt-BovfQ7TZ.js";import"./GPEActiveDDLSFTable-CEc3zSsh.js";import"./GPEActiveDDLSelfSetting-C8uHax9S.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-Bk7ovt5b.js";import"./GPEAutoFullDLL-D4m3uJQN.js";import"./GPEAutoFullDDLSFTable-BbF_kpjH.js";import"./DBRole-iWinnC__.js";import"./GPE_FrmType-BHx7QlTd.js";import"./Flow-D5gF71iz.js";import"./SelfCheck-BoNblqW3.js";import"./ByEmpNo-DXeygEFu.js";import"./MapExtSearchCol-uVC3ZzVK.js";class z extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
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
