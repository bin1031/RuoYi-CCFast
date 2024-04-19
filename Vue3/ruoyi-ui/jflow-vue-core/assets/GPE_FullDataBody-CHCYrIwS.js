var f=Object.defineProperty;var E=(e,r,t)=>r in e?f(e,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[r]=t;var D=(e,r,t)=>(E(e,typeof r!="symbol"?r+"":r,t),t);var c=(e,r,t)=>new Promise((m,o)=>{var n=i=>{try{l(t.next(i))}catch(p){o(p)}},s=i=>{try{l(t.throw(i))}catch(p){o(p)}},l=i=>i.done?m(i.value):Promise.resolve(i.value).then(n,s);l((t=t.apply(e,r)).next())});import{f as L,e as w}from"./Map-BDrNqjlo.js";import{SFSearch as g}from"./SFSearch-nq0atqFj.js";import{FullBodySFTable as C}from"./FullBodySFTable-C3MMYEZ4.js";import{FullBodySelf as A}from"./FullBodySelf-CN1xyGmM.js";import{GloComm as h}from"./GloComm-BXU11LA9.js";import{PageBaseGroupEdit as B}from"./PageBaseGroupEdit-vkv4zwhQ.js";import{GPNReturnObj as d,GPNReturnType as y}from"./PageBaseGroupNew-DgcZ1OfC.js";import"./Attrs-UKZio8KW.js";import"./EnumLab-DyYKi7wT.js";import"./entry/index-DAbfIRJ9-1713492720770.js";import"./vue-D_JyjWda.js";import"./antd-CCCkxUT9.js";import"./Attr-BZra1JAd.js";import"./Config-DX-PNn_l.js";import"./UAC-va2iRNfK.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-DBXeaxMM.js";import"./EnMapExt-CaGanTpk.js";import"./EntityMyPK-DUW6R2Dr.js";import"./Entities-uf4CcVER.js";import"./EntityNoName-BofygSJI.js";import"./BSEntity-PnMnp-tP.js";import"./Events-D9tOL1Ad.js";import"./SFPara-DbAYE-gH.js";import"./SFColumn-R__duTmF.js";import"./SFColumnSln-D9JLRwxy.js";import"./DBAccess-DZpKPA8k.js";import"./FrmTrack-DAnEuqsK.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";class mt extends B{constructor(){super("GPE_FullDataBody");D(this,"Desc0",` 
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
  设置下拉框在值变化后，填充其他控件与从表 `);this.PageTitle="填充主表"}Init(){return c(this,null,function*(){this.entity=new L,this.KeyOfEn=w.Tag5,this.Btns=[{pageNo:"SFTable",list:["字段对应","查询维护"]}],this.AddGroup("A","填充主表"),this.Blank("None","不填充",this.Desc0),this.AddEntity("Self","自定义设置",new A,this.Desc1),this.AddEntity("SFTable","绑定查询",new C,this.Desc1)})}BtnClick(t,m,o){return c(this,null,function*(){var n,s,l,i,p,u;if(o==="设置参数"||o=="字段对应"){const F=new g((n=this.entity)==null?void 0:n.Tag6);yield F.Retrieve();const a=(s=this.entity)==null?void 0:s.MyPK;yield F.AddSln(a,(l=this.entity)==null?void 0:l.FK_MapData);const S=h.UrlDtlBatch("TS.FrmUI.SFColumnSln","&RefPKVal="+a+"&FrmID="+((i=this.entity)==null?void 0:i.FK_MapData));return new d(y.OpenUrlByDrawer75,S)}if(o==="查询属性"||o==="查询维护"){yield new g((p=this.entity)==null?void 0:p.Tag6).Retrieve();const a=h.UrlEn("TS.FrmUI.SFSearch",(u=this.entity)==null?void 0:u.Doc);return new d(y.OpenUrlByDrawer75,a)}if(t==m||t===o)throw new Error("Method not implemented.")})}AfterSave(t,m){}}export{mt as GPE_FullDataBody};
