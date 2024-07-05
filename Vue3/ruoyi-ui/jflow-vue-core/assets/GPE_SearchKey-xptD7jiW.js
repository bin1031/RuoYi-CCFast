var p=Object.defineProperty;var m=(i,r,t)=>r in i?p(i,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[r]=t;var e=(i,r,t)=>m(i,typeof r!="symbol"?r+"":r,t);import{F as s}from"./FrmDict-DEfuTxHq.js";import{PageBaseGroupEdit as n}from"./PageBaseGroupEdit-Ck8jgEW6.js";import"./entry/index-Q52-NmJg-1720170390331.js";import"./vue-C-gSZsqJ.js";import"./antd-ByTyTWuI.js";import"./FrmAdm-VynwOyld.js";import"./MapData-DWeTOcEI.js";import"./EnumLab-C2seK_qd.js";import"./GloComm-Cfu0YY5Z.js";import"./FrmTrack-CY3ABRJM.js";import"./DBAccess-B2AubMmQ.js";import"./SysEvent-CKwnHoPM.js";import"./Collection-wR1CQ_WG.js";import"./PG_Group2Method-DYnhVRuR.js";import"./PageBasePanelGroup-CPJc1fAD.js";import"./GroupMethod-BJKCLBrm.js";import"./PCenter-68LSToiB.js";import"./PowerCenter-Dq6U-74_.js";import"./Method-XBBXPTno.js";import"./SearchFKEnum-u5GFGw2K.js";import"./GPE_ActiveDDL-BQVE3IdX.js";import"./GPEActiveDDLSFTable-C90KKlog.js";import"./GPEActiveDDLSelfSetting-CanOrQ_F.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-Dxsj5DX5.js";import"./GPEAutoFullDLL-HAGGncbe.js";import"./GPEAutoFullDDLSFTable-Ce7o8S20.js";import"./DBRole-CCpVOWyh.js";import"./RecReadonly-BdPeWpgS.js";import"./GPE_FrmType-DR6JJ4M0.js";class z extends n{constructor(){super("GPE_SearchKey");e(this,"Desc0",`
  #### 帮助
  - 关键字查询是接受用户输入一个关键字，在整个报表的显示列中使用like查询(外键、枚举、数值类型的除外)
  - 关键字搜索提示, 默认为:请输入关键字...
  #### 效果图
  -  ![输入图片说明](/src/resource/CCBill/SearchCond/SearchKey.png "屏幕截图.png")  
 `);e(this,"Desc1",`
  #### 帮助
  - 选择特定字段，在报表中根据 like 模糊查询
  #### 配置图
  ![输入图片说明](/src/resource/CCBill/SearchCond/StringSearchKeysetting.png "屏幕截图.png")  
  #### 效果图
  ![输入图片说明](/src/resource/CCBill/SearchCond/StringSearchKey.png "屏幕截图.png")  
  `);this.PageTitle="关键字查询"}AfterSave(t,o){if(t==o)return null}BtnClick(t,o,c){}Init(){this.entity=new s,this.KeyOfEn="IsSearchKey",this.AddGroup("A","关键字查询"),this.Blank("0","不设置","不设置"),this.Blank("1","全部关键字查询",this.Desc0)}}export{z as GPE_SearchKey};
