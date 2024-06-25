var p=Object.defineProperty;var m=(i,r,t)=>r in i?p(i,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[r]=t;var e=(i,r,t)=>m(i,typeof r!="symbol"?r+"":r,t);import{F as s}from"./FrmDict-Dq0zhqyk.js";import{PageBaseGroupEdit as n}from"./PageBaseGroupEdit-DpGRAgv1.js";import"./entry/index-tRmWMWwT-1719280569339.js";import"./vue-C-gSZsqJ.js";import"./antd-DrG0JCrJ.js";import"./FrmAdm-CjEws_Zj.js";import"./MapData-nfe17Z69.js";import"./EnumLab-C2seK_qd.js";import"./GloComm-D4qbQXIT.js";import"./FrmTrack-CegRnvk4.js";import"./DBAccess-CwDGanXL.js";import"./SysEvent-B146bMjn.js";import"./Collection-y2nDMWba.js";import"./PG_Group2Method-I7VNU50u.js";import"./PageBasePanelGroup-LuGFehEq.js";import"./GroupMethod-DILAdPtl.js";import"./PCenter-CjBFUGWO.js";import"./PowerCenter-DxLDCDQN.js";import"./Method-eAFzLnR0.js";import"./SearchFKEnum-tMgVBEqX.js";import"./GPE_ActiveDDL-O1PxHAe5.js";import"./GPEActiveDDLSFTable-Bd_8SE5g.js";import"./GPEActiveDDLSelfSetting-BNjy5wp2.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-D7ABRE25.js";import"./GPEAutoFullDLL-C04b2RQD.js";import"./GPEAutoFullDDLSFTable-CJv14A4G.js";import"./DBRole-CbeCRMvU.js";import"./RecReadonly-dxEvAVaS.js";import"./GPE_FrmType-N3IIyiBZ.js";class z extends n{constructor(){super("GPE_SearchKey");e(this,"Desc0",`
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
