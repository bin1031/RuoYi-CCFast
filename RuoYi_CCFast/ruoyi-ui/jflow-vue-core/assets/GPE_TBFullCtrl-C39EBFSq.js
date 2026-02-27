var y=Object.defineProperty;var T=(l,t,e)=>t in l?y(l,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):l[t]=e;var s=(l,t,e)=>T(l,typeof t!="symbol"?t+"":t,e);var F=(l,t,e)=>new Promise((o,r)=>{var p=i=>{try{n(e.next(i))}catch(m){r(m)}},a=i=>{try{n(e.throw(i))}catch(m){r(m)}},n=i=>i.done?o(i.value):Promise.resolve(i.value).then(p,a);n((e=e.apply(l,t)).next())});import{TBFullCtrl1 as g}from"./TBFullCtrl1-CRf7XqAP.js";import{PageBaseGroupEdit as L}from"./PageBaseGroupEdit-XA5NiGIs.js";import{TBFullCtrl2 as h}from"./TBFullCtrl2-DiSQ1XiU.js";import{M as d,a as K}from"./MapExt-BqYiDMSK.js";import{r as E,G as u,k as S}from"./entry/index-D1KiW6Ye-1772173619516.js";import{MENoNameP1 as c}from"./MENoNameP1-BuORK-NC.js";import"./Help-D0bDMZWg.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";class f extends L{constructor(){super("GPE_TBFullCtrl");s(this,"Desc0",`
  #### 禁用自动完成
  - 不启用文本框自动完成功能，需要手动输入完整内容。
  - 适用于不需要自动完成提示的场景。
  #### 自动完成说明
  - **定义**：文本框的自动完成，就是在文本框输入的时候，输入特定的关键字就可以搜索到要填写的内容。
  - **应用场景**：人员输入、药品输入等需要快速搜索的场景。
  - **模式分类**：分为简洁模式与表格模式两种。
  #### 效果图
  - 简洁模式
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/TBFullCtrl/Simple.png "屏幕截图.png")
  - 表格模式
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/TBFullCtrl/Simple1.png "屏幕截图.png")
  `);s(this,"Desc1",`
  #### 简洁模式
  - 简单的下拉提示列表，显示编号和名称。
  - 适用于只需要显示基本信息的情况。
  #### 填充SQL配置
  1. 设置一个查询的SQL语句，该SQL必须包含 No, Name 列，用于展示快速补全的部分。
  2. 该SQL必须包含 @Key 关键字，@Key 代表输入文本框的值。
  3. SQL返回的列与其他字段名称保持一致，就可以完成控件数据的自动填充。
  4. **示例**：\`SELECT No,Name FROM WF_Emp WHERE No LIKE '%@Key%'\`
  5. **注意**：为防止URL编码，规定like的第一个%写成[%]，如果like '%@Key%' 写成'[%]@Key%'
  #### 填充URL配置
  1. 设置URL，返回的必须是json格式。
  2. **示例**：\`/App/Handler.ashx?DoType=Emps&Key=@Key\`
  3. @Key 是输入的关键字
  #### 配置图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/TBFullCtrl/SimplePeizhi.png "配置说明")
  #### 效果图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/TBFullCtrl/Simple.png "配置说明")
  `);s(this,"Desc2",`
  #### 表格模式
  - 表格形式展示更多信息，可以显示多个字段的内容。
  - 适用于需要显示详细信息的情况。
  #### 填充SQL配置
  1. 设置一个查询的SQL语句，该SQL必须包含 No, Name 列，用于展示快速补全的部分。
  2. 该SQL必须包含 @Key 关键字，@Key 代表输入文本框的值。
  3. SQL返回的列与其他字段名称保持一致，就可以完成控件数据的自动填充。
  4. **示例**：\`SELECT No,Name,Name as CaoZuoYuanMingCheng,Tel as DianHua,Email,FK_Dept FROM WF_Emp WHERE No LIKE '%@Key%'\`
  5. **注意**：为防止URL编码，规定like的第一个%写成[%]，如果like '%@Key%' 写成'[%]@Key%'
  #### 配置图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/TBFullCtrl/SimplePeizhi1.png "配置说明")
  #### 效果图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/TBFullCtrl/Simple1.png "配置说明")
  `);this.PageTitle="文本框自动完成"}Init(){return F(this,null,function*(){this.entity=new d,this.KeyOfEn=K.DoWay,yield this.entity.InitDataForMapAttr("TBFullCtrl",this.GetRequestVal("PKVal"),"None"),this.Btns=[{pageNo:"Simple",list:["填充"]},{pageNo:"Table",list:["填充"]},{pageNo:"SimpleSFTable",list:["填充","字典维护"]},{pageNo:"TableSFTable",list:["填充","字典维护"]}],this.AddGroup("A","文本框自动完成"),this.AddEntity("Simple","简洁模式",new g,this.Desc1),this.AddEntity("Table","表格模式",new h,this.Desc2),this.AddEntity("SimpleSFTable","简洁模式(字典表)",new c,this.Desc1),this.AddEntity("TableSFTable","表格模式(字典表)",new c,this.Desc2),this.Blank("None","禁用",this.Desc0)})}AfterSave(e,o){}BtnClick(e,o,r){var p;if(r=="字典维护"){const a=E.UrlSearch("TS.FrmUI.SFTable");return new u(S.OpenUrlByDrawer75,a)}if(r==="落值填充"||r==="填充"){const a=E.UrlEn("TS.MapExt.FullData",(p=this.entity)==null?void 0:p.MyPK);return new u(S.OpenUrlByDrawer75,a)}}}export{f as GPE_TBFullCtrl};
