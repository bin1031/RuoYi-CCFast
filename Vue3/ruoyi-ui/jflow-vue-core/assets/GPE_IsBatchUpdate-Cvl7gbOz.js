var p=Object.defineProperty;var r=(s,t,e)=>t in s?p(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var a=(s,t,e)=>r(s,typeof t!="symbol"?t+"":t,e);import{MapDtl as o}from"./MapDtl-Dsk4hyZX.js";import{PageBaseGroupEdit as c}from"./PageBaseGroupEdit-CQ_K7Qfi.js";import"./entry/index-CPYS8kCF-1740047470353.js";import"./vue-Gs2A-FTJ.js";import"./antd-BjVZPC8d.js";import"./Help-D0bDMZWg.js";class B extends c{constructor(){super("GPE_IsBatchUpdate");a(this,"Desc0",`
  #### 帮助
  - 不启用批量编辑

  `);a(this,"Desc1",`
  #### 帮助
  - 选择多个可以编辑的字段，批量处理的时候显示选择的字段
  ...`);this.PageTitle="批量编辑规则"}Init(){this.entity=new o,this.KeyOfEn="IsBatchUpdate",this.AddGroup("A","批量编辑规则"),this.Blank("0","不启用",this.Desc0);const e=`SELECT KeyOfEn AS No,Name From Sys_MapAttr WHERE FK_MapData='${this.RefPKVal}' AND UIVisible=1`;this.SelectItemsByList("1","启用",this.Desc1,!0,e,"IsBatchUpdateAttrs")}BtnClick(e,i,h){}AfterSave(e,i){}}export{B as GPE_IsBatchUpdate};
