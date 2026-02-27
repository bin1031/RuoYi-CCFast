var F=Object.defineProperty;var E=(o,e,t)=>e in o?F(o,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[e]=t;var p=(o,e,t)=>E(o,typeof e!="symbol"?e+"":e,t);var m=(o,e,t)=>new Promise((u,s)=>{var l=r=>{try{a(t.next(r))}catch(n){s(n)}},i=r=>{try{a(t.throw(r))}catch(n){s(n)}},a=r=>r.done?u(r.value):Promise.resolve(r.value).then(l,i);a((t=t.apply(o,e)).next())});import{M as g,a as A}from"./MapExt-BqYiDMSK.js";import{PageBaseGroupEdit as N}from"./PageBaseGroupEdit-XA5NiGIs.js";import{GPEAutoFullDLL as S}from"./GPEAutoFullDLL-tG_HBYiE.js";import{ay as h,r as L,G as D,k as c}from"./entry/index-D1KiW6Ye-1772173619516.js";import{GPEAutoFullDDLSFTable as d}from"./GPEAutoFullDDLSFTable-C00b6aW8.js";import"./Help-D0bDMZWg.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";class T extends N{constructor(){super("GPE_AutoFullDLL");p(this,"Desc0",`
  #### 不启用显示过滤
  - 不启用过滤功能，下拉框显示所有选项。
  - 适用于不需要过滤的场景。
  #### 显示过滤说明
  - **功能**：启用过滤功能，应用SQL语句等，得到系统返回值，对数据进行过滤处理。
  - **应用场景**：选取主讲人、选取班主任等需要根据条件过滤的场景。
  - **加载时机**：在表单加载的时候填充过滤后的数据。
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/AutoFullDLL/Img/AutoFullDLL.png "屏幕截图.png") 
  `);p(this,"Desc1",`
  #### 自定义设置
  - 通过SQL语句自定义过滤条件，对下拉框选项进行过滤。
  - **SQL要求**：该SQL必须返回No,Name两个列。
  - **表达式支持**：支持ccbpm表达式。
  - **SQL示例**：\`SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'\`
  #### 应用场景
  - **选择会议主持人**：从本部门中选择，SQL: \`SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'\`
  - **选择班主任**：从符合条件的教师中选择
  #### 配置图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/AutoFullDLL/Img/AutoFullDLLSetting.png "屏幕截图.png")
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/AutoFullDLL/Img/AutoFullDLL.png "屏幕截图.png")
  #### 注意事项
  - SQL必须返回No和Name两列
  - 支持使用环境变量，如@WebUser.DeptNo
  - 过滤条件会在表单加载时执行
  `);p(this,"Desc2",`
  #### 绑定字典表
  - 使用字典表作为数据源，对下拉框选项进行过滤。
  - **字典维护**：您可以维护字典表，通过"字典维护"按钮打开字典管理页面。
  - **优势**：使用字典表可以更方便地管理选项数据，支持动态维护。
  #### 使用场景
  - 选项数据需要经常维护的场景
  - 多个表单共享同一组选项的场景
  - 需要统一管理选项数据的场景
  #### 配置步骤
  1. 选择"绑定字典表"选项
  2. 点击"字典维护"按钮创建或选择字典表
  3. 配置字典表的过滤条件
  4. 保存配置
  #### 注意事项
  - 需要先创建字典表
  - 字典表必须包含No和Name字段
  - 可以通过"字典维护"按钮管理字典表
  `);this.PageTitle="设置显示过滤(废)"}Init(){return m(this,null,function*(){this.entity=new g,this.KeyOfEn=A.DoWay,this.Btns=[{pageNo:"2",list:["字典维护"]}],yield this.entity.InitDataForMapAttr("AutoFullDLL",this.GetRequestVal("PKVal")),this.AddGroup("A","设置显示过滤"),this.Blank("0","不启用",this.Desc0),this.AddEntity("1","自定义设置",new S,this.Desc1),this.AddEntity("2","绑定字典表",new d,this.Desc2)})}AfterSave(t,u){}BtnClick(t,u,s){return m(this,null,function*(){var l;if(s=="字典属性"){const i=(l=this.entity)==null?void 0:l.Doc;if(!i){alert("请选择绑定的字典，然后执行保存按钮.");return}const a=new h(i);yield a.Retrieve();const r=a.GetParaString("EnName",""),n=L.UrlEn(r,a.No);return new D(c.OpenUrlByDrawer75,n)}if(s=="字典维护"){const i=L.UrlSearch("TS.FrmUI.SFTable");return new D(c.OpenUrlByDrawer75,i)}})}}export{T as GPE_AutoFullDLL};
