var m=Object.defineProperty;var e=(r,t,i)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>e(r,typeof t!="symbol"?t+"":t,i);import{F as s}from"./FrmBill-CY6QeRqT.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-BQ2YlsU8.js";import"./entry/index-gai6zAVR-1745636208206.js";import"./vue-DLQVkvFQ.js";import"./antd-Dk_xkhQn.js";import"./FrmAdm-DZYa1gpu.js";import"./MapData-BCIzciTJ.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-7o-cdbtG.js";import"./Collection-CexybBMa.js";import"./PG_Group2Method-EsHSwaol.js";import"./PageBasePanelGroup-BfshGGHM.js";import"./GroupMethod-DWeMus5n.js";import"./DBAccess-CSruT17F.js";import"./SFTable-BIIxMFLe.js";import"./SFDBSrc-Crt81PI1.js";import"./SFPara-5p_MgG4R.js";import"./SFColumn-D_GR1niD.js";import"./DataBankBase-J4x9EXTS.js";import"./MapAttr-BZ-p97UX.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-CD3_17zK.js";import"./PCenter-Cd6Bxaml.js";import"./PowerCenter--d_joj4o.js";import"./Method-CDF0NvGQ.js";import"./GloComm-D6s-uKZK.js";import"./FrmTrack-BcKW0L-J.js";import"./SearchFKEnum-D4k8wvjC.js";import"./GPE_ActiveDDL-BOG3p1wl.js";import"./MapExt-CnCshg6Y.js";import"./GPEActiveDDLSFTable-DFew9Jju.js";import"./GPEActiveDDLSelfSetting-DYjiHnN1.js";import"./Help-D0bDMZWg.js";import"./GPE_AutoFullDLL-CPFn57rF.js";import"./GPEAutoFullDLL-fmUHBnMk.js";import"./GPEAutoFullDDLSFTable-BeV322xa.js";import"./DBRole-BC4RyYXx.js";import"./GPE_FrmType-DXhlPe9s.js";import"./Flow-DDhX5Pxu.js";import"./SelfCheck-Csupqw4M.js";import"./ByEmpNo-OlX5r6c6.js";import"./MapExtSearchCol-BeNn9xro.js";class $ extends a{constructor(){super("GPE_DTShowWay");o(this,"Desc0",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期字段值 进行查询。
  
  #### 效果图
  ![输入图片说明](./resource/CCBill/SearchCond/SearchKeyData.png "屏幕截图.png")  
 `);o(this,"Desc1",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期时间值 进行查询。
  `);this.PageTitle="日期展示方式"}AfterSave(i,p){if(i==p)return null}BtnClick(i,p,n){}Init(){this.entity=new s,this.KeyOfEn="DTShowWay",this.AddGroup("A","日期查询格式"),this.Blank("0","字段方式（日期从，到）",this.Desc0),this.Blank("1","日期Tab页（月份、季度、年度）",this.Desc0),this.Blank("2","日期Tab页（月份、季度、年度、自定义）(未解析)",this.Desc0)}}export{$ as GPE_DTShowWay};
