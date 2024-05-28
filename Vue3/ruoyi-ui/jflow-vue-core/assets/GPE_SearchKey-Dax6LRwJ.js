var p=Object.defineProperty;var m=(i,r,t)=>r in i?p(i,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[r]=t;var e=(i,r,t)=>(m(i,typeof r!="symbol"?r+"":r,t),t);import{F as s}from"./FrmDict-juV6Fjfa.js";import{PageBaseGroupEdit as n}from"./PageBaseGroupEdit-2OXnnMC6.js";import"./entry/index-BMprQAxk-1716860382361.js";import"./vue-BELWaG5H.js";import"./antd-Bp9C0Vyj.js";import"./FrmAdm-CEthAUHd.js";import"./MapData-Dz24oSb1.js";import"./EnumLab-s73159Ri.js";import"./GloComm-n4PI6Zjh.js";import"./FrmTrack-Bi4qlqtw.js";import"./DBAccess-CX4JAwUY.js";import"./SysEvent-Bx_XxiEg.js";import"./Collection-CL88Toku.js";import"./PG_Group2Method-GilhrrX2.js";import"./PageBasePanelGroup-CKGka-my.js";import"./GroupMethod-cQ6hlxMz.js";import"./PCenter-BJkYP7wC.js";import"./PowerCenter-D085IZe2.js";import"./Method-Dsi6iNVV.js";import"./SearchFKEnum-Dw26_Ln0.js";import"./GPE_ActiveDDL-5AjvQhtW.js";import"./GPEActiveDDLSFTable-DVXHqQC9.js";import"./GPEActiveDDLSelfSetting-BNHSxJqv.js";import"./Help-B-ydULcp.js";import"./GPE_AutoFullDLL-CyIBoLVM.js";import"./GPEAutoFullDLL-CtHhAGxh.js";import"./GPEAutoFullDDLSFTable-Bo5seo2I.js";import"./DBRole-Dh68p_2o.js";import"./RecReadonly-Dq_M1tz9.js";import"./GPE_FrmType-BTpHfvZZ.js";class z extends n{constructor(){super("GPE_SearchKey");e(this,"Desc0",`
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
