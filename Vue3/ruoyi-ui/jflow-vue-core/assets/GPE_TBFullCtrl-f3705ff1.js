var c=Object.defineProperty;var y=(i,t,e)=>t in i?c(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var m=(i,t,e)=>(y(i,typeof t!="symbol"?t+"":t,e),e);var g=(i,t,e)=>new Promise((o,r)=>{var p=l=>{try{s(e.next(l))}catch(n){r(n)}},a=l=>{try{s(e.throw(l))}catch(n){r(n)}},s=l=>l.done?o(l.value):Promise.resolve(l.value).then(p,a);s((e=e.apply(i,t)).next())});import{TBFullCtrl1 as T}from"./TBFullCtrl1-90db12f2.js";import{PageBaseGroupEdit as h}from"./PageBaseGroupEdit-287607fe.js";import{TBFullCtrl2 as L}from"./TBFullCtrl2-d452f908.js";import{a as d,M as K}from"./MapExt-1de51b77.js";import{GloComm as F}from"./GloComm-98065291.js";import{eZ as E,ad as u}from"./index-68beeb37.js";import{MENoNameP1 as S}from"./MENoNameP1-deb29da0.js";import"./SFDBSrc-b5a81cac.js";import"./BSEntity-04e1e554.js";import"./MapAttr-b9cf931d.js";import"./Events-141c34ea.js";import"./SFTable-39daafd0.js";import"./FrmTrack-e5ed3376.js";class U extends h{constructor(){super("GPE_TBFullCtrl");m(this,"Desc0",`
  #### 帮助
  - 禁用：不启用.
  - 文本框的自动完成，就是在文本框输入的时候，输入特定的关键字就可以搜索到要填写的内容.
  - 比如：人员输入、药品输入.
  - 分为：简洁模式与表格模式两种.
  #### 效果图
   - 简洁模式 
   - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/TBFullCtrl/Img/Simple.png "屏幕截图.png")

  #### 效果图
   -  表格模式
   - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/TBFullCtrl/Img/Simple1.png "屏幕截图.png")

  `);m(this,"Desc1",`
  #### 帮助
   - 填充SQL帮助
   1. 设置一个查询的SQL语句，该SQL必须包含 No, Name 列, 用与展示快速补全的部分。
   1. 该SQL必须包含 @Key 关键字，@Key 输入文本框的值.
   1. SQL返回的列与其他字段名称保持一致，就可以完成控件数据的自动填充。
   1. 比如: SELECT No,Name FROM WF_Emp WHERE No LIKE '@Key%'
   1. 为防止URL编码规定like的第一个%写成[%],如果like '%@Key%' 写成'[%]@Key%'
   - 填充Url帮助
   1. 设置URL，返回的必须是json格式。
   1. 比如: /App/Handler.ashx?DoType=Emps&Key=@Key
   1. @Key 是输入的关键字

  #### 配置图
  ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/TBFullCtrl/Img/SimplePeizhi.png "屏幕截图.png")

  #### 效果图
  ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/TBFullCtrl/Img/Simple.png "屏幕截图.png")
  `);m(this,"Desc2",`
  #### 帮助
   - 填充SQL帮助
  1. 设置一个查询的SQL语句，该SQL必须包含 No, Name 列, 用与展示快速补全的部分。
  1. 该SQL必须包含 @Key 关键字，@Key 输入文本框的值.
  1. SQL返回的列与其他字段名称保持一致，就可以完成控件数据的自动填充。
  1. 比如:SELECT No,Name,Name as CaoZuoYuanMingCheng,Tel as DianHua,Email,FK_Dept FROM WF_Emp WHERE No LIKE '@Key%'
  1. 为防止URL编码规定like的第一个%写成[%],如果like '%@Key%' 写成'[%]@Key%'

  #### 配置图
  ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/TBFullCtrl/Img/SimplePeizhi1.png "屏幕截图.png")
  #### 效果图
  ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/TBFullCtrl/Img/Simple1.png "屏幕截图.png")
  `);this.PageTitle="文本框自动完成"}AfterSave(e,o){}BtnClick(e,o,r){var p;if(r=="字典维护"){const a=F.UrlSearch("TS.FrmUI.SFTable");return new E(u.OpenUrlByDrawer75,a)}if(r==="落值填充"||r==="填充"){const a=F.UrlEn("TS.MapExt.FullData",(p=this.entity)==null?void 0:p.MyPK);return new E(u.OpenUrlByDrawer75,a)}}Init(){return g(this,null,function*(){this.entity=new d,this.KeyOfEn=K.DoWay,this.Btns=[{pageNo:"Simple",list:["填充"]},{pageNo:"Table",list:["填充"]},{pageNo:"SimpleSFTable",list:["填充","字典维护"]},{pageNo:"TableSFTable",list:["填充","字典维护"]}],yield this.entity.InitDataForMapAttr("TBFullCtrl",this.GetRequestVal("PKVal")),this.AddGroup("A","文本框自动完成"),this.Blank("None","禁用",this.Desc0),this.AddEntity("Simple","简洁模式",new T,this.Desc1),this.AddEntity("Table","表格模式",new L,this.Desc2),this.AddEntity("SimpleSFTable","简洁模式(字典表)",new S,this.Desc1),this.AddEntity("TableSFTable","表格模式(字典表)",new S,this.Desc2)})}}export{U as GPE_TBFullCtrl};
