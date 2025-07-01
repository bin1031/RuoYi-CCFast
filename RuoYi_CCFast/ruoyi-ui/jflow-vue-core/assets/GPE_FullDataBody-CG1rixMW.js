var w=Object.defineProperty;var L=(i,r,t)=>r in i?w(i,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[r]=t;var F=(i,r,t)=>L(i,typeof r!="symbol"?r+"":r,t);var D=(i,r,t)=>new Promise((s,l)=>{var o=e=>{try{n(t.next(e))}catch(a){l(a)}},p=e=>{try{n(t.throw(e))}catch(a){l(a)}},n=e=>e.done?s(e.value):Promise.resolve(e.value).then(o,p);n((t=t.apply(i,r)).next())});import{M as C,a as A}from"./MapExt-BrdOk0Xb.js";import{cU as y,r as d,G as S,q as f}from"./entry/index-Br7ZFFRK-1751329685562.js";import{FullBodySFTable as M}from"./FullBodySFTable-DVE5ie23.js";import{FullBodySelf as B}from"./FullBodySelf-CA7EJlNM.js";import{PageBaseGroupEdit as T}from"./PageBaseGroupEdit-BCnS2zyc.js";import{b as x}from"./antd-rNwP4Z5g.js";import"./vue-BGZ6ssbR.js";import"./Help-D0bDMZWg.js";class _ extends T{constructor(){super("GPE_FullDataBody");F(this,"Desc0",` 
  #### 帮助
  - 不填充：对控件没有填充要求。
  - 启用填充控件: 当选项发生变化后，同表单的其它控件的数据需要变化，我们把这样的行为称为其他控件填充。
  - 比如：下拉框的人员变化后，其它的字段就跟着变化。
  - 如下图，当人员选择变化时，Email自动变化。
  #### 效果图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DDLFullCtrl/Img/DDLFullCtrl.png "屏幕截图.png") 
   `);F(this,"Desc1",` 
  #### 帮助
  - 定义: 当选项发生变化后，同表单的其它控件的数据需要变化，我们把这样的行为称为其他控件填充。
  - 应用场景
  - 在做一个选择操作员的时候，需要把操作员的电话，邮件填充到主表其他字段里面，需要把操作员的角色显示到下拉框里面。
  - 人员是一个下拉框，人员变动的时候，其他的控件也在跟着变动。
  - 填写数据源。
  #### 配置图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DDLFullCtrl/Img/DDLFullCtrlSetting.png "屏幕截图.png") 
  #### 运行图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DDLFullCtrl/Img/DDLFullCtrl.png "屏幕截图.png") 
  设置下拉框在值变化后，填充其他控件与从表 `);F(this,"Desc2",` 
  #### 帮助
  - 定义: 当选项发生变化后，同表单的其它控件的数据需要变化，我们把这样的行为称为其他控件填充。
  - 应用场景
  - 在做一个选择操作员的时候，需要把操作员的电话，邮件填充到主表其他字段里面，需要把操作员的角色显示到下拉框里面。
  - 人员是一个下拉框，人员变动的时候，其他的控件也在跟着变动。
  - 填写数据源。
  #### 配置图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DDLFullCtrl/Img/DDLFullCtrlSetting.png "屏幕截图.png") 
  #### 运行图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DDLFullCtrl/Img/DDLFullCtrl.png "屏幕截图.png") 
  设置下拉框在值变化后，填充其他控件与从表 `);this.PageTitle="填充主表"}Init(){return D(this,null,function*(){this.entity=new C,this.KeyOfEn=A.Tag5,this.Btns=[{pageNo:"SFTable",list:["字段对应","查询维护"]}],this.AddGroup("A","填充主表"),this.Blank("None","不填充",this.Desc0),this.AddEntity("Self","自定义设置",new B,this.Desc1),this.AddEntity("SFTable","绑定查询",new M,this.Desc1)})}BtnClick(t,s,l){return D(this,null,function*(){var o,p,n,e,a,u,g;if(l==="设置参数"||l=="字段对应"){yield(o=this.entity)==null?void 0:o.Retrieve();const m=(p=this.entity)==null?void 0:p.Tag6;if(!m){x.error("当前字段不存在，请先保存再执行关联");return}const c=new y(m);yield c.Retrieve();const h=(n=this.entity)==null?void 0:n.MyPK;yield c.AddSln(h,(e=this.entity)==null?void 0:e.FK_MapData);const E=d.UrlDtlBatch("TS.FrmUI.SFColumnSln","&RefPKVal="+h+"&FrmID="+((a=this.entity)==null?void 0:a.FK_MapData));return new S(f.OpenUrlByDrawer75,E)}if(l==="查询属性"||l==="查询维护"){yield new y((u=this.entity)==null?void 0:u.Tag6).Retrieve();const c=d.UrlEn("TS.FrmUI.SFSearch",(g=this.entity)==null?void 0:g.Tag6);return new S(f.OpenUrlByDrawer75,c)}if(t==s||t===l)throw new Error("Method not implemented.")})}AfterSave(t,s){}}export{_ as GPE_FullDataBody};
