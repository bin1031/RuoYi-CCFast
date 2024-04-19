var e=Object.defineProperty;var m=(r,t,i)=>t in r?e(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var o=(r,t,i)=>(m(r,typeof t!="symbol"?t+"":t,i),i);import{MapDtl as s,MapDtlAttr as a}from"./MapDtl-CEb9caxt.js";import{PageBaseGroupEdit as d}from"./PageBaseGroupEdit-vkv4zwhQ.js";import"./UAC-va2iRNfK.js";import"./entry/index-DAbfIRJ9-1713492720770.js";import"./vue-D_JyjWda.js";import"./antd-CCCkxUT9.js";import"./Map-BDrNqjlo.js";import"./Attrs-UKZio8KW.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-BZra1JAd.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-DBXeaxMM.js";import"./EnMapExt-CaGanTpk.js";import"./EntityMyPK-DUW6R2Dr.js";import"./Entities-uf4CcVER.js";import"./EntityNoName-BofygSJI.js";import"./BSEntity-PnMnp-tP.js";import"./Events-D9tOL1Ad.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";class w extends d{constructor(){super("GPE_EditModel");o(this,"Desc0",`  
  #### 帮助
  - 使用表格的方式编辑数据，如下图.
  - 适用于列较少，数据量小，编辑简单直观. 
  #### 图例
  - 表格模式
  -
  `);o(this,"Desc1",`
  #### 帮助
  - 使用表单的方式编辑数据，如下图.
  - 适用于列较多，有孙表，编辑新建需要弹窗.  
  #### 列表图例
  - 点击红色的区域，新建与编辑.
  - 列表的数据都是只读的.
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapDtl/EditModel/Card1.png "表格模式")  
  #### 编辑图例
  - 从表就是一个新的表单.
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapDtl/EditModel/Card2.png "表格模式")  
  - 可以使用【保存并新建】，【删除】等操作.
  `);o(this,"Desc2",`
  #### 帮助
  - 同经典表单，只是表单的展示不同.

  
  `);this.PageTitle="编辑模式"}Init(){this.entity=new s,this.KeyOfEn=a.EditModel,this.AddGroup("A","展示模式"),this.Blank("0","表格模式(默认)",this.Desc0),this.Blank("1","经典表单",this.Desc1),this.Blank("2","开发者表单",this.Desc2)}BtnClick(i,p,l){}AfterSave(i,p){}}export{w as GPE_EditModel};
