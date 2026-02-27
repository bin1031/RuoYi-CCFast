var i=Object.defineProperty;var c=(a,t,e)=>t in a?i(a,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[t]=e;var s=(a,t,e)=>c(a,typeof t!="symbol"?t+"":t,e);import{y as D}from"./entry/index-D1KiW6Ye-1772173619516.js";import{PageBaseGroupEdit as p}from"./PageBaseGroupEdit-XA5NiGIs.js";import{MapDtl as y}from"./MapDtl-Cv0K0k9Z.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Help-D0bDMZWg.js";class u extends p{constructor(){super("GPE_DtlDTSearchWay");s(this,"Desc0",`
  #### 不启用日期查询
  - 不启用日期查询功能，从表不显示日期查询控件。
  - **特点**：不提供日期查询功能，需要手动筛选数据。
  - **适用场景**：不需要日期查询的场景。
  `);s(this,"Desc1",`
  #### 按日期查询
  - 按照选择的日期型字段进行查询。
  - **特点**：可以按日期搜索从表数据，支持日期范围查询。
  - **适用场景**：需要按日期搜索从表数据的场景。
  #### 使用说明
  - 选择日期型字段（MyDataType=6）
  - 在从表中根据日期字段值进行查询
  - 支持日期范围查询
  #### 效果图
  - ![输入图片说明](./resource/CCBill/SearchCond/SearchKeyData.png "屏幕截图.png")  
  #### 注意事项
  - 只能选择日期型字段（MyDataType=6）
  - 字段必须可见（UIVisible=1）
  - 支持日期范围查询
  `);s(this,"Desc2",`
  #### 按日期时间查询
  - 按照选择的日期时间型字段进行查询。
  - **特点**：可以按日期时间搜索从表数据，支持日期时间范围查询。
  - **适用场景**：需要按日期时间搜索从表数据的场景。
  #### 使用说明
  - 选择日期时间型字段（MyDataType=7）
  - 在从表中根据日期时间字段值进行查询
  - 支持日期时间范围查询
  #### 注意事项
  - 只能选择日期时间型字段（MyDataType=7）
  - 字段必须可见（UIVisible=1）
  - 支持日期时间范围查询
  `);this.PageTitle="日期查询"}Init(){this.entity=new y,this.KeyOfEn="DTSearchWay",this.AddGroup("A","日期查询"),this.Blank("0","不启用",this.Desc0);const e=D.SQLOfGpeDTSearchWay(this.PKVal);this.SelectItemsByList("1","按日期查询",this.Desc1,!0,e,"DTSearchKey","DTSearchKeyT"),this.SelectItemsByList("2","按日期时间查询",this.Desc2,!0,e,"DTSearchKey","DTSearchKeyT")}AfterSave(e,r){}BtnClick(e,r,h){}}export{u as GPE_DtlDTSearchWay};
