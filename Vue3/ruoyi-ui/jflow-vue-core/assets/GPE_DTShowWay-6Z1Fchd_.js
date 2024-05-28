var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>(e(r,typeof t!="symbol"?t+"":t,i),i);import{F as s}from"./FrmDict-juV6Fjfa.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-2OXnnMC6.js";import"./entry/index-BMprQAxk-1716860382361.js";import"./vue-BELWaG5H.js";import"./antd-Bp9C0Vyj.js";import"./FrmAdm-CEthAUHd.js";import"./MapData-Dz24oSb1.js";import"./EnumLab-s73159Ri.js";import"./GloComm-n4PI6Zjh.js";import"./FrmTrack-Bi4qlqtw.js";import"./DBAccess-CX4JAwUY.js";import"./SysEvent-Bx_XxiEg.js";import"./Collection-CL88Toku.js";import"./PG_Group2Method-GilhrrX2.js";import"./PageBasePanelGroup-CKGka-my.js";import"./GroupMethod-cQ6hlxMz.js";import"./PCenter-BJkYP7wC.js";import"./PowerCenter-D085IZe2.js";import"./Method-Dsi6iNVV.js";import"./SearchFKEnum-Dw26_Ln0.js";import"./GPE_ActiveDDL-5AjvQhtW.js";import"./GPEActiveDDLSFTable-DVXHqQC9.js";import"./GPEActiveDDLSelfSetting-BNHSxJqv.js";import"./Help-B-ydULcp.js";import"./GPE_AutoFullDLL-CyIBoLVM.js";import"./GPEAutoFullDLL-CtHhAGxh.js";import"./GPEAutoFullDDLSFTable-Bo5seo2I.js";import"./DBRole-Dh68p_2o.js";import"./RecReadonly-Dq_M1tz9.js";import"./GPE_FrmType-BTpHfvZZ.js";class q extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期字段值 进行查询。
  
  #### 效果图
  ![输入图片说明](/src/resource/CCBill/SearchCond/SearchKeyData.png "屏幕截图.png")  
 `);o(this,"Desc1",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期时间值 进行查询。
  `);this.PageTitle="日期展示方式"}AfterSave(i,p){if(i==p)return null}BtnClick(i,p,n){}Init(){this.entity=new s,this.KeyOfEn="DTShowWay",this.AddGroup("A","日期查询格式"),this.Blank("0","字段方式（日期从，到）",this.Desc0),this.Blank("1","日期Tab页（月份、季度、年度）",this.Desc0),this.Blank("2","日期Tab页（月份、季度、年度、自定义）(未解析)",this.Desc0)}}export{q as GPE_DTShowWay};
