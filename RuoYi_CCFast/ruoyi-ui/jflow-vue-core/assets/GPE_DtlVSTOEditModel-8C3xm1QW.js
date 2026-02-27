var p=Object.defineProperty;var a=(e,t,i)=>t in e?p(e,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[t]=i;var s=(e,t,i)=>a(e,typeof t!="symbol"?t+"":t,i);import{MapDtl as n}from"./MapDtl-Cv0K0k9Z.js";import{p as r}from"./entry/index-D1KiW6Ye-1772173619516.js";import{PageBaseGroupEdit as c}from"./PageBaseGroupEdit-XA5NiGIs.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Help-D0bDMZWg.js";class h extends c{constructor(){super("GPE_DtlVSTOEditModel");s(this,"Desc0",`
  #### 普通类型展示
  - 在Excel中选中一个区域，插入从表，可记录多条数据。
  - **特点**：标准的从表展示方式，适合大多数场景。
  - **适用场景**：常规的从表数据录入。
  #### 使用说明
  - 在Excel中选中一个区域
  - 插入从表
  - 可以记录多条从表数据
  #### 图例
  - ![输入图片说明](./resource/WF/Admin/Vsto/1.png "普通类型展示")  
  `);s(this,"Desc1",`
  #### 平铺从表展示
  - 在Excel中选中一个区域，插入从表，系统会根据从表平铺次数，自动在右侧扩充从表。
  - **特点**：可以同时显示多个从表，提高录入效率。
  - **适用场景**：需要同时录入多个从表数据的场景。
  #### 使用说明
  - 输入平铺的从表数量，默认为2
  - 系统会自动在右侧扩充从表
  - 可以同时录入多个从表的数据
  #### 图例
  - ![输入图片说明](./resource/WF/Admin/Vsto/2.png "平铺从表展示")  
  #### 注意事项
  - 平铺数量建议不超过5个
  - 平铺数量过多会影响Excel性能
  `);s(this,"Desc2",`
  #### 平铺从表子表展示
  - 该模式针对从表带子表的情况，从表表头在左侧第一列竖排，从表子表表头在从表字段排完后向右横排。
  - **特点**：适合从表带子表的复杂场景。
  - **适用场景**：从表包含子表的场景。
  #### 使用说明
  - 输入平铺的从表子表数量，默认为2
  - 从表表头在左侧第一列竖排
  - 从表子表表头在从表字段排完后向右横排
  #### 图例
  - ![输入图片说明](./resource/WF/Admin/Vsto/3.png "平铺从表子表展示") 
  - ![输入图片说明](./resource/WF/Admin/Vsto/4.png "编辑模式为经典表单") 
  #### 注意事项
  - 该模式下为了保证从表可填写，要确保从表的编辑模式为经典表单
  - 平铺数量建议不超过3个
  - 从表必须包含子表
  `);this.PageTitle="VSTO从表工作模式"}Init(){this.entity=new n,this.KeyOfEn="VSTOEditModel",this.AddGroup("A","VSTO从表工作模式"),this.Blank("0","普通类型展示",this.Desc0),this.SingleTB("1","平铺从表展示","VSTOEditPara",this.Desc1,"输入平铺的从表数量，默认为2.",r.AppInt),this.SingleTB("2","平铺从表子表展示","VSTOEditPara",this.Desc2,"输入平铺的从表子表数量，默认为2",r.AppInt)}BtnClick(i,o,l){}AfterSave(i,o){}}export{h as GPE_DtlVSTOEditModel};
