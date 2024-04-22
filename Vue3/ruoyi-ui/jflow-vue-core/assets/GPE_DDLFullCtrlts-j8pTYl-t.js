var u=Object.defineProperty;var c=(i,r,t)=>r in i?u(i,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[r]=t;var a=(i,r,t)=>(c(i,typeof r!="symbol"?r+"":r,t),t);var D=(i,r,t)=>new Promise((l,p)=>{var e=o=>{try{s(t.next(o))}catch(n){p(n)}},m=o=>{try{s(t.throw(o))}catch(n){p(n)}},s=o=>o.done?l(o.value):Promise.resolve(o.value).then(e,m);s((t=t.apply(i,r)).next())});import{f as g,e as F}from"./Map-DTegMGFL.js";import{GloComm as h}from"./GloComm-DQKIee4q.js";import{PageBaseGroupEdit as E}from"./PageBaseGroupEdit-CI9JuRQD.js";import{GPNReturnObj as L,GPNReturnType as y}from"./PageBaseGroupNew-C98cbsB7.js";import"./Attrs-DIeNkkQx.js";import"./EnumLab-ouq2Z18k.js";import"./entry/index-Cd3mirsX-1713775451301.js";import"./vue-D_JyjWda.js";import"./antd-C_yzycpo.js";import"./Attr-DaPlIJbU.js";import"./Config-DX-PNn_l.js";import"./UAC-Bf0Kp6Qe.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D18E1nqa.js";import"./EnMapExt-BqT6MgMp.js";import"./EntityMyPK-CpIVflHZ.js";import"./Entities-CpXplQzw.js";import"./EntityNoName-VgCDnIhS.js";import"./BSEntity-CuNDulLz.js";import"./Events-D9tOL1Ad.js";import"./FrmTrack-Dgf7qntE.js";import"./DBAccess-DA3mfcIE.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";class Q extends E{constructor(){super("GPE_DDLFullCtrlts");a(this,"Desc0",` 
  #### 帮助
  - 不填充：对控件没有填充要求。
  - 启用填充控件: 当选项发生变化后，同表单的其它控件的数据需要变化，我们把这样的行为称为其他控件填充。
  - 比如：下拉框的人员变化后，其它的字段就跟着变化。
  - 如下图，当人员选择变化时，Email自动变化。
  #### 效果图
  ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/DDLFullCtrl/Img/DDLFullCtrl.png "屏幕截图.png") 
   `);a(this,"Desc1",` 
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
  设置下拉框在值变化后，填充其他控件与从表 `);this.PageTitle="下拉框填充"}Init(){return D(this,null,function*(){this.entity=new g,this.KeyOfEn=F.DoWay,this.Btns=[{pageNo:"1",list:["填充"]}],this.entity=yield this.entity.InitDataForMapAttr("DDLFullCtrl",this.GetRequestVal("PKVal")),this.AddGroup("A","下拉框填充"),this.Blank("0","不填充",this.Desc0),this.Blank("1","启用填充",this.Desc0)})}BtnClick(t,l,p){return D(this,null,function*(){var e;if(p==="落值填充"||p==="填充"){const m=h.UrlEn("TS.MapExt.FullData",(e=this.entity)==null?void 0:e.MyPK);return new L(y.OpenUrlByDrawer75,m)}if(t==l||t===p)throw new Error("Method not implemented.")})}AfterSave(t,l){}}export{Q as GPE_DDLFullCtrlts};
