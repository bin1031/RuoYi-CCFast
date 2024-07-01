var p=Object.defineProperty;var m=(i,r,t)=>r in i?p(i,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[r]=t;var e=(i,r,t)=>m(i,typeof r!="symbol"?r+"":r,t);import{F as s}from"./FrmDict-B1Ggk68_.js";import{PageBaseGroupEdit as n}from"./PageBaseGroupEdit-DQ5fjvSL.js";import"./entry/index-PnJsYBI7-1719817586061.js";import"./vue-C-gSZsqJ.js";import"./antd-ixASq6Bd.js";import"./FrmAdm-Y6GKPVJt.js";import"./MapData-Bqd0OPnP.js";import"./EnumLab-C2seK_qd.js";import"./GloComm-CY6qV_Vy.js";import"./FrmTrack-E5NqcaFZ.js";import"./DBAccess-CCBVzFRp.js";import"./SysEvent-wOj17zM8.js";import"./Collection-DHBIh0RK.js";import"./PG_Group2Method-BszjZrgc.js";import"./PageBasePanelGroup-BXqdgVMv.js";import"./GroupMethod-CCFPV7j6.js";import"./PCenter-YpeNhx7R.js";import"./PowerCenter-CF8zhsUg.js";import"./Method-DMnU-wB2.js";import"./SearchFKEnum-B8fBi58A.js";import"./GPE_ActiveDDL-DSNN6k7U.js";import"./GPEActiveDDLSFTable-CEY1Noo8.js";import"./GPEActiveDDLSelfSetting-o6SGL0iY.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-B6cgEXmn.js";import"./GPEAutoFullDLL-D1kRwfLM.js";import"./GPEAutoFullDDLSFTable-B49yS_SQ.js";import"./DBRole-pZ5E5bLJ.js";import"./RecReadonly-Cwm6uFEl.js";import"./GPE_FrmType-Du_7v58w.js";class z extends n{constructor(){super("GPE_SearchKey");e(this,"Desc0",`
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
