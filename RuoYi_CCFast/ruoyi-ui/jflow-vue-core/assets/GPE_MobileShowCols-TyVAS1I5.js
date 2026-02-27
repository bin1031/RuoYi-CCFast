var a=Object.defineProperty;var p=(e,t,i)=>t in e?a(e,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[t]=i;var o=(e,t,i)=>p(e,typeof t!="symbol"?t+"":t,i);import{MapDtl as r,MapDtlAttr as l}from"./MapDtl-Cv0K0k9Z.js";import{PageBaseGroupEdit as h}from"./PageBaseGroupEdit-XA5NiGIs.js";import"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Help-D0bDMZWg.js";class f extends h{constructor(){super("GPE_MobileShowCols");o(this,"Desc0",`
  #### 新页面展示
  - 点击从表行时，在新页面中展示详细信息。
  - **特点**：适合字段较多的情况，可以完整展示所有字段。
  - **适用场景**：字段较多，需要完整展示的场景。
  #### 使用说明
  - 点击从表行时，会打开新页面
  - 在新页面中展示从表的所有字段
  - 支持编辑和查看操作
  #### 注意事项
  - 适合字段较多的场景
  - 移动端屏幕较小，新页面展示更清晰
  `);o(this,"Desc1",`
  #### 表格展示
  - 在列表中直接以表格形式展示字段。
  - **特点**：适合字段较少的情况，可以直接在列表中查看。
  - **适用场景**：字段较少，需要快速查看的场景。
  #### 使用说明
  - 从表数据直接在列表中以表格形式展示
  - 可以快速查看字段值
  - 支持滚动查看
  #### 注意事项
  - 适合字段较少的场景
  - 移动端屏幕较小，建议只显示重要字段
  - 字段过多时可能影响查看体验
  `);this.PageTitle="字段展现模式"}Init(){this.entity=new r,this.KeyOfEn=l.MobileShowModel,this.AddGroup("A","展示模式"),this.Blank("0","新页面展示",this.Desc0),this.Blank("1","表格展示",this.Desc1)}BtnClick(i,s,n){}AfterSave(i,s){}}export{f as GPE_MobileShowCols};
