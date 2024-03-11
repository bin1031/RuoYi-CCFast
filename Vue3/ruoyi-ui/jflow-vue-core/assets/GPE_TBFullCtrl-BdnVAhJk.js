var y=Object.defineProperty;var T=(i,e,t)=>e in i?y(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var m=(i,e,t)=>(T(i,typeof e!="symbol"?e+"":e,t),t);var F=(i,e,t)=>new Promise((a,p)=>{var o=r=>{try{n(t.next(r))}catch(s){p(s)}},l=r=>{try{n(t.throw(r))}catch(s){p(s)}},n=r=>r.done?a(r.value):Promise.resolve(r.value).then(o,l);n((t=t.apply(i,e)).next())});import{TBFullCtrl1 as c}from"./TBFullCtrl1-DtxIFQFJ.js";import{PageBaseGroupEdit as h}from"./PageBaseGroupEdit-B6J7GWKq.js";import{TBFullCtrl2 as L}from"./TBFullCtrl2-bR8jDzWS.js";import{b as K,a as d}from"./MapExt-DHy7bX1T.js";import{GloComm as g}from"./GloComm-DfQApfOM.js";import{GPNReturnObj as u,GPNReturnType as E}from"./PageBaseGroupNew-CKe3hy1Y.js";import{MENoNameP1 as S}from"./MENoNameP1-CWICsFTu.js";import"./UAC-CJnUDkUl.js";import"./entry/index-BPOj_xeY-1710129341684.js";import"./vue-B0MSvQD-.js";import"./antd-VpienqVS.js";import"./Map-CLwG4W0y.js";import"./Attrs-dcm49MEw.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-C5GXGwio.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-8n-EjYlj.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-pupUsr-v.js";import"./RefMethod-CMdZNb9i.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-CR_tcwpR.js";import"./EnMapExt-MUEw1q_z.js";import"./EntityMyPK-BnqUziEV.js";import"./Entities-DavnJT3l.js";import"./SFDBSrc-iKD5cDmp.js";import"./EntityNoName-EBlid65I.js";import"./BSEntity-BTZV6UXd.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-VNcEBa-D.js";import"./Help-B-ydULcp.js";import"./MapAttr-BjRgq8GX.js";import"./Events-BFY56zvK.js";import"./SFTable-CcWQpMtW.js";import"./FrmTrack-Dr9CQKlX.js";import"./DBAccess--t_dwML8.js";class nt extends h{constructor(){super("GPE_TBFullCtrl");m(this,"Desc0",`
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
  `);this.PageTitle="文本框自动完成"}AfterSave(t,a){}BtnClick(t,a,p){var o;if(p=="字典维护"){const l=g.UrlSearch("TS.FrmUI.SFTable");return new u(E.OpenUrlByDrawer75,l)}if(p==="落值填充"||p==="填充"){const l=g.UrlEn("TS.MapExt.FullData",(o=this.entity)==null?void 0:o.MyPK);return new u(E.OpenUrlByDrawer75,l)}}Init(){return F(this,null,function*(){this.entity=new K,this.KeyOfEn=d.DoWay,yield this.entity.InitDataForMapAttr("TBFullCtrl",this.GetRequestVal("PKVal")),this.Btns=[{pageNo:"Simple",list:["填充"]},{pageNo:"Table",list:["填充"]},{pageNo:"SimpleSFTable",list:["填充","字典维护"]},{pageNo:"TableSFTable",list:["填充","字典维护"]}],yield this.entity.InitDataForMapAttr("TBFullCtrl",this.GetRequestVal("PKVal")),this.AddGroup("A","文本框自动完成"),this.Blank("None","禁用",this.Desc0),this.AddEntity("Simple","简洁模式",new c,this.Desc1),this.AddEntity("Table","表格模式",new L,this.Desc2),this.AddEntity("SimpleSFTable","简洁模式(字典表)",new S,this.Desc1),this.AddEntity("TableSFTable","表格模式(字典表)",new S,this.Desc2)})}}export{nt as GPE_TBFullCtrl};
