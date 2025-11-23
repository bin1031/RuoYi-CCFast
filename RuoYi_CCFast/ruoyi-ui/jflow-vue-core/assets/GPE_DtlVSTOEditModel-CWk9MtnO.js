var p=Object.defineProperty;var a=(e,t,i)=>t in e?p(e,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[t]=i;var s=(e,t,i)=>a(e,typeof t!="symbol"?t+"":t,i);import{MapDtl as n}from"./MapDtl-BrgoAsmt.js";import{q as r}from"./entry/index-B6rqEUac-1763899207088.js";import{PageBaseGroupEdit as c}from"./PageBaseGroupEdit-DWljQyYg.js";import"./vue-D0O2LKXO.js";import"./antd-BlWSGu0I.js";import"./Help-D0bDMZWg.js";class S extends c{constructor(){super("GPE_DtlVSTOEditModel");s(this,"Desc0",`  
  #### 帮助
  - excel中选中一个区域，插入从表，可记录多条数据。
  #### 图例
  - ![输入图片说明](./resource/WF/Admin/Vsto/1.png "普通类型展示")  
  `);s(this,"Desc1",`
  #### 帮助
  - excel中选中一个区域，插入从表，我们会根据从表平铺次数，自动在右侧扩充从表。
  #### 图例
  - ![输入图片说明](./resource/WF/Admin/Vsto/2.png "平铺从表展示")  
  `);s(this,"Desc2",`
  #### 帮助
  - 该模式针对从表带子表的情况，从表表头在左侧第一列竖排，从表子表表头在从表字段排完后向右横排。
  - 该模式下为了保证从表可填写，要确保从表的编辑模式为经典表单。
  #### 图例
  - ![输入图片说明](./resource/WF/Admin/Vsto/3.png "平铺从表子表展示") 
  - ![输入图片说明](./resource/WF/Admin/Vsto/4.png "编辑模式为经典表单") 
  `);this.PageTitle="VSTO从表工作模式"}Init(){this.entity=new n,this.KeyOfEn="VSTOEditModel",this.AddGroup("A","VSTO从表工作模式"),this.Blank("0","普通类型展示",this.Desc0),this.SingleTB("1","平铺从表展示","VSTOEditPara",this.Desc1,"输入平铺的从表数量，默认为2.",r.AppInt),this.SingleTB("2","平铺从表子表展示","VSTOEditPara",this.Desc2,"输入平铺的从表子表数量，默认为2",r.AppInt)}BtnClick(i,o,d){}AfterSave(i,o){}}export{S as GPE_DtlVSTOEditModel};
