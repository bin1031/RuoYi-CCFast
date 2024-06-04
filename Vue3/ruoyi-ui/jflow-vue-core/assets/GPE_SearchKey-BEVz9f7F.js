var p=Object.defineProperty;var m=(i,r,t)=>r in i?p(i,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[r]=t;var e=(i,r,t)=>(m(i,typeof r!="symbol"?r+"":r,t),t);import{F as s}from"./FrmDict-DAuSjqkl.js";import{PageBaseGroupEdit as n}from"./PageBaseGroupEdit-CpQYhv2v.js";import"./entry/index-DWGGoYRS-1717460562400.js";import"./vue-BELWaG5H.js";import"./antd-CAq2h-hM.js";import"./FrmAdm-DquFAbb4.js";import"./MapData-_qwQNxar.js";import"./EnumLab-s73159Ri.js";import"./GloComm-B8Kshjnl.js";import"./FrmTrack-mZPJJXjQ.js";import"./DBAccess-Ddd0_14Y.js";import"./SysEvent-B7E6Yc5z.js";import"./Collection-D_TvJfZh.js";import"./PG_Group2Method-BJSzk5qd.js";import"./PageBasePanelGroup-C0iKq27X.js";import"./GroupMethod-OUBUQnnL.js";import"./PCenter-BgGpcvfl.js";import"./PowerCenter-CY0jNRQO.js";import"./Method-CCY-hllv.js";import"./SearchFKEnum-VeyR0pg3.js";import"./GPE_ActiveDDL-D3jEj39l.js";import"./GPEActiveDDLSFTable-CdVOitT6.js";import"./GPEActiveDDLSelfSetting-Ca5f6hAv.js";import"./Help-B-ydULcp.js";import"./GPE_AutoFullDLL-rx4KcybU.js";import"./GPEAutoFullDLL-2B56dHmr.js";import"./GPEAutoFullDDLSFTable-cEBUVsWT.js";import"./DBRole-CR_r4_h5.js";import"./RecReadonly-DmB80e67.js";import"./GPE_FrmType-DV_l-kRQ.js";class z extends n{constructor(){super("GPE_SearchKey");e(this,"Desc0",`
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
