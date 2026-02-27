var r=Object.defineProperty;var p=(e,t,s)=>t in e?r(e,t,{enumerable:!0,configurable:!0,writable:!0,value:s}):e[t]=s;var a=(e,t,s)=>p(e,typeof t!="symbol"?t+"":t,s);import{y as o}from"./entry/index-D1KiW6Ye-1772173619516.js";import{MapDtl as c}from"./MapDtl-Cv0K0k9Z.js";import{PageBaseGroupEdit as h}from"./PageBaseGroupEdit-XA5NiGIs.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Help-D0bDMZWg.js";class D extends h{constructor(){super("GPE_IsBatchUpdate");a(this,"Desc0",`
  #### 不启用批量编辑
  - 不启用批量编辑功能，从表不支持批量编辑。
  - **特点**：只能逐条编辑从表数据，不能批量编辑。
  - **适用场景**：不需要批量编辑的场景。
  `);a(this,"Desc1",`
  #### 启用批量编辑
  - 选择多个可以编辑的字段，批量处理的时候显示选择的字段。
  - **特点**：可以批量编辑从表的多条数据，提高编辑效率。
  - **适用场景**：需要批量编辑从表数据的场景。
  #### 使用说明
  - 系统列出的是所有可以批量编辑的字段（UIVisible为true的字段）
  - 可以选择多个字段
  - 批量处理的时候，只显示选择的字段
  #### 使用场景
  - 批量数据修改：需要批量修改从表的多条数据
  - 数据维护：批量维护从表数据
  - 任何需要批量编辑的场景
  #### 注意事项
  - 只能选择可见的字段（UIVisible为true）
  - 批量编辑时，只显示选择的字段
  - 建议只选择需要批量编辑的字段
  `);this.PageTitle="批量编辑规则"}Init(){this.entity=new c,this.KeyOfEn="IsBatchUpdate",this.AddGroup("A","批量编辑规则"),this.Blank("0","不启用",this.Desc0),this.SelectItemsByList("1","启用",this.Desc1,!0,o.SQLOfIsBatchUpdateAttrs(this.RefPKVal),"IsBatchUpdateAttrs")}BtnClick(s,i,l){}AfterSave(s,i){}}export{D as GPE_IsBatchUpdate};
