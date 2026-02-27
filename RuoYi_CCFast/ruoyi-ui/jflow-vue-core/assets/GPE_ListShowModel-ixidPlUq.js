var c=Object.defineProperty;var g=(o,e,t)=>e in o?c(o,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[e]=t;var i=(o,e,t)=>g(o,typeof e!="symbol"?e+"":e,t);var D=(o,e,t)=>new Promise((l,r)=>{var p=s=>{try{n(t.next(s))}catch(m){r(m)}},h=s=>{try{n(t.throw(s))}catch(m){r(m)}},n=s=>s.done?l(s.value):Promise.resolve(s.value).then(p,h);n((t=t.apply(o,e)).next())});import{PageBaseGroupEdit as L}from"./PageBaseGroupEdit-XA5NiGIs.js";import{MapDtl as M,MapDtlAttr as F}from"./MapDtl-Cv0K0k9Z.js";import{ListShoModel2D as a}from"./ListShoModel2D-nQYAmwiZ.js";import{ListShoModel3D as d}from"./ListShoModel3D-CFpuDwlD.js";import{y as S,H as w}from"./entry/index-D1KiW6Ye-1772173619516.js";import"./Help-D0bDMZWg.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";class E extends L{constructor(){super("GPE_ListShowModel");i(this,"Desc0",`
  #### 表格模式（默认）
  - 从表展示方式为表格的形式，这是默认的展示模式。
  - **特点**：标准的表格展示，适合大多数场景。
  - **适用场景**：常规的数据展示和编辑。
  #### 表格模式效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/ListShowModelBiaoge.png "从表模式")  
  `);i(this,"Desc1",`
  #### 卡片模式
  - 从表展示方式为卡片的形式，适合数据量比较多的情况。
  - **特点**：以卡片形式展示每条数据，视觉效果更好。
  - **适用场景**：数据量比较多，有从表的场景。
  #### 卡片模式效果图
  - 卡片
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/ListShowModelkapian.png "卡片模式")  
  - 局部放大
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/ListShowModelkapian1.png "卡片模式")  
  #### 注意事项
  - 卡片模式需要先设计经典表单
  - 保存后会自动初始化表单设计器
  `);i(this,"Desc2",`
  #### 自定义URL
  - 从表展示方式为自定义URL，当现在的从表不能满足客户对数据展现采集的要求时使用。
  - **说明**：需要写一个自定义的URL实现，但是数据还是要存储在当前从表里面。
  - **应用场景**：对输入的复杂计算，目前的从表不能控制到位。
  #### URL定义方式
  - **全路径**：路径是以http://、https://开头
    - 示例：\`http://example.com/dtl?RefPK=@WorkID\`
  - **本机路径**：以/#/开头
    - 示例：\`/#/CCMobile/CCForm/Dtl?EnName=Bill_DanJuCongBiao&RefPK=@WorkID\`
  - **组件**：以/src/开头，组件中含有.vue
    - 示例：\`/src/WF/CCFrom/Dtl.vue?EnName=Bill_DanJuCongBiao&RefPK=@WorkID\`
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/SelfUrl.png "自定义url")  
  #### 注意事项
  - URL必须有效且可访问
  - 系统会自动替换参数值（如@WorkID）
  - 数据仍然存储在当前从表中
  `);i(this,"Desc6",`
  #### 损益表模式
  - 左侧是一个树结构的目录，右侧有两列数值的类型数据：本期、基期（同期）。
  - **适用场景**：财务报表、统计报表等需要对比本期和基期数据的场景。
  #### 创建步骤
  1. 首先在字典库创建一个树结构字段：数据源 => 本机数据源 => 字典 => 新建字典 => 选择树结构字典，并维护数据内容。
  2. 根目录数据不计算。
  3. 在当前表单里，增加一个外键类型的字段，并选择该树结构的外键字典。
  4. 在从表属性里，找到展示模式 => 选择损益表的模式。
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/ListShowMode6.png "损益表模式")  
  #### 注意事项
  - 需要先创建树结构字典
  - 从表必须包含外键字段和两个数值字段（本期、基期）
  - 根目录数据不参与计算
  `);i(this,"DescD2",`
  #### 2维表
  - 从表里有三个字段：两个外键或者枚举类型的字段，一个数值类型的字段。
  - 需要交叉数据展现模式，用于数据采集或者展现。
  - **维度说明**：从左侧开始，第1个字段是第1维度，头部是第2维度。
  #### 使用场景
  - 数据采集：需要按两个维度采集数据
  - 数据展现：需要按两个维度展现数据
  #### 表格模式效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/D2.png "2维表")  
  - 维度1：年级
  - 维度2：政治面貌
  #### 注意事项
  - 从表必须包含两个外键或枚举字段和一个数值字段
  - 第一个字段作为行维度，第二个字段作为列维度
  `);i(this,"DescD3Top",`
  #### 3维表(上)
  - 从表里有四个字段：三个外键或者枚举类型，一个数值类型的字段。
  - 需要交叉数据展现模式，用于数据采集或者展现。
  - **维度说明**：上方为第一维度。
  #### 使用场景
  - 数据采集：需要按三个维度采集数据
  - 数据展现：需要按三个维度展现数据
  #### 表格模式效果图
  - 展现效果
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/D3Top.png "3维度上方")  
  - 存储效果
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/YSTable.png "存储效果")  
  #### 注意事项
  - 从表必须包含三个外键或枚举字段和一个数值字段
  - 第一个字段作为上方维度，第二个字段作为行维度，第三个字段作为列维度
  `);i(this,"DescD3Left",`
  #### 3维表(左)
  - 从表里有四个字段：三个外键或者枚举类型，一个数值类型的字段。
  - 需要交叉数据展现模式，用于数据采集或者展现。
  - **维度说明**：左侧为第一维度。
  #### 使用场景
  - 数据采集：需要按三个维度采集数据
  - 数据展现：需要按三个维度展现数据
  #### 表格模式效果图
  - 展现效果
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/D3Left.png "3维度左侧")  
  - 存储效果
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/YSTable.png "存储效果")  
  #### 注意事项
  - 从表必须包含三个外键或枚举字段和一个数值字段
  - 第一个字段作为左侧维度，第二个字段作为行维度，第三个字段作为列维度
  `);this.PageTitle="展示模式"}Init(){this.entity=new M,this.KeyOfEn="ListShowModel",this.AddGroup("A","常规模式"),this.Blank("0","表格(默认)",this.Desc0),this.Blank("1","卡片模式",this.Desc1),this.SingleTB("2","自定义URL",F.UrlDtl,this.Desc2,"请输入自定义的url"),this.AddGroup("B","报表模式"),this.AddEntity("3","2维表",new a,this.DescD2),this.AddEntity("4","3维表(左)",new d,this.DescD3Left),this.AddEntity("5","3维表(上)",new d,this.DescD3Top),this.AddGroup("C","固定行表格");const t=this.RefPKVal;this.SelectItemsByList("6","损益表模式",this.Desc6,!1,S.SQLOfIncomeStatement(t),"InitDBAttrs"),this.AddEntity("7","大类小类",new a,this.DescD3Top)}BtnClick(t,l,r){}AfterSave(t,l){return D(this,null,function*(){if(t==="1"){const r=new w("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner");r.AddPara("FrmID",this.RefPKVal),yield r.DoMethodReturnString("Designer_Init")}})}}export{E as GPE_ListShowModel};
