var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-Cl6D7HKy.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-BlREbqPM.js";import"./entry/index-CrOumEr0-1756890935465.js";import"./vue-DIUZ-5Ar.js";import"./antd-MhMRpmW_.js";import"./FrmAdm-8qIT-EXp.js";import"./MapData-CG6JtMS0.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-BAvGUSoi.js";import"./Collection-Bvfg8Blk.js";import"./PG_Group2Method-CpDioxNg.js";import"./PageBasePanelGroup-DGg6VyXJ.js";import"./GroupMethod-Ba_-TITO.js";import"./PCenter-ZnmEMt07.js";import"./PowerCenter-Dz-VttU7.js";import"./Method-D5-Rj_dE.js";import"./SearchFKEnum-DAEwXHXH.js";import"./GPE_ActiveDDL-fnj5W1ES.js";import"./MapExt-DnV1eGsS.js";import"./GPEActiveDDLSFTable-D5jdK_En.js";import"./GPEActiveDDLSelfSetting-CMp7CCZP.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-D5AfM1gk.js";import"./GPEAutoFullDLL-B8resKW3.js";import"./GPEAutoFullDDLSFTable-C6GKA3dh.js";import"./DBRole-Cpwe7mx8.js";import"./GPE_FrmType-BvHkJgiE.js";import"./Flow-BppBKYfh.js";import"./SelfCheck-4kNaU6NX.js";import"./ByEmpNo-Q7B4cosp.js";import"./MapExtSearchCol-CCz9AgPZ.js";class z extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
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
