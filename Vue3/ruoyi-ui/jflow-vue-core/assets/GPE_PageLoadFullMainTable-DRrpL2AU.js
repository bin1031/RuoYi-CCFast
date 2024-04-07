var d=Object.defineProperty;var h=(o,i,t)=>i in o?d(o,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[i]=t;var e=(o,i,t)=>(h(o,typeof i!="symbol"?i+"":i,t),t);var l=(o,i,t)=>new Promise((s,p)=>{var n=r=>{try{a(t.next(r))}catch(m){p(m)}},E=r=>{try{a(t.throw(r))}catch(m){p(m)}},a=r=>r.done?s(r.value):Promise.resolve(r.value).then(n,E);a((t=t.apply(o,i)).next())});import{b as c,a as u}from"./MapExt-ID8szAKf.js";import{PageLoadFull as g}from"./PageLoadFull-Fwv04DgY.js";import{PageBaseGroupEdit as P}from"./PageBaseGroupEdit-CUb8Z-Oh.js";import"./UAC-DLBlKWjS.js";import"./entry/index-BvRMAq0p-1712492094059.js";import"./vue-D_JyjWda.js";import"./antd-DOCjsV4W.js";import"./Map-BkyVcPMS.js";import"./Attrs-W9NDTQLV.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DpTs4Ny-.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-N-n8JtmH.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-DYBneIdb.js";import"./RefMethod-D-Xns3Pa.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Dka5PQlu.js";import"./EnMapExt-BT0shwX0.js";import"./EntityMyPK-D0wMUuTS.js";import"./Entities-4-e8iIgz.js";import"./MapAttr-6nat0CLV.js";import"./Events-D9tOL1Ad.js";import"./SFTable-CgYldYQk.js";import"./EntityNoName-C09S8NE-.js";import"./SFDBSrc-CKRtQrV8.js";import"./BSEntity-Bv1K2Onq.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";class $ extends P{constructor(){super("GPE_PageLoadFullMainTable");e(this,"Desc0",`
  #### 帮助
   - 定义:当表单加载的时，给当前表单一些数据填充到控件上，我们称为装载填充.
   - 不设置(默认)：不对主表数据进行填充。
   - 一个表单的控件分为主表，从表、主表的下拉框框数据。
   #### 应用场景
   - 比如填写申请单的时候，需要把自己的地址、邮件、电话信息设置的表单上。
   - 格式: SELECT Email, Addr, Tel FROM MyTable WHERE EmpNo='@WebUer.No' 
   - 返回一行一列的数据，列名与字段名对应的上.
   #### 其他说明
   - 在2022年以前的版本，在一个表单属性上设置装载填充，填充主表数据，从表数据，下拉框数据。
   - 在vue3以后的版本，这些装载填充功能，分配到各个控件属性中了。
  `);e(this,"Desc1",`
  #### 帮助
   - 请点击【编辑】按钮执行编辑填充主表数据信息.
   - 填写格式，点击字段icon帮助.
  `);this.PageTitle="装载填充"}Init(){return l(this,null,function*(){this.entity=new c,this.KeyOfEn=u.DoWay,yield this.entity.InitDataForMapAttr("PageLoadFullMainTable",this.GetRequestVal("PKVal")),this.AddGroup("A","装载填充"),this.Blank("0","不设置",this.Desc0),this.AddEntity("1","按照SQL填充",new g,this.Desc1),this.Blank("2","按照查询填充",this.HelpUn)})}BtnClick(t,s,p){}AfterSave(t){}}export{$ as GPE_PageLoadFullMainTable};
