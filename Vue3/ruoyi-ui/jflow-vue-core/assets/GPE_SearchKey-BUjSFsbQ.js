var m=Object.defineProperty;var e=(i,r,t)=>r in i?m(i,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[r]=t;var o=(i,r,t)=>(e(i,typeof r!="symbol"?r+"":r,t),t);import{F as s}from"./FrmDict-DOd1Z4jy.js";import{PageBaseGroupEdit as n}from"./PageBaseGroupEdit-CI9JuRQD.js";import"./EntityNoName-VgCDnIhS.js";import"./entry/index-Cd3mirsX-1713775451301.js";import"./vue-D_JyjWda.js";import"./antd-C_yzycpo.js";import"./Entities-CpXplQzw.js";import"./UAC-Bf0Kp6Qe.js";import"./Map-DTegMGFL.js";import"./Attrs-DIeNkkQx.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-DaPlIJbU.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D18E1nqa.js";import"./EnMapExt-BqT6MgMp.js";import"./EntityMyPK-CpIVflHZ.js";import"./BSEntity-CuNDulLz.js";import"./Events-D9tOL1Ad.js";import"./FrmAdm-BbdK_GL4.js";import"./MapData-B7zfPmAY.js";import"./EnumLab-s73159Ri.js";import"./GloComm-DQKIee4q.js";import"./FrmTrack-Dgf7qntE.js";import"./DBAccess-DA3mfcIE.js";import"./SysEvent-G76ss7C6.js";import"./Collection-DOH8bAsq.js";import"./PG_Group2Method-CpS2i6oA.js";import"./PageBasePanelGroup-HLeWJiyg.js";import"./PageBaseGroupNew-C98cbsB7.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";import"./GroupMethod-BAXYvG1R.js";import"./PCenter-DB1yhwAw.js";import"./PowerCenter-Bh6PbaYi.js";import"./Method-C5T0kEH3.js";import"./SearchFKEnum-BoS3Evth.js";import"./GPE_ActiveDDL-n0cSBZf_.js";import"./GPEActiveDDLSFTable-XVQjHWn-.js";import"./GPEActiveDDLSelfSetting-Ceu7wKrG.js";import"./Help-B-ydULcp.js";import"./GPE_AutoFullDLL-Cz2R90P1.js";import"./GPEAutoFullDLL-C-cFpIgi.js";import"./GPEAutoFullDDLSFTable-BiJJcfyi.js";import"./DBRole-B919pXsE.js";import"./RecReadonly-DQQHBQm2.js";import"./GPE_FrmType-B5il6kP9.js";class er extends n{constructor(){super("GPE_SearchKey");o(this,"Desc0",`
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
