var m=Object.defineProperty;var e=(i,r,t)=>r in i?m(i,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[r]=t;var o=(i,r,t)=>(e(i,typeof r!="symbol"?r+"":r,t),t);import{F as s}from"./FrmDict-_B2ngW3V.js";import{PageBaseGroupEdit as n}from"./PageBaseGroupEdit-DjsqPrtQ.js";import"./EntityNoName-B1jB5WXN.js";import"./entry/index-Dg1RUsML-1713602805609.js";import"./vue-D_JyjWda.js";import"./antd-CCCkxUT9.js";import"./Entities-Cernt-Oe.js";import"./UAC-CtO-Z2jb.js";import"./Map-C1mETfYf.js";import"./Attrs-CcdPU7qp.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-FvxxhqPB.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-DLF_axCP.js";import"./EnMapExt-D6goHrh-.js";import"./EntityMyPK-CJBtjYGl.js";import"./BSEntity-BTaLRCNS.js";import"./Events-D9tOL1Ad.js";import"./FrmAdm-DFRDL6Gd.js";import"./MapData-Dv9wArmJ.js";import"./EnumLab-s73159Ri.js";import"./GloComm-H6Fl-kx4.js";import"./FrmTrack-BFC1kvAe.js";import"./DBAccess-BWe2l47e.js";import"./SysEvent-D2zI29Ud.js";import"./Collection-B0dJNrAU.js";import"./PG_Group2Method-D3hqrr1V.js";import"./PageBasePanelGroup-Boibyi6l.js";import"./PageBaseGroupNew-C294xaXT.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";import"./GroupMethod-B6jH71yo.js";import"./PCenter-CeeGs0-D.js";import"./PowerCenter-YPTDy_aQ.js";import"./Method-BxZ9mayf.js";import"./SearchFKEnum-4wS-7PsA.js";import"./GPE_ActiveDDL-CmgZpfok.js";import"./GPEActiveDDLSFTable-lgVp1zH9.js";import"./GPEActiveDDLSelfSetting-Hh0qSUXP.js";import"./Help-B-ydULcp.js";import"./GPE_AutoFullDLL-Bcq3Chwi.js";import"./GPEAutoFullDLL-BN1vhjsX.js";import"./GPEAutoFullDDLSFTable-D9xm9F3E.js";import"./DBRole-BryJuOZ3.js";import"./RecReadonly-Cg-x0BJh.js";import"./GPE_FrmType-Dhrso8za.js";class er extends n{constructor(){super("GPE_SearchKey");o(this,"Desc0",`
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
  `);this.PageTitle="关键字查询"}AfterSave(t,p){if(t==p)return null}BtnClick(t,p,c){}Init(){this.entity=new s,this.KeyOfEn="IsSearchKey",this.AddGroup("A","关键字查询"),this.Blank("0","不设置","不设置"),this.Blank("1","全部关键字查询",this.Desc0)}}export{er as GPE_SearchKey};
