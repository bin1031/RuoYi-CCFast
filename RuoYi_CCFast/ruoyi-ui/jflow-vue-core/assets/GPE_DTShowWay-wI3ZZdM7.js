var a=Object.defineProperty;var e=(r,t,i)=>t in r?a(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as m}from"./FrmBill-BD0T12Rn.js";import{PageBaseGroupEdit as s}from"./PageBaseGroupEdit-XA5NiGIs.js";import"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./FrmAdm-6C8WX9pQ.js";import"./MapData-LaKCjg3t.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-BQ5C-aip.js";import"./Collection-BKD-UG82.js";import"./PG_Group2Method-Bx6IvZix.js";import"./PageBasePanelGroup-D8t1ppBa.js";import"./GroupMethod-B6JlDYW7.js";import"./PCenter-lBIa8GRF.js";import"./PowerCenter-BpNmIED5.js";import"./Method-Cy8oGRVC.js";import"./SearchFKEnum-kTnKDoVS.js";import"./GPE_ActiveDDL-qKS63HqT.js";import"./MapExt-BqYiDMSK.js";import"./GPEActiveDDLSelfSetting2025-BOprWPrV.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-BFk2t7lw.js";import"./GPEAutoFullDLL-tG_HBYiE.js";import"./GPEAutoFullDDLSFTable-C00b6aW8.js";import"./DBRole-B6JKZcY7.js";import"./GPE_FrmType-BDpeQFC4.js";import"./Flow-TIiSVH0F.js";import"./SelfCheck-CqPmv70J.js";import"./ByEmpNo-BG9Idr9q.js";import"./MapExtSearchCol-BBg9rUmM.js";class q extends s{constructor(){super("GPE_DTShowWay");o(this,"DescFieldWay",`
  #### 字段方式（日期从，到）
  - 使用"日期从"和"日期到"两个字段进行日期范围查询。
  - 用户需要手动选择开始日期和结束日期。
  - 在报表中根据日期字段值进行范围查询。
  #### 使用场景
  - 需要精确的日期范围查询
  - 需要查询任意日期范围
  - 适用于需要灵活选择日期的场景
  #### 效果图
  ![输入图片说明](./resource/CCBill/SearchCond/SearchKeyData.png "屏幕截图.png")  
  `);o(this,"DescTabWay",`
  #### 日期Tab页（月份、季度、年度）
  - 使用Tab页快速选择常用的日期范围。
  - 支持快速选择：本月、本季度、本年等。
  - 按照选择的日期型字段进行查询。
  - 在报表中根据日期字段值进行查询。
  #### Tab页选项
  - **月份**：本月、上月、近3个月等
  - **季度**：本季度、上季度、近2个季度等
  - **年度**：本年、上年、近3年等
  #### 使用场景
  - 需要快速选择常用日期范围
  - 适用于报表查询、统计分析等场景
  - 提高用户操作效率
  #### 效果图
  ![输入图片说明](./resource/CCBill/SearchCond/SearchKeyData.png "屏幕截图.png")  
  `);this.PageTitle="日期展示方式"}Init(){this.entity=new m,this.KeyOfEn="DTShowWay",this.AddGroup("A","日期查询格式"),this.Blank("0","字段方式（日期从，到）",this.DescFieldWay),this.Blank("1","日期Tab页（月份、季度、年度）",this.DescTabWay),this.Blank("2","日期Tab页（月份、季度、年度、自定义）(未解析)",this.DescTabWay)}AfterSave(i,p){if(i==p)return null}BtnClick(i,p,n){}}export{q as GPE_DTShowWay};
