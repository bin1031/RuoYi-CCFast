var m=Object.defineProperty;var e=(i,r,t)=>r in i?m(i,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[r]=t;var o=(i,r,t)=>(e(i,typeof r!="symbol"?r+"":r,t),t);import{F as s}from"./FrmDict-gBzX68cE.js";import{PageBaseGroupEdit as n}from"./PageBaseGroupEdit-Bitqs7Cb.js";import"./EntityNoName-0NWMTgM7.js";import"./entry/index-BSHCvnYS-1715227668914.js";import"./vue-BELWaG5H.js";import"./antd-CNeq-Lum.js";import"./Entities-CcpKESzn.js";import"./UAC-BLq0l7mQ.js";import"./Map-DaJJGl-W.js";import"./Attrs-B3EJItRE.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-5-n6SgZE.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-BCt6vpgE.js";import"./EnMapExt-DiN_7kQJ.js";import"./EntityMyPK-CjrjYcEL.js";import"./BSEntity-BjZ0MsOq.js";import"./Events-D9tOL1Ad.js";import"./FrmAdm-M4QEbXcK.js";import"./MapData-69kiXywB.js";import"./EnumLab-s73159Ri.js";import"./GloComm-DbmZApo7.js";import"./FrmTrack-BN2ze9dg.js";import"./DBAccess-Doz6vvk5.js";import"./SysEvent-rND-dzze.js";import"./Collection-DaKQMKbJ.js";import"./PG_Group2Method-D5zIaQtU.js";import"./PageBasePanelGroup-DI3hew9W.js";import"./PageBaseGroupNew-C1f2Dqas.js";import"./Group-D-E0jV6Y.js";import"./Page-BJaEdL3h.js";import"./EnumLab-mdeofZu2.js";import"./GroupMethod-8icrLPvH.js";import"./PCenter-t5byzw2A.js";import"./PowerCenter-BUePp9gt.js";import"./Method-BppZUyct.js";import"./SearchFKEnum-Btqauh02.js";import"./GPE_ActiveDDL-rcCns1bt.js";import"./GPEActiveDDLSFTable-Bnyl-q7s.js";import"./GPEActiveDDLSelfSetting-nUwfGUYg.js";import"./Help-B-ydULcp.js";import"./GPE_AutoFullDLL-gdNMect6.js";import"./GPEAutoFullDLL-CDEqRjba.js";import"./GPEAutoFullDDLSFTable-BQpNE26T.js";import"./DBRole-Bq4xzCTY.js";import"./RecReadonly-DU7O_GzS.js";import"./GPE_FrmType-l_krtfv2.js";class er extends n{constructor(){super("GPE_SearchKey");o(this,"Desc0",`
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
