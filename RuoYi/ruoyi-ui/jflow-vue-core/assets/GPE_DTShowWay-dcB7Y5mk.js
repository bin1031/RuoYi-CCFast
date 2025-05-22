var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-CO-S7PJq.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit--zSnU1kf.js";import"./entry/index-pT62r08q-1747883269758.js";import"./vue-Cq3Pb0-u.js";import"./antd-CBKdbJw_.js";import"./FrmAdm-DM5qvrzi.js";import"./MapData-Dd7S6hY6.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-Bc-TCmDg.js";import"./Collection-Jhhed8D-.js";import"./PG_Group2Method-CGs-leEF.js";import"./PageBasePanelGroup-BnNzaExt.js";import"./GroupMethod-CopwXSih.js";import"./DBAccess-BfZvoPnS.js";import"./SFTable-B9B7tBa4.js";import"./SFDBSrc-BPwpgXHy.js";import"./SFPara-9QyePwJI.js";import"./SFColumn-DLZEaIxs.js";import"./DataBankBase-MoVj1Xi1.js";import"./MapAttr-Hcfp0v4H.js";import"./Events-BL1bqY0F.js";import"./GloDBSrcHelper-By3LKfe3.js";import"./PCenter-DAtqCZyP.js";import"./PowerCenter-Bl9LKPv0.js";import"./Method-CSNj23IK.js";import"./GloComm-dpMIM0e4.js";import"./FrmTrack-BbWWZCaI.js";import"./SearchFKEnum-CuQT9Hdb.js";import"./GPE_ActiveDDL-DWnk2JSx.js";import"./MapExt-DRECzViH.js";import"./GPEActiveDDLSFTable-DbUx0XhY.js";import"./GPEActiveDDLSelfSetting-SODWoke9.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-_Tf995TH.js";import"./GPEAutoFullDLL-C1NmrRbl.js";import"./GPEAutoFullDDLSFTable-Cq1TPs38.js";import"./DBRole-B9FSH09m.js";import"./GPE_FrmType-AQlzkNoF.js";import"./Flow-klJT8pK4.js";import"./SelfCheck-DAudP8VZ.js";import"./ByEmpNo-BTmenDYp.js";import"./MapExtSearchCol-B-DN2qIK.js";class $ extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期字段值 进行查询。
  
  #### 效果图
  ![输入图片说明](./resource/CCBill/SearchCond/SearchKeyData.png "屏幕截图.png")  
 `);o(this,"Desc1",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期时间值 进行查询。
  `);this.PageTitle="日期展示方式"}AfterSave(i,p){if(i==p)return null}BtnClick(i,p,n){}Init(){this.entity=new s,this.KeyOfEn="DTShowWay",this.AddGroup("A","日期查询格式"),this.Blank("0","字段方式（日期从，到）",this.Desc0),this.Blank("1","日期Tab页（月份、季度、年度）",this.Desc0),this.Blank("2","日期Tab页（月份、季度、年度、自定义）(未解析)",this.Desc0)}}export{$ as GPE_DTShowWay};
