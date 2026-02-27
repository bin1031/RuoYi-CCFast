var F=Object.defineProperty;var L=(i,t,e)=>t in i?F(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var p=(i,t,e)=>L(i,typeof t!="symbol"?t+"":t,e);var l=(i,t,e)=>new Promise((g,o)=>{var s=r=>{try{a(e.next(r))}catch(c){o(c)}},n=r=>{try{a(e.throw(r))}catch(c){o(c)}},a=r=>r.done?g(r.value):Promise.resolve(r.value).then(s,n);a((e=e.apply(i,t)).next())});import{PageBaseGroupEdit as A}from"./PageBaseGroupEdit-XA5NiGIs.js";import{M as S,a as y}from"./MapExt-BqYiDMSK.js";import{G as m,k as D,ay as N,r as E}from"./entry/index-D1KiW6Ye-1772173619516.js";import{GPEActiveDDLSelfSetting2025 as u}from"./GPEActiveDDLSelfSetting2025-BOprWPrV.js";import"./Help-D0bDMZWg.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";class w extends A{constructor(){super("GPE_ActiveDDL");p(this,"Desc0",`
  #### 级联下拉框说明
  - **定义**：当一个下拉框的数据源变化后，另外一个下拉框的数据同时发生变化，我们把这样的行为称为级联下拉框。
  - **级联关系**：级联关系可以体现在主表上，也可以体现在从表上。
  - **无限级联**：如果实现两级级联，就可以实现无限制的级联。
  #### 使用场景示例
  - **大类、小类**：选择大类后，小类下拉框自动更新为对应的小类选项
  - **片区、省份、城市、市县**：多级级联，选择片区后，省份、城市、市县依次更新
  - **部门、科室、岗位**：组织架构的级联选择
  #### 主表无限级联效果图
  - 省份城市级联示例
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/ActiveDDL/Img/MainTable.png "省份城市.png")  
  #### 从表的级联效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/ActiveDDL/Img/Dtl.png "省份城市从表.png")  
  `);p(this,"GPEActiveDDLSelfSetting",`
  #### 配置数据源
  - 为了兼容旧版本，保留此模式。新模式下，建议使用查询模式。
  - 在文本框中输入一个SQL，具有编号、标签的列，给联动的下拉框填充数据。
  - 配置的SQL语句需要含有 @Key 代表当前字段选择的值。
  #### 关系数据库配置
  - **SQL格式**：\`SELECT No, Name FROM CN_SF WHERE FK_PQ = '@Key'\`
  - **示例1**：\`SELECT No, Name FROM CN_SF WHERE FK_PQ = '@Key'\`（省份级联）
  - **示例2**：\`SELECT No, Name FROM CN_City WHERE FK_SF = '@Key'\`（城市级联）
  - **@Key说明**：@Key是ccflow约定的关键字，是主下拉框传递过来的值。
  - **编号规则**：主菜单是编号的是从动菜单编号的前几位，不必联动内容。
  - **示例**：主下拉框是省份，联动菜单是城市。
  #### WebApi模式配置
  - **URL格式**：\`/xxxx/@WebUser.No/@MyFormName/@WorkID\`
  - **格式说明**：
    1. 设置选择的web服务地址的后部分
    2. 设置的内容如果需要变量就使用 @+字段名
    3. 支持ccbpm的表达式
  #### 配置图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/ActiveDDL/Img/MainTableSetting.png "省份城市.png")  
  #### 主表无限级联效果图
  - 省份城市级联示例
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/ActiveDDL/Img/MainTable.png "省份城市.png")  
  #### 从表的级联效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/ActiveDDL/Img/Dtl.png "省份城市从表.png")  
  #### 注意事项
  - 建议使用查询模式进行配置，功能更强大，配置更灵活
  - SQL中必须包含 @Key 参数，用于接收主下拉框的值
  - 返回的数据必须包含 No（编号）和 Name（名称）两列
  `);p(this,"GPEActiveDDLSFTable",`
  #### 查询定义
  - 把表单中用到对外部数据的获取行为，我们称为查询.
  - 查询有一些参数输入，通过查询类的计算获得数据源.
  #### 如何设置查询?
  - 在表单设计器工具栏中，找到系统管理，查询管理.
  - 进入查询列表，然后新建查询.
  #### 帮助
 - 查询定义: 输入要求的参数，经过系统处理，返回要指定的数据.
 - 一个查询通常有关系数据库与web服务两个类型.
 - 查询：就是从已经设置的查询库中选择一个查询.
 - 系统设置的查询库，都已经约定好了要输入的参数名字.
 #### 参数格式
 - 格式: {Url参数名1}=@字段名或者ccbpm表达式1;{Url参数名2}=@字段名或者ccbpm表达式2;
 - 多个参数使用分号分隔.
 - 实例: Url格式: /BU_PDT/{appcode}/{accesstoken}/{BU}
 - 实例配置: {BU_PDT}=@BU;{appcode}=@WebUser.No;{accesstoken}=@Token
 #### 配置图
 - 待提供
  ...
  `);this.PageTitle="级联下拉框"}Init(){return l(this,null,function*(){this.entity=new S,this.KeyOfEn=y.DoWay,this.Btns=[{pageNo:"2",list:["字典维护"]}],yield this.entity.InitDataForMapAttr("ActiveDDL",this.GetRequestVal("PKVal")),this.AddGroup("A","级联下拉框"),this.AddEntity("1","配置数据源",new u,this.GPEActiveDDLSelfSetting),this.Blank("0","不启用",this.Desc0)})}BtnClick(e,g,o){return l(this,null,function*(){var s;if(o=="字典属性"){const n=(s=this.entity)==null?void 0:s.Doc;if(!n)return new m(D.Error,"请选择绑定的字典，然后执行保存按钮。");const a=new N(n);yield a.Retrieve();const r=a.GetParaString("EnName",""),c=E.UrlEn(r,a.No);return new m(D.OpenUrlByDrawer75,c)}if(o=="字典维护"){const n=E.UrlSearch("TS.FrmUI.SFTable");return new m(D.OpenUrlByDrawer75,n)}return new m(D.DoNothing)})}AfterSave(e,g){}}export{w as GPE_ActiveDDL};
