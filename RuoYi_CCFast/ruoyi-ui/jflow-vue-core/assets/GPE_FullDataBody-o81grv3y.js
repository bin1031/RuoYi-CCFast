var E=Object.defineProperty;var A=(a,e,t)=>e in a?E(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var D=(a,e,t)=>A(a,typeof e!="symbol"?e+"":e,t);var F=(a,e,t)=>new Promise((c,i)=>{var n=r=>{try{s(t.next(r))}catch(l){i(l)}},o=r=>{try{s(t.throw(r))}catch(l){i(l)}},s=r=>r.done?c(r.value):Promise.resolve(r.value).then(n,o);s((t=t.apply(a,e)).next())});import{M as B,a as T}from"./MapExt-BqYiDMSK.js";import{cY as y,r as d,G as S,k as f}from"./entry/index-D1KiW6Ye-1772173619516.js";import{FullBodySFTable as L}from"./FullBodySFTable-0frvofQE.js";import{FullBodySelf as C}from"./FullBodySelf-yARwYdH8.js";import{PageBaseGroupEdit as I}from"./PageBaseGroupEdit-XA5NiGIs.js";import{b as M}from"./antd-CUTIsBG-.js";import"./vue-B_nnECRD.js";import"./Help-D0bDMZWg.js";class _ extends I{constructor(){super("GPE_FullDataBody");D(this,"Desc0",`
  #### 不填充主表
  - 对控件没有填充要求，字段值变化后，其他字段不会自动填充。
  - 适用于不需要自动填充的场景。
  #### 填充主表说明
  - **定义**：当选项发生变化后，同表单的其他控件的数据需要变化，我们把这样的行为称为其他控件填充。
  - **应用场景**：比如下拉框的人员变化后，其他的字段就跟着变化。
  - **示例**：如下图，当人员选择变化时，Email自动变化。
  #### 效果图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DDLFullCtrl/Img/DDLFullCtrl.png "屏幕截图.png") 
  `);D(this,"Desc1",`
  #### 启用填充主表
  - 当选项发生变化后，同表单的其他控件的数据需要变化，我们把这样的行为称为其他控件填充。
  - 点击设置进入详细设置页面。
  #### 应用场景
  - **选择操作员**：需要把操作员的电话、邮件填充到主表其他字段里面，需要把操作员的角色显示到下拉框里面。
  - **人员选择**：人员是一个下拉框，人员变动的时候，其他的控件也在跟着变动。
  - **产品选择**：选择产品后，自动填充产品的价格、规格等信息。
  #### 配置方式
  - **自定义设置**：通过自定义SQL或WebApi配置填充规则
  - **绑定查询**：使用已配置的查询作为数据源，点击"字段对应"按钮配置字段映射关系
  #### 配置图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DDLFullCtrl/Img/DDLFullCtrlSetting.png "屏幕截图.png") 
  #### 运行图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DDLFullCtrl/Img/DDLFullCtrl.png "屏幕截图.png") 
  #### 功能说明
  - 设置字段在值变化后，填充主表其他字段
  - 支持填充多个字段
  - 支持使用查询作为数据源
  #### 注意事项
  - 需要配置数据源，数据源必须包含填充所需的字段
  - 填充字段的名称必须与目标字段名称匹配
  - 字段值变化时，会自动触发填充
  - 使用"绑定查询"时，需要先配置查询，然后点击"字段对应"配置字段映射关系
  `);this.PageTitle="填充主表"}Init(){return F(this,null,function*(){this.entity=new B,this.KeyOfEn=T.Tag5,this.Btns=[{pageNo:"SFTable",list:["字段对应","查询维护"]}],this.AddGroup("A","填充主表"),this.Blank("None","不填充",this.Desc0),this.AddEntity("Self","自定义设置",new C,this.Desc1),this.AddEntity("SFTable","绑定查询",new L,this.Desc1)})}BtnClick(t,c,i){return F(this,null,function*(){var n,o,s,r,l,u,g;if(i==="设置参数"||i=="字段对应"){yield(n=this.entity)==null?void 0:n.Retrieve();const m=(o=this.entity)==null?void 0:o.Tag6;if(!m){M.error("当前字段不存在，请先保存再执行关联");return}const p=new y(m);yield p.Retrieve();const h=(s=this.entity)==null?void 0:s.MyPK;yield p.AddSln(h,(r=this.entity)==null?void 0:r.FK_MapData);const w=d.UrlDtlBatch("TS.FrmUI.SFColumnSln","&RefPKVal="+h+"&FrmID="+((l=this.entity)==null?void 0:l.FK_MapData));return new S(f.OpenUrlByDrawer75,w)}if(i==="查询属性"||i==="查询维护"){yield new y((u=this.entity)==null?void 0:u.Tag6).Retrieve();const p=d.UrlEn("TS.FrmUI.SFSearch",(g=this.entity)==null?void 0:g.Tag6);return new S(f.OpenUrlByDrawer75,p)}})}AfterSave(t,c){}}export{_ as GPE_FullDataBody};
