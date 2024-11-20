var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-Jz65_h9Z.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-D6R4gV51.js";import"./entry/index-ytfanBXK-1732083987494.js";import"./vue-DzcqfZyh.js";import"./antd-BwNFthHA.js";import"./FrmAdm-CF3yO601.js";import"./MapData-DaLPJ4UW.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-D5R_Pt3B.js";import"./Collection-y8S_FZwY.js";import"./PG_Group2Method-4AsJufNM.js";import"./PageBasePanelGroup-UpmJdJsn.js";import"./GroupMethod-Do8NJVmn.js";import"./DBAccess-DEWvn078.js";import"./SFTable-BWyQeNc0.js";import"./SFDBSrc-BDKpuJyk.js";import"./SFPara-D50YYHlb.js";import"./SFColumn-DAhqq_ze.js";import"./MapAttr-DUPVKZz0.js";import"./Events-D9tOL1Ad.js";import"./PCenter-BUxPazO9.js";import"./PowerCenter-C8AorwEM.js";import"./Method-D0oq9pUP.js";import"./GloComm-D0SXdiju.js";import"./FrmTrack-Cb17o2w2.js";import"./SearchFKEnum-DIDj18bR.js";import"./GPE_ActiveDDL-CdKNrzrY.js";import"./MapExt-kAilLlHo.js";import"./GPEActiveDDLSFTable-DUapHnei.js";import"./GPEActiveDDLSelfSetting-kCqme79t.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-Bgxf4TOs.js";import"./GPEAutoFullDLL-CJi8ZKIu.js";import"./GPEAutoFullDDLSFTable-BVeXNrZy.js";import"./DBRole-vZt7r40a.js";import"./GPE_FrmType-CL_6yCc1.js";import"./Flow-CFKd5HP-.js";import"./SelfCheck-DOTdDr6q.js";import"./ByEmpNo-C2RVu0vy.js";class X extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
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
