var E=Object.defineProperty;var f=(i,r,t)=>r in i?E(i,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[r]=t;var D=(i,r,t)=>(f(i,typeof r!="symbol"?r+"":r,t),t);var c=(i,r,t)=>new Promise((a,l)=>{var s=e=>{try{n(t.next(e))}catch(o){l(o)}},p=e=>{try{n(t.throw(e))}catch(o){l(o)}},n=e=>e.done?a(e.value):Promise.resolve(e.value).then(s,p);n((t=t.apply(i,r)).next())});import{a as L,M as w}from"./MapExt-1de51b77.js";import{SFSearch as g}from"./SFSearch-02cc407e.js";import{FullBodySFTable as C}from"./FullBodySFTable-363405e4.js";import{FullBodySelf as A}from"./FullBodySelf-1699ca64.js";import{GloComm as h}from"./GloComm-98065291.js";import{PageBaseGroupEdit as M}from"./PageBaseGroupEdit-287607fe.js";import{eZ as d,ad as y}from"./index-68beeb37.js";import"./MapAttr-b9cf931d.js";import"./Events-141c34ea.js";import"./SFTable-39daafd0.js";import"./SFDBSrc-b5a81cac.js";import"./BSEntity-04e1e554.js";import"./SFPara-c277d3d4.js";import"./SFColumn-b1e22243.js";import"./SFColumnSln-4b9f5e1c.js";import"./FrmTrack-e5ed3376.js";class b extends M{constructor(){super("GPE_FullDataBody");D(this,"Desc0",` 
  #### 帮助
  - 不填充：对控件没有填充要求。
  - 启用填充控件: 当选项发生变化后，同表单的其它控件的数据需要变化，我们把这样的行为称为其他控件填充。
  - 比如：下拉框的人员变化后，其它的字段就跟着变化。
  - 如下图，当人员选择变化时，Email自动变化。
  #### 效果图
  ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/DDLFullCtrl/Img/DDLFullCtrl.png "屏幕截图.png") 
   `);D(this,"Desc1",` 
  #### 帮助
  - 定义: 当选项发生变化后，同表单的其它控件的数据需要变化，我们把这样的行为称为其他控件填充。
  - 应用场景
  - 在做一个选择操作员的时候，需要把操作员的电话，邮件填充到主表其他字段里面，需要把操作员的角色显示到下拉框里面。
  - 人员是一个下拉框，人员变动的时候，其他的控件也在跟着变动。
  - 填写数据源。
  #### 配置图
  ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/DDLFullCtrl/Img/DDLFullCtrlSetting.png "屏幕截图.png") 
  #### 运行图
  ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/DDLFullCtrl/Img/DDLFullCtrl.png "屏幕截图.png") 
  设置下拉框在值变化后，填充其他控件与从表 `);D(this,"Desc2",` 
  #### 帮助
  - 定义: 当选项发生变化后，同表单的其它控件的数据需要变化，我们把这样的行为称为其他控件填充。
  - 应用场景
  - 在做一个选择操作员的时候，需要把操作员的电话，邮件填充到主表其他字段里面，需要把操作员的角色显示到下拉框里面。
  - 人员是一个下拉框，人员变动的时候，其他的控件也在跟着变动。
  - 填写数据源。
  #### 配置图
  ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/DDLFullCtrl/Img/DDLFullCtrlSetting.png "屏幕截图.png") 
  #### 运行图
  ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/DDLFullCtrl/Img/DDLFullCtrl.png "屏幕截图.png") 
  设置下拉框在值变化后，填充其他控件与从表 `);this.PageTitle="填充主表"}Init(){return c(this,null,function*(){this.entity=new L,this.KeyOfEn=w.Tag5,this.Btns=[{pageNo:"SFTable",list:["字段对应","查询维护"]}],this.AddGroup("A","填充主表"),this.Blank("None","不填充",this.Desc0),this.AddEntity("Self","自定义设置",new A,this.Desc1),this.AddEntity("SFTable","绑定查询",new C,this.Desc1)})}BtnClick(t,a,l){return c(this,null,function*(){var s,p,n,e,o,u;if(l==="设置参数"||l=="字段对应"){const F=new g((s=this.entity)==null?void 0:s.Tag6);yield F.Retrieve();const m=(p=this.entity)==null?void 0:p.MyPK;yield F.AddSln(m,(n=this.entity)==null?void 0:n.FK_MapData);const S=h.UrlDtlBatch("TS.FrmUI.SFColumnSln","&RefPKVal="+m+"&FrmID="+((e=this.entity)==null?void 0:e.FK_MapData));return new d(y.OpenUrlByDrawer75,S)}if(l==="查询属性"||l==="查询维护"){yield new g((o=this.entity)==null?void 0:o.Tag6).Retrieve();const m=h.UrlEn("TS.FrmUI.SFSearch",(u=this.entity)==null?void 0:u.Doc);return new d(y.OpenUrlByDrawer75,m)}if(t==a||t===l)throw new Error("Method not implemented.")})}AfterSave(t,a){}}export{b as GPE_FullDataBody};
