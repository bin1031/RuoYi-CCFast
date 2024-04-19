var m=Object.defineProperty;var e=(i,r,t)=>r in i?m(i,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[r]=t;var o=(i,r,t)=>(e(i,typeof r!="symbol"?r+"":r,t),t);import{F as s}from"./FrmDict-DpQsmnld.js";import{PageBaseGroupEdit as n}from"./PageBaseGroupEdit-vkv4zwhQ.js";import"./EntityNoName-BofygSJI.js";import"./entry/index-DAbfIRJ9-1713492720770.js";import"./vue-D_JyjWda.js";import"./antd-CCCkxUT9.js";import"./Entities-uf4CcVER.js";import"./UAC-va2iRNfK.js";import"./Map-BDrNqjlo.js";import"./Attrs-UKZio8KW.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-BZra1JAd.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-DBXeaxMM.js";import"./EnMapExt-CaGanTpk.js";import"./EntityMyPK-DUW6R2Dr.js";import"./BSEntity-PnMnp-tP.js";import"./Events-D9tOL1Ad.js";import"./FrmAdm-BcPbqDKg.js";import"./MapData-BLMxdErG.js";import"./EnumLab-s73159Ri.js";import"./GloComm-BXU11LA9.js";import"./FrmTrack-DAnEuqsK.js";import"./DBAccess-DZpKPA8k.js";import"./SysEvent-CHF8zm7l.js";import"./Collection-BGej4iqB.js";import"./PG_Group2Method-DcEN3KG9.js";import"./PageBasePanelGroup-4yVbbxSY.js";import"./PageBaseGroupNew-DgcZ1OfC.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";import"./GroupMethod-lsX-EGCf.js";import"./PCenter-Dmr-AG9s.js";import"./PowerCenter-CR_K1M3N.js";import"./Method-WFaaF5g5.js";import"./SearchFKEnum-B_UbkbcC.js";import"./GPE_ActiveDDL-DWruM2sb.js";import"./GPEActiveDDLSFTable-CHFqJA9K.js";import"./GPEActiveDDLSelfSetting-BN2IA5dB.js";import"./Help-B-ydULcp.js";import"./GPE_AutoFullDLL-ic19adJW.js";import"./GPEAutoFullDLL-C3_lBzPB.js";import"./GPEAutoFullDDLSFTable-B7XIbfLo.js";import"./DBRole-BAboKXgA.js";import"./RecReadonly-J8elDI6E.js";import"./GPE_FrmType-DFhuYfug.js";class er extends n{constructor(){super("GPE_SearchKey");o(this,"Desc0",`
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
