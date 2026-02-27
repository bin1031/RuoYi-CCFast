var a=Object.defineProperty;var p=(e,t,i)=>t in e?a(e,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[t]=i;var r=(e,t,i)=>p(e,typeof t!="symbol"?t+"":t,i);import{MapDtl as s,MapDtlAttr as d}from"./MapDtl-Cv0K0k9Z.js";import{PageBaseGroupEdit as l}from"./PageBaseGroupEdit-XA5NiGIs.js";import"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Help-D0bDMZWg.js";class u extends l{constructor(){super("GPE_EditModel");r(this,"Desc0",`
  #### 表格模式(默认)
  - 使用表格的方式编辑数据，直接在表格中编辑。
  - **特点**：编辑简单直观，适合列较少、数据量小的场景。
  - **适用场景**：
    - 列较少：字段数量不多
    - 数据量小：数据量不大的场景
    - 编辑简单直观：编辑操作简单的场景
  #### 使用说明
  - 直接在表格中编辑数据
  - 支持行内编辑
  - 编辑操作简单直观
  #### 图例
  - 表格模式
  - 直接在表格中编辑数据
  #### 注意事项
  - 适合列较少的场景
  - 数据量过大时可能影响性能
  - 不支持复杂的编辑操作
  `);r(this,"Desc1",`
  #### 经典表单
  - 使用表单的方式编辑数据，点击行时弹出表单编辑。
  - **特点**：功能强大，适合列较多、有孙表、编辑新建需要弹窗的场景。
  - **适用场景**：
    - 列较多：字段数量较多
    - 有孙表：从表包含子表
    - 编辑新建需要弹窗：需要弹窗编辑的场景
  #### 使用说明
  - 点击红色的区域，新建与编辑
  - 列表的数据都是只读的
  - 从表就是一个新的表单
  - 可以使用【保存并新建】、【删除】等操作
  #### 列表图例
  - 点击红色的区域，新建与编辑
  - 列表的数据都是只读的
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapDtl/EditModel/Card1.png "表格模式")  
  #### 编辑图例
  - 从表就是一个新的表单
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapDtl/EditModel/Card2.png "表格模式")  
  - 可以使用【保存并新建】、【删除】等操作
  #### 注意事项
  - 适合列较多的场景
  - 支持复杂的编辑操作
  - 可以包含孙表
  `);this.PageTitle="编辑模式"}Init(){this.entity=new s,this.KeyOfEn=d.EditModel,this.AddGroup("A","编辑模式"),this.Blank("0","表格模式(默认)",this.Desc0),this.Blank("1","经典表单",this.Desc1)}BtnClick(i,o,n){}AfterSave(i,o){}}export{u as GPE_EditModel};
