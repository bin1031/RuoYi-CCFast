var p=Object.defineProperty;var m=(i,r,t)=>r in i?p(i,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[r]=t;var e=(i,r,t)=>m(i,typeof r!="symbol"?r+"":r,t);import{F as s}from"./FrmDict-CkDLLoWv.js";import{PageBaseGroupEdit as n}from"./PageBaseGroupEdit-K9cNe62W.js";import"./entry/index-CB5p2wlT-1720231562198.js";import"./vue-C-gSZsqJ.js";import"./antd-dl81Zd4M.js";import"./FrmAdm-BXsg5DQR.js";import"./MapData-CBrlu9kq.js";import"./EnumLab-C2seK_qd.js";import"./GloComm-D2lqIWXF.js";import"./FrmTrack-D98niN1X.js";import"./DBAccess-DJopNyDC.js";import"./SysEvent-VEiaXOpM.js";import"./Collection-CH-G-nqw.js";import"./PG_Group2Method-VvwJm5kD.js";import"./PageBasePanelGroup-CK16HA4u.js";import"./GroupMethod-DPtSnH2q.js";import"./PCenter-DPLpmzBo.js";import"./PowerCenter-Bo5Tii_I.js";import"./Method-DCvIkFrz.js";import"./SearchFKEnum-CZn_WPIQ.js";import"./GPE_ActiveDDL-2EZfe4Vi.js";import"./GPEActiveDDLSFTable-BjncDr9J.js";import"./GPEActiveDDLSelfSetting-mxWioDRQ.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-BTj0hKtE.js";import"./GPEAutoFullDLL-C6WDdD1E.js";import"./GPEAutoFullDDLSFTable-CFx64twF.js";import"./DBRole-D9kO5nUz.js";import"./RecReadonly-Dqem8uhK.js";import"./GPE_FrmType-Byf_lrRW.js";class z extends n{constructor(){super("GPE_SearchKey");e(this,"Desc0",`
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
