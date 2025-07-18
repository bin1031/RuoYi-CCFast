var p=Object.defineProperty;var r=(e,t,s)=>t in e?p(e,t,{enumerable:!0,configurable:!0,writable:!0,value:s}):e[t]=s;var a=(e,t,s)=>r(e,typeof t!="symbol"?t+"":t,s);import{J as o}from"./entry/index-Bji4p783-1752833097746.js";import{MapDtl as c}from"./MapDtl-Dq3_r_Np.js";import{PageBaseGroupEdit as h}from"./PageBaseGroupEdit-D0kIewRS.js";import"./vue-Csu46N3s.js";import"./antd-B3yMtpc6.js";import"./Help-D0bDMZWg.js";class g extends h{constructor(){super("GPE_IsBatchUpdate");a(this,"Desc0",`
  #### 帮助
  - 不启用批量编辑

  `);a(this,"Desc1",`
  #### 帮助
  - 选择多个可以编辑的字段，批量处理的时候显示选择的字段
  ...`);this.PageTitle="批量编辑规则"}Init(){this.entity=new c,this.KeyOfEn="IsBatchUpdate",this.AddGroup("A","批量编辑规则"),this.Blank("0","不启用",this.Desc0),this.SelectItemsByList("1","启用",this.Desc1,!0,o.SQLOfIsBatchUpdateAttrs(this.RefPKVal),"IsBatchUpdateAttrs")}BtnClick(s,i,m){}AfterSave(s,i){}}export{g as GPE_IsBatchUpdate};
