var l=Object.defineProperty;var p=(i,t,e)=>t in i?l(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var o=(i,t,e)=>(p(i,typeof t!="symbol"?t+"":t,e),e);import{PageBaseGroupEdit as m}from"./PageBaseGroupEdit-CpQYhv2v.js";import{MapDtl as d,MapDtlAttr as n}from"./MapDtl-CUPtCyWR.js";import{ListShoModel2D as D}from"./ListShoModel2D-DVEVg49l.js";import{ListShoModel3D as s}from"./ListShoModel3D-CWuM959H.js";import"./entry/index-DWGGoYRS-1717460562400.js";import"./vue-BELWaG5H.js";import"./antd-CAq2h-hM.js";import"./Help-B-ydULcp.js";class A extends m{constructor(){super("GPE_ListShowModel");o(this,"Desc0",`
  #### 帮助
  - 定义: 从表展示方式为表格的形式。
  #### 表格模式效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/ListShowModelBiaoge.png "从表模式")  
  `);o(this,"Desc1",`
  #### 帮助
  - 定义: 从表展示方式为卡片的形式。
  - 场景：数据量比较多, 有从表.
  #### 卡片模式效果图
  - 卡片
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/ListShowModelkapian.png "卡片模式")  

  #### 局部放大
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/ListShowModelkapian1.png "卡片模式")  

  `);o(this,"Desc2",`
  #### 帮助
  - 定义: 从表展示方式为自定义URL。
  - 说明：该模式下，是当现在的从表不能满足客户对数据展现采集的要求，需要写一个自定义的url实现，但是数据还是要存储在当前从表里面来。
  - 比如：对输入的复杂的计算,目前的从表不能控制到位.
  #### 效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/SelfUrl.png "自定义rul")  
  `);o(this,"DescD2",`
  #### 帮助
  - 如下图所示.
  - 从表里有三个字段，两个外键或者枚举类型的字段，一个数值类型的字段. 
  - 需要交叉数据展现模式，用于数据采集或者展现。
  - 从左侧开始,第1个字段是第1维度,头部是第2维度. 
  #### 表格模式效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/D2.png "自定义rul")  
  - 维度1：年级.
  - 维度2：政治面貌.
  `);o(this,"DescD3Top",`
  #### 帮助
  - 如下图所示.
  - 从表里有四个字段，三个外键或者枚举类型，一个数值类型的字段. 
  - 需要交叉数据展现模式，用于数据采集或者展现。
  #### 表格模式效果图
  - 展现效果
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/D3Top.png "3维度左侧")  
  - 存储效果
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/YSTable.png "3维度左侧")  
  `);o(this,"DescD3Left",`
  #### 帮助
  - 如下图所示.
  - 从表里有四个字段，三个外键或者枚举类型，一个数值类型的字段. 
  - 需要交叉数据展现模式，用于数据采集或者展现。
  #### 表格模式效果图
  - 展现效果
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/D3Left.png "3维度左侧")  
  - 存储效果
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/YSTable.png "3维度左侧")  
  `);this.PageTitle="展示模式"}Init(){this.entity=new d,this.KeyOfEn="ListShowModel",this.AddGroup("A","常规模式"),this.Blank("0","表格(默认)",this.Desc0),this.Blank("1","卡片模式",this.Desc1),this.SingleTB("2","自定义URL",n.UrlDtl,this.Desc2,"请输入自定义的url"),this.AddGroup("B","报表模式"),this.AddEntity("3","2维表",new D,this.DescD2),this.AddEntity("4","3维表(左)",new s,this.DescD3Left),this.AddEntity("5","3维表(上)",new s,this.DescD3Top)}BtnClick(e,r,g){}AfterSave(e,r){}}export{A as GPE_ListShowModel};
