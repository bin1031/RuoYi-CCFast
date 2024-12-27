var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-gmA9inS3.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-QiUnm-Al.js";import"./entry/index-BCWrzsVG-1735294999673.js";import"./vue-Gs2A-FTJ.js";import"./antd-CYjn0DaE.js";import"./FrmAdm-Cfdg4HSu.js";import"./MapData-ByTZUO92.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-B4PxKGn5.js";import"./Collection-DLNzyH6s.js";import"./PG_Group2Method-CjJjZ2uz.js";import"./PageBasePanelGroup-DBSUgQlv.js";import"./GroupMethod-DqNy4ocj.js";import"./DBAccess-DTad-DLH.js";import"./SFTable-C_2SOo-I.js";import"./SFDBSrc-wqbIWIuu.js";import"./SFPara-Bf_eR331.js";import"./SFColumn-zpgHf3pY.js";import"./MapAttr-Ct-effyk.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-BTToeB0W.js";import"./PCenter-BGUlz3gL.js";import"./PowerCenter-CXmwgU3G.js";import"./Method-ByYaVhqi.js";import"./GloComm-CYGeF-j2.js";import"./FrmTrack-C_2K7i1Y.js";import"./SearchFKEnum-BlqVd-QP.js";import"./GPE_ActiveDDL-CwPzplwn.js";import"./MapExt-zLo_2xBw.js";import"./GPEActiveDDLSFTable-PWWOe0yt.js";import"./GPEActiveDDLSelfSetting-BLE7gf8X.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-XDS-gy6F.js";import"./GPEAutoFullDLL-Dwoqn1rd.js";import"./GPEAutoFullDDLSFTable-Dlk5VGMy.js";import"./DBRole-DRNFyphz.js";import"./GPE_FrmType-Di-K00aX.js";import"./Flow-BCWnh5sF.js";import"./SelfCheck-CIin9ibV.js";import"./ByEmpNo-tHPJeTHE.js";class Y extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期字段值 进行查询。
  
  #### 效果图
  ![输入图片说明](/resource/CCBill/SearchCond/SearchKeyData.png "屏幕截图.png")  
 `);o(this,"Desc1",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期时间值 进行查询。
  `);this.PageTitle="日期展示方式"}AfterSave(i,p){if(i==p)return null}BtnClick(i,p,n){}Init(){this.entity=new s,this.KeyOfEn="DTShowWay",this.AddGroup("A","日期查询格式"),this.Blank("0","字段方式（日期从，到）",this.Desc0),this.Blank("1","日期Tab页（月份、季度、年度）",this.Desc0),this.Blank("2","日期Tab页（月份、季度、年度、自定义）(未解析)",this.Desc0)}}export{Y as GPE_DTShowWay};
