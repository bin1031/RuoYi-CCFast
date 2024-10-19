var e=Object.defineProperty;var m=(i,r,t)=>r in i?e(i,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[r]=t;var o=(i,r,t)=>m(i,typeof r!="symbol"?r+"":r,t);import{F as s}from"./FrmBill-CtuLkJAO.js";import{PageBaseGroupEdit as n}from"./PageBaseGroupEdit-CeqWY_eH.js";import"./entry/index-DP0_HBWS-1729348513419.js";import"./vue-DGeTOT5N.js";import"./antd-DTUppLOT.js";import"./FrmAdm-Cuiy6ICI.js";import"./MapData-DBfbwNFO.js";import"./EnumLab-CzismWql.js";import"./SysEvent-Hxs3mP9f.js";import"./Collection-BxJdNESB.js";import"./PG_Group2Method-Cwow97NH.js";import"./PageBasePanelGroup-a5SWdwc1.js";import"./GroupMethod-B5ved5Fn.js";import"./DBAccess-BN6KXAxF.js";import"./SFTable-CDCitgij.js";import"./SFDBSrc-BKUggsgR.js";import"./SFPara-BGM5mU4P.js";import"./SFColumn-DF3Ii5m3.js";import"./MapAttr-D0muQFTf.js";import"./Events-D9tOL1Ad.js";import"./PCenter-CSvG-zK6.js";import"./PowerCenter-uxhyLhVb.js";import"./Method-D7ROy2Ld.js";import"./GloComm-LubVU4Tp.js";import"./FrmTrack-Dg_p8-L8.js";import"./SearchFKEnum-BK9IBL5O.js";import"./GPE_ActiveDDL-BYlW0NHH.js";import"./MapExt-B3C3Ytlo.js";import"./GPEActiveDDLSFTable-DwX_CAR-.js";import"./GPEActiveDDLSelfSetting-BR_QOYb8.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-CZskTMFH.js";import"./GPEAutoFullDLL-AHQOiLrd.js";import"./GPEAutoFullDDLSFTable-DpvUjn1_.js";import"./DBRole-DiIGqX8v.js";import"./GPE_FrmType-BsZXImcU.js";import"./Flow-CCxJIQC8.js";import"./SelfCheck-B0oZ-z7i.js";import"./ByEmpNo-CwjG-J7d.js";class X extends n{constructor(){super("GPE_SearchKey");o(this,"Desc0",`
  #### 帮助
  - 关键字查询是接受用户输入一个关键字，在整个报表的显示列中使用like查询(外键、枚举、数值类型的除外)
  - 关键字搜索提示, 默认为:请输入关键字...
  #### 效果图
  -  ![输入图片说明](/src/resource/CCBill/SearchCond/SearchKey.png "屏幕截图.png")  
 `);o(this,"Desc1",`
  #### 帮助
  - 选择特定字段，在报表中根据 like 模糊查询
  #### 配置图
  ![输入图片说明](/src/resource/CCBill/SearchCond/StringSearchKeysetting.png "屏幕截图.png")  
  #### 效果图
  ![输入图片说明](/src/resource/CCBill/SearchCond/StringSearchKey.png "屏幕截图.png")  
  `);this.PageTitle="关键字查询"}AfterSave(t,p){if(t==p)return null}BtnClick(t,p,c){}Init(){this.entity=new s,this.KeyOfEn="IsSearchKey",this.AddGroup("A","关键字查询"),this.Blank("0","不设置","不设置"),this.Blank("1","全部关键字查询",this.Desc0)}}export{X as GPE_SearchKey};
