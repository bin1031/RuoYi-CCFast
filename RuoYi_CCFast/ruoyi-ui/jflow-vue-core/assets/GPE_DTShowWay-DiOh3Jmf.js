var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-CUJvs__t.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-D4g2cVVi.js";import"./entry/index-CRUJf3SL-1751357610276.js";import"./vue-BGZ6ssbR.js";import"./antd-rNwP4Z5g.js";import"./FrmAdm-D5qCT1JN.js";import"./MapData-WutwKWmx.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-CQDstZdR.js";import"./Collection-CQw1vy55.js";import"./PG_Group2Method-LNrQ5n8I.js";import"./PageBasePanelGroup-57IpVWCm.js";import"./GroupMethod-B2VH-MQE.js";import"./PCenter-C1E-zHek.js";import"./PowerCenter-FPc-Ggdp.js";import"./Method-DWrJvTzf.js";import"./SearchFKEnum-DyiVviqf.js";import"./GPE_ActiveDDL-CrZWbni5.js";import"./MapExt-D2-K-Irg.js";import"./GPEActiveDDLSFTable-CsMKcDqU.js";import"./GPEActiveDDLSelfSetting-QtFZmiMQ.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-tnL_f4yj.js";import"./GPEAutoFullDLL-DOAQm6-V.js";import"./GPEAutoFullDDLSFTable-DRnLTTXZ.js";import"./DBRole-Coh4tuNt.js";import"./GPE_FrmType-xB1WpOq2.js";import"./Flow-2oMPt6Gr.js";import"./SelfCheck-C-vK73pK.js";import"./ByEmpNo-UoxweOmA.js";import"./MapExtSearchCol-BbPCJXBF.js";class z extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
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
