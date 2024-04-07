var T=Object.defineProperty;var c=(e,i,t)=>i in e?T(e,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[i]=t;var m=(e,i,t)=>(c(e,typeof i!="symbol"?i+"":i,t),t);var F=(e,i,t)=>new Promise((a,p)=>{var l=r=>{try{s(t.next(r))}catch(n){p(n)}},o=r=>{try{s(t.throw(r))}catch(n){p(n)}},s=r=>r.done?a(r.value):Promise.resolve(r.value).then(l,o);s((t=t.apply(e,i)).next())});import{TBFullCtrl1 as g}from"./TBFullCtrl1-0H_d0m32.js";import{PageBaseGroupEdit as h}from"./PageBaseGroupEdit-CUb8Z-Oh.js";import{TBFullCtrl2 as L}from"./TBFullCtrl2-BRoV3rfx.js";import{b as K,a as d}from"./MapExt-ID8szAKf.js";import{GloComm as u}from"./GloComm-CJkZNLHr.js";import{GPNReturnObj as E,GPNReturnType as S}from"./PageBaseGroupNew-_TgO8CbL.js";import{MENoNameP1 as y}from"./MENoNameP1-cW1gIv_2.js";import"./UAC-DLBlKWjS.js";import"./entry/index-BvRMAq0p-1712492094059.js";import"./vue-D_JyjWda.js";import"./antd-DOCjsV4W.js";import"./Map-BkyVcPMS.js";import"./Attrs-W9NDTQLV.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DpTs4Ny-.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-N-n8JtmH.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-DYBneIdb.js";import"./RefMethod-D-Xns3Pa.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Dka5PQlu.js";import"./EnMapExt-BT0shwX0.js";import"./EntityMyPK-D0wMUuTS.js";import"./Entities-4-e8iIgz.js";import"./SFDBSrc-CKRtQrV8.js";import"./EntityNoName-C09S8NE-.js";import"./BSEntity-Bv1K2Onq.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";import"./MapAttr-6nat0CLV.js";import"./Events-D9tOL1Ad.js";import"./SFTable-CgYldYQk.js";import"./FrmTrack-JKCjHXSu.js";import"./DBAccess-D5vxlfsn.js";class nt extends h{constructor(){super("GPE_TBFullCtrl");m(this,"Desc0",`
  #### 帮助
  - 禁用：不启用.
  - 文本框的自动完成，就是在文本框输入的时候，输入特定的关键字就可以搜索到要填写的内容.
  - 比如：人员输入、药品输入.
  - 分为：简洁模式与表格模式两种.
  #### 效果图
   - 简洁模式 
   - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/TBFullCtrl/Simple.png "屏幕截图.png")

  #### 效果图
   -  表格模式
   - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/TBFullCtrl/Simple1.png "屏幕截图.png")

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
  ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/TBFullCtrl/SimplePeizhi.png "配置说明")

  #### 效果图
  ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/TBFullCtrl/Simple.png "配置说明")
  `);m(this,"Desc2",`
  #### 帮助
   - 填充SQL帮助
  1. 设置一个查询的SQL语句，该SQL必须包含 No, Name 列, 用与展示快速补全的部分。
  1. 该SQL必须包含 @Key 关键字，@Key 输入文本框的值.
  1. SQL返回的列与其他字段名称保持一致，就可以完成控件数据的自动填充。
  1. 比如:SELECT No,Name,Name as CaoZuoYuanMingCheng,Tel as DianHua,Email,FK_Dept FROM WF_Emp WHERE No LIKE '@Key%'
  1. 为防止URL编码规定like的第一个%写成[%],如果like '%@Key%' 写成'[%]@Key%'

  #### 配置图
  ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/TBFullCtrl/SimplePeizhi1.png "配置说明")
  #### 效果图
  ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/TBFullCtrl/Simple1.png "配置说明")
  `);this.PageTitle="文本框自动完成"}AfterSave(t,a){}BtnClick(t,a,p){var l;if(p=="字典维护"){const o=u.UrlSearch("TS.FrmUI.SFTable");return new E(S.OpenUrlByDrawer75,o)}if(p==="落值填充"||p==="填充"){const o=u.UrlEn("TS.MapExt.FullData",(l=this.entity)==null?void 0:l.MyPK);return new E(S.OpenUrlByDrawer75,o)}}Init(){return F(this,null,function*(){this.entity=new K,this.KeyOfEn=d.DoWay,yield this.entity.InitDataForMapAttr("TBFullCtrl",this.GetRequestVal("PKVal")),this.Btns=[{pageNo:"Simple",list:["填充"]},{pageNo:"Table",list:["填充"]},{pageNo:"SimpleSFTable",list:["填充","字典维护"]},{pageNo:"TableSFTable",list:["填充","字典维护"]}],yield this.entity.InitDataForMapAttr("TBFullCtrl",this.GetRequestVal("PKVal")),this.AddGroup("A","文本框自动完成"),this.Blank("None","禁用",this.Desc0),this.AddEntity("Simple","简洁模式",new g,this.Desc1),this.AddEntity("Table","表格模式",new L,this.Desc2),this.AddEntity("SimpleSFTable","简洁模式(字典表)",new y,this.Desc1),this.AddEntity("TableSFTable","表格模式(字典表)",new y,this.Desc2)})}}export{nt as GPE_TBFullCtrl};
