var c=Object.defineProperty;var P=(s,t,e)=>t in s?c(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var i=(s,t,e)=>P(s,typeof t!="symbol"?t+"":t,e);var n=(s,t,e)=>new Promise((p,a)=>{var m=r=>{try{D(e.next(r))}catch(l){a(l)}},o=r=>{try{D(e.throw(r))}catch(l){a(l)}},D=r=>r.done?p(r.value):Promise.resolve(r.value).then(m,o);D((e=e.apply(s,t)).next())});import{M as h,a as d}from"./MapExt-BqYiDMSK.js";import{DtlImpEn1 as G}from"./DtlImpEn1-QfWTekGy.js";import{DtlImpEn3 as I}from"./DtlImpEn3-BVHgDXMv.js";import{DtlTreeEns as u}from"./DtlTreeEns-BrN_HLmB.js";import{PageBaseGroupEdit as g}from"./PageBaseGroupEdit-XA5NiGIs.js";import"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Help-D0bDMZWg.js";class C extends g{constructor(){super("GPE_DtlImp");i(this,"Desc0",`
  #### 无，不设置导入
  - 不设置导入功能，从表不显示导入按钮。
  - **特点**：不提供导入功能，需要手动录入数据。
  - **适用场景**：不需要导入功能的场景。
  `);i(this,"Desc1",`
  #### 表格查询(简单模式-SQL)
  - 按照要求配置数据源，在从表上显示导入功能。
  - **特点**：使用SQL查询数据源，简单易用。
  - **适用场景**：需要从SQL数据源导入数据的场景。
  #### 使用说明
  - 配置SQL数据源
  - 在从表上显示导入功能
  - 点击导入按钮，从数据源选择数据导入
  #### 数据验证
  - 系统首先检查数据是否正确，如果有非法的数据，系统就会0导入。
  #### 检查内容
  1. 数值类型的字段是否为空合法
  2. 日期字段格式是否合理
  3. 枚举字段是否完整，比如：性别字段，枚举是男、女
  4. 外键字段(外部数据源)是否符合要求
  #### 效果图
  - ![从表导入:效果图.](./resource/WF/CCForm/DtlImpByTable.png "从表导入")
  `);i(this,"Desc3",`
  #### 表格查询模式（高级）
  - 按照要求配置数据源，在从表上显示导入功能。
  - **特点**：高级的表格查询导入，支持更复杂的配置。
  - **适用场景**：需要高级导入功能的场景。
  #### 使用说明
  - 配置高级数据源
  - 在从表上显示导入功能
  - 点击导入按钮，从数据源选择数据导入
  #### 数据验证
  - 系统首先检查数据是否正确，如果有非法的数据，系统就会0导入。
  #### 检查内容
  1. 数值类型的字段是否为空合法
  2. 日期字段格式是否合理
  3. 枚举字段是否完整，比如：性别字段，枚举是男、女
  4. 外键字段(外部数据源)是否符合要求
  #### 设置
  - ![从表导入:效果图.](./resource/WF/CCForm/DtlImpByTableSetting.png "从表导入")
  #### 效果图
  - ![从表导入:效果图.](./resource/WF/CCForm/DtlImpByTable.png "从表导入")
  `);i(this,"Desc4",`
  #### 左树右表(TreeEns)
  - 树形结构的数据导入，左侧显示树形结构，右侧显示表格数据。
  - **特点**：适合树形结构的数据导入。
  - **适用场景**：需要从树形结构数据源导入数据的场景。
  #### 使用说明
  - 配置树形数据源
  - 在从表上显示导入功能
  - 点击导入按钮，从树形数据源选择数据导入
  #### 数据验证
  - 系统首先检查数据是否正确，如果有非法的数据，系统就会0导入。
  #### 检查内容
  1. 数值类型的字段是否为空合法
  2. 日期字段格式是否合理
  3. 枚举字段是否完整
  4. 外键字段(外部数据源)是否符合要求
  `);i(this,"help5",`
  #### 自定义url模式
  - 对于比较复杂的导入，系统满足不了，需要个性化实现，就使用该模式。
  - **特点**：完全自定义，可以实现任何导入逻辑。
  - **适用场景**：需要复杂导入逻辑的场景。
  #### 使用说明
  - 系统提供一个Demo，请参考/DataUser/DtlImpDemo.vue
  - 如何使用参考Demo
  - 输入URL，比如：\`/src/DataUser/DtlImpDemo.vue\`
  #### 注意事项
  - URL必须有效且可访问
  - 建议参考Demo实现
  - 需要自己实现导入逻辑
  `);i(this,"helpGPN",`
  #### 自定义GPN模式
  - 首先写一个GPN，增加一个AddFileUpload的方法。
  - **特点**：使用GPN实现导入逻辑，适合复杂场景。
  - **适用场景**：需要复杂导入逻辑的场景。
  #### 使用说明
  - 系统提供一个Demo，请参考/DataUser/DtlImpDemo.vue
  - 如何使用参考Demo
  - 输入GPN的ClassID，比如：\`GPN_XXXX\`
  #### 注意事项
  - GPN必须存在且可访问
  - GPN必须实现AddFileUpload方法
  - 建议参考Demo实现
  `);this.PageTitle="从表导入"}Init(){this.entity=new h,this.KeyOfEn=d.DoWay,this.AddGroup("A","从表导入模式"),this.Blank("0","无,不设置(默认)",this.Desc0),this.AddEntity("1","表格查询(简单模式-SQL)",new G,this.Desc1),this.AddEntity("3","表格查询模式（高级）",new I,this.Desc3),this.AddEntity("4","左树右表(TreeEns)",new u,this.Desc4),this.AddGroup("B","自定义模式"),this.SingleTB("5","自定义url模式","Tag1",this.help5,"请输入URL:比如/src/DataUser/DtlImpDemo.vue"),this.SingleTB("6","自定义GPN模式","Tag1",this.helpGPN,"请输入GPN的ClassID,比如:GPN_XXXX")}AfterSave(e,p){return n(this,null,function*(){const a=new h,m=this.params.RefPKVal,o=this.params.RefPKVal+this.params.suffix;a.setPKVal(o),yield a.Retrieve(),a.SetValByKey("FK_MapData",m),a.DirectUpdate()})}BtnClick(e,p,a){}}export{C as GPE_DtlImp};
