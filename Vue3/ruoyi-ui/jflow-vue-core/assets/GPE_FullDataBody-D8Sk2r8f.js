var f=Object.defineProperty;var E=(o,r,t)=>r in o?f(o,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[r]=t;var D=(o,r,t)=>(E(o,typeof r!="symbol"?r+"":r,t),t);var c=(o,r,t)=>new Promise((l,e)=>{var n=i=>{try{p(t.next(i))}catch(m){e(m)}},s=i=>{try{p(t.throw(i))}catch(m){e(m)}},p=i=>i.done?l(i.value):Promise.resolve(i.value).then(n,s);p((t=t.apply(o,r)).next())});import{f as L,e as w}from"./Map-DG7CJ33j.js";import{SFSearch as g}from"./SFSearch-kwzhtC2I.js";import{FullBodySFTable as C}from"./FullBodySFTable-D-kL2rj8.js";import{FullBodySelf as A}from"./FullBodySelf-BxsOsldB.js";import{GloComm as h}from"./GloComm-DhKD3aCX.js";import{PageBaseGroupEdit as B}from"./PageBaseGroupEdit-DWmnA9gq.js";import{GPNReturnObj as d,GPNReturnType as y}from"./PageBaseGroupNew-kOT6pvOX.js";import"./Attrs-CcIn2p-a.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DrcXN9Uj.js";import"./entry/index-BPbEso6l-1713150479245.js";import"./vue-D_JyjWda.js";import"./antd-7b27jOKk.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-DOusMqy6.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-6XSs2Vfb.js";import"./Config-DX-PNn_l.js";import"./UAC-C7rnFDyS.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D8AjsWgR.js";import"./EnMapExt-D0WXSP1-.js";import"./EntityMyPK-BTNpWrZP.js";import"./Entities-CpY6kRvo.js";import"./EntityNoName-C1d3eDmu.js";import"./BSEntity-tVmykP0k.js";import"./Events-D9tOL1Ad.js";import"./SFPara-19Eoel2e.js";import"./SFColumn-C0cI3iOY.js";import"./SFColumnSln-DeHnp39z.js";import"./DBAccess-C2mD_1NC.js";import"./FrmTrack-BqFeJRKd.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";class Ft extends B{constructor(){super("GPE_FullDataBody");D(this,"Desc0",` 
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
  设置下拉框在值变化后，填充其他控件与从表 `);this.PageTitle="填充主表"}Init(){return c(this,null,function*(){this.entity=new L,this.KeyOfEn=w.Tag5,this.Btns=[{pageNo:"SFTable",list:["字段对应","查询维护"]}],this.AddGroup("A","填充主表"),this.Blank("None","不填充",this.Desc0),this.AddEntity("Self","自定义设置",new A,this.Desc1),this.AddEntity("SFTable","绑定查询",new C,this.Desc1)})}BtnClick(t,l,e){return c(this,null,function*(){var n,s,p,i,m,u;if(e==="设置参数"||e=="字段对应"){const F=new g((n=this.entity)==null?void 0:n.Tag6);yield F.Retrieve();const a=(s=this.entity)==null?void 0:s.MyPK;yield F.AddSln(a,(p=this.entity)==null?void 0:p.FK_MapData);const S=h.UrlDtlBatch("TS.FrmUI.SFColumnSln","&RefPKVal="+a+"&FrmID="+((i=this.entity)==null?void 0:i.FK_MapData));return new d(y.OpenUrlByDrawer75,S)}if(e==="查询属性"||e==="查询维护"){yield new g((m=this.entity)==null?void 0:m.Tag6).Retrieve();const a=h.UrlEn("TS.FrmUI.SFSearch",(u=this.entity)==null?void 0:u.Doc);return new d(y.OpenUrlByDrawer75,a)}if(t==l||t===e)throw new Error("Method not implemented.")})}AfterSave(t,l){}}export{Ft as GPE_FullDataBody};
