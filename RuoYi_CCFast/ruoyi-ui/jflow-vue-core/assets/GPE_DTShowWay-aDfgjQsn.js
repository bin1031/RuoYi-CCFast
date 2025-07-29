var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-QuHXY0Bj.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-B5v7Y2zM.js";import"./entry/index-UGeOqSxJ-1753747838344.js";import"./vue-Csu46N3s.js";import"./antd-BDYKjsnJ.js";import"./FrmAdm-BhEm5ONX.js";import"./MapData-DRahbwgw.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-ByLb2POl.js";import"./Collection-Cu68pehY.js";import"./PG_Group2Method-FzoNDkKF.js";import"./PageBasePanelGroup-BT-1gvaL.js";import"./GroupMethod-DFHVE6yi.js";import"./PCenter-Cfkqn-Pp.js";import"./PowerCenter-CGK8BX7o.js";import"./Method-C-AlruUw.js";import"./SearchFKEnum-ByMnvGCs.js";import"./GPE_ActiveDDL-ttvyY0b9.js";import"./MapExt-BduPeYKG.js";import"./GPEActiveDDLSFTable-CoMjcu-4.js";import"./GPEActiveDDLSelfSetting-D9796ksw.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-eWGqB3y0.js";import"./GPEAutoFullDLL-aKzYVnpj.js";import"./GPEAutoFullDDLSFTable-Br1Jewif.js";import"./DBRole-DYqbUQtw.js";import"./GPE_FrmType-Ce28sZp5.js";import"./Flow-XEUjRvim.js";import"./SelfCheck-CjRBW7X3.js";import"./ByEmpNo-BP8YlGCR.js";import"./MapExtSearchCol-BRg_h8hV.js";class z extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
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
