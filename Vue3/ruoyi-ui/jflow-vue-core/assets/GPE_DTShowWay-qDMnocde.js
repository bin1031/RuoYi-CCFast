var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-DPbyVlYg.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-DwMtrQzx.js";import"./entry/index-ClMVyFCx-1734606880362.js";import"./vue-Gs2A-FTJ.js";import"./antd-CGsyqbj-.js";import"./FrmAdm-GG2Sdiqj.js";import"./MapData-Bga4ACiT.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-CRrrKBc3.js";import"./Collection-DCpq92n2.js";import"./PG_Group2Method-BhbsSqnG.js";import"./PageBasePanelGroup-CX0iRaOl.js";import"./GroupMethod-CYcKcdIm.js";import"./DBAccess-BzeJokyD.js";import"./SFTable-B5qUDEtv.js";import"./SFDBSrc-KTU1Ptk_.js";import"./SFPara-Dw_oC4eD.js";import"./SFColumn-BX6Whyi9.js";import"./MapAttr-ulEDzpGT.js";import"./Events-D9tOL1Ad.js";import"./PCenter-DMVHDh6R.js";import"./PowerCenter-SJ862fys.js";import"./Method-DpcTYOaH.js";import"./GloComm-wlibZRmo.js";import"./FrmTrack-CUPs3doh.js";import"./SearchFKEnum-DZtr3bUa.js";import"./GPE_ActiveDDL-pDHWTLYR.js";import"./MapExt-1ti1VuOW.js";import"./GPEActiveDDLSFTable-D8CZWsdV.js";import"./GPEActiveDDLSelfSetting-Fi3XVjrz.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-BLYa7Jr5.js";import"./GPEAutoFullDLL-CgcdjD1i.js";import"./GPEAutoFullDDLSFTable-CHXF3YiK.js";import"./DBRole-Ce9MhhRc.js";import"./GPE_FrmType-i3nl62C5.js";import"./Flow-CH1E7HA5.js";import"./SelfCheck-DhRYYt_9.js";import"./ByEmpNo-c1l_lrOg.js";class X extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期字段值 进行查询。
  
  #### 效果图
  ![输入图片说明](/resource/CCBill/SearchCond/SearchKeyData.png "屏幕截图.png")  
 `);o(this,"Desc1",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期时间值 进行查询。
  `);this.PageTitle="日期展示方式"}AfterSave(i,p){if(i==p)return null}BtnClick(i,p,n){}Init(){this.entity=new s,this.KeyOfEn="DTShowWay",this.AddGroup("A","日期查询格式"),this.Blank("0","字段方式（日期从，到）",this.Desc0),this.Blank("1","日期Tab页（月份、季度、年度）",this.Desc0),this.Blank("2","日期Tab页（月份、季度、年度、自定义）(未解析)",this.Desc0)}}export{X as GPE_DTShowWay};
