var m=Object.defineProperty;var e=(i,r,t)=>r in i?m(i,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[r]=t;var o=(i,r,t)=>(e(i,typeof r!="symbol"?r+"":r,t),t);import{F as s}from"./FrmDict-BnrSpbbL.js";import{PageBaseGroupEdit as n}from"./PageBaseGroupEdit-DWmnA9gq.js";import"./EntityNoName-C1d3eDmu.js";import"./DataType-DrcXN9Uj.js";import"./entry/index-BPbEso6l-1713150479245.js";import"./vue-D_JyjWda.js";import"./antd-7b27jOKk.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-DOusMqy6.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Entities-CpY6kRvo.js";import"./UAC-C7rnFDyS.js";import"./Map-DG7CJ33j.js";import"./Attrs-CcIn2p-a.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-6XSs2Vfb.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D8AjsWgR.js";import"./EnMapExt-D0WXSP1-.js";import"./EntityMyPK-BTNpWrZP.js";import"./BSEntity-tVmykP0k.js";import"./Events-D9tOL1Ad.js";import"./FrmAdm-BtPPvulb.js";import"./MapData-BvDB2TGt.js";import"./EnumLab-s73159Ri.js";import"./GloComm-DhKD3aCX.js";import"./FrmTrack-BqFeJRKd.js";import"./DBAccess-C2mD_1NC.js";import"./SysEvent-Bf3TCncb.js";import"./Collection-DaJo5Now.js";import"./PG_Group2Method-B2RElqGt.js";import"./PageBasePanelGroup-_ejv0jlu.js";import"./PageBaseGroupNew-kOT6pvOX.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";import"./GroupMethod-DcmLfWGC.js";import"./PCenter-N9OFsa6Y.js";import"./PowerCenter-CO2tWTsG.js";import"./Method-DKPP1fkY.js";import"./SearchFKEnum-WFYvKjwP.js";import"./GPE_ActiveDDL-C_czOhBE.js";import"./GPEActiveDDLSFTable-DwWp16Aj.js";import"./GPEActiveDDLSelfSetting-CnsqJyB0.js";import"./Help-B-ydULcp.js";import"./GPE_AutoFullDLL-Cl0mV4og.js";import"./GPEAutoFullDLL-YrShJcS_.js";import"./GPEAutoFullDDLSFTable-24bzAXBs.js";import"./DBRole-lefOUndp.js";import"./RecReadonly-CGWICXjl.js";import"./GPE_FrmType-DpbGWeUN.js";class hr extends n{constructor(){super("GPE_SearchKey");o(this,"Desc0",`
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
  `);this.PageTitle="关键字查询"}AfterSave(t,p){if(t==p)return null}BtnClick(t,p,c){}Init(){this.entity=new s,this.KeyOfEn="IsSearchKey",this.AddGroup("A","关键字查询"),this.Blank("0","不设置","不设置"),this.Blank("1","全部关键字查询",this.Desc0)}}export{hr as GPE_SearchKey};
