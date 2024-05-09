var p=Object.defineProperty;var m=(e,t,o)=>t in e?p(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var i=(e,t,o)=>(m(e,typeof t!="symbol"?t+"":t,o),o);import{PageBaseGroupEdit as l}from"./PageBaseGroupEdit-Bitqs7Cb.js";import{MapDtl as d,MapDtlAttr as n}from"./MapDtl-DC2zKdmt.js";import{ListShoModel2D as D}from"./ListShoModel2D-BWUFfJGB.js";import{ListShoModel3D as r}from"./ListShoModel3D-7bIG2MaK.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-BJaEdL3h.js";import"./entry/index-BSHCvnYS-1715227668914.js";import"./vue-BELWaG5H.js";import"./antd-CNeq-Lum.js";import"./Help-B-ydULcp.js";import"./UAC-BLq0l7mQ.js";import"./Map-DaJJGl-W.js";import"./Attrs-B3EJItRE.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-5-n6SgZE.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-BCt6vpgE.js";import"./EnMapExt-DiN_7kQJ.js";import"./EntityMyPK-CjrjYcEL.js";import"./Entities-CcpKESzn.js";import"./EntityNoName-0NWMTgM7.js";import"./BSEntity-BjZ0MsOq.js";import"./Events-D9tOL1Ad.js";class v extends l{constructor(){super("GPE_ListShowModel");i(this,"Desc0",`
  #### 帮助
  - 定义: 从表展示方式为表格的形式。
  #### 表格模式效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/ListShowModelBiaoge.png "从表模式")  
  `);i(this,"Desc1",`
  #### 帮助
  - 定义: 从表展示方式为卡片的形式。
  - 场景：数据量比较多, 有从表.
  #### 卡片模式效果图
  - 卡片
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/ListShowModelkapian.png "卡片模式")  

  #### 局部放大
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/ListShowModelkapian1.png "卡片模式")  

  `);i(this,"Desc2",`
  #### 帮助
  - 定义: 从表展示方式为自定义URL。
  - 说明：该模式下，是当现在的从表不能满足客户对数据展现采集的要求，需要写一个自定义的url实现，但是数据还是要存储在当前从表里面来。
  - 比如：对输入的复杂的计算,目前的从表不能控制到位.
  #### 效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/SelfUrl.png "自定义rul")  
  `);i(this,"DescD2",`
  #### 帮助
  - 如下图所示.
  - 从表里有三个字段，两个外键或者枚举类型的字段，一个数值类型的字段. 
  - 需要交叉数据展现模式，用于数据采集或者展现。
  - 从左侧开始,第1个字段是第1维度,头部是第2维度. 
  #### 表格模式效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/D2.png "自定义rul")  
  - 维度1：年级.
  - 维度2：政治面貌.
  `);i(this,"DescD3Top",`
  #### 帮助
  - 如下图所示.
  - 从表里有四个字段，三个外键或者枚举类型，一个数值类型的字段. 
  - 需要交叉数据展现模式，用于数据采集或者展现。
  #### 表格模式效果图
  - 展现效果
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/D3Top.png "3维度左侧")  
  - 存储效果
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/YSTable.png "3维度左侧")  
  `);i(this,"DescD3Left",`
  #### 帮助
  - 如下图所示.
  - 从表里有四个字段，三个外键或者枚举类型，一个数值类型的字段. 
  - 需要交叉数据展现模式，用于数据采集或者展现。
  #### 表格模式效果图
  - 展现效果
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/D3Left.png "3维度左侧")  
  - 存储效果
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/YSTable.png "3维度左侧")  
  `);this.PageTitle="展示模式"}Init(){this.entity=new d,this.KeyOfEn="ListShowModel",this.AddGroup("A","常规模式"),this.Blank("0","表格(默认)",this.Desc0),this.Blank("1","卡片模式",this.Desc1),this.SingleTB("2","自定义URL",n.UrlDtl,this.Desc2,"请输入自定义的url"),this.AddGroup("B","报表模式"),this.AddEntity("3","2维表",new D,this.DescD2),this.AddEntity("4","3维表(左)",new r,this.DescD3Left),this.AddEntity("5","3维表(上)",new r,this.DescD3Top)}BtnClick(o,s,g){}AfterSave(o,s){}}export{v as GPE_ListShowModel};
