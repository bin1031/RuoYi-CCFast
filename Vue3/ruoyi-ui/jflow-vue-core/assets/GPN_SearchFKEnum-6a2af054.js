var C=Object.defineProperty;var u=(o,r,e)=>r in o?C(o,r,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[r]=e;var c=(o,r,e)=>(u(o,typeof r!="symbol"?r+"":r,e),e);var p=(o,r,e)=>new Promise((n,i)=>{var m=t=>{try{s(e.next(t))}catch(a){i(a)}},l=t=>{try{s(e.throw(t))}catch(a){i(a)}},s=t=>t.done?n(t.value):Promise.resolve(t.value).then(m,l);s((e=e.apply(o,r)).next())});import{SearchFKEnum as E}from"./SearchFKEnum-f6bf4d18.js";import{fc as S,eZ as h,ad as I}from"./index-68beeb37.js";import"./EntityOID-2501db27.js";import"./GPE_ActiveDDL-1138c9e5.js";import"./PageBaseGroupEdit-287607fe.js";import"./MapExt-1de51b77.js";import"./MapAttr-b9cf931d.js";import"./Events-141c34ea.js";import"./SFTable-39daafd0.js";import"./SFDBSrc-b5a81cac.js";import"./BSEntity-04e1e554.js";import"./GPEActiveDDLSFTable-d0be86f5.js";import"./GPEActiveDDLSelfSetting-0c15df00.js";import"./GloComm-98065291.js";import"./FrmTrack-e5ed3376.js";import"./GPE_AutoFullDLL-a0fb895d.js";import"./GPEAutoFullDLL-e6a8c184.js";import"./GPEAutoFullDDLSFTable-0fcf1dee.js";class V extends S{constructor(){super("GPN_SearchFKEnum");c(this,"Docs2",`
  #### 帮助
  - 按照外键或枚举字段做为查询条件，一个表单里有枚举或者外键字段(能放入到下拉框的字段) 都可以作为查询条件.
  - 比如:按性别、政治面貌、班级来查询.
  - 在上面选择您要查询的字段，点击确定按钮. 每次只能创建一个，如果需要创建多个.
  #### 实现级联查询
  - 请编辑属性: 参考如何设置级联查询.
  #### 实现对查询范围进行控制.
  - 请编辑属性: 参考如何设置查询范围的权限控制.

  #### 配置图
  ![输入图片说明](/src/CCFast/CCBill/SearchCond/Img/SearchFKEnumSetting.png "屏幕截图.png")  
  #### 效果图
  - 按照配置的字段显示的查询条件.
  ![输入图片说明](/src/CCFast/CCBill/SearchCond/Img/SearchFKEnum.png "屏幕截图.png")  

`);this.ForEntityClassID="TS.CCBill.SearchFKEnum",this.PageTitle="新建查询条件"}Init(){this.AddGroup("A","新建查询条件");const n=`SELECT KeyOfEn as No, Name FROM Sys_MapAttr
     WHERE FK_MapData='${this.RefPKVal}'
     AND UIVisible=1 
     AND  (UIContralType=1 OR UIContralType=2 OR UIContralType=3)
     `;this.SelectItemsByList("1","选择外键枚举字段",this.Docs2,!1,n)}GenerSorts(){return p(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,n,i,m,l){return p(this,null,function*(){const s=this.RequestVal("RefPKVal"),t=new E;t.FrmID=s,t.KeyOfEn=i,t.Name=m,t.MyPK=t.FrmID+"_"+t.KeyOfEn,(yield t.IsExits())==!0?alert("该查询条件已经存在."):yield t.Insert();const a="/@/WF/Comm/En.vue?EnName=TS.CCBill.SearchFKEnum&PKVal="+t.MyPK;return new h(I.CloseAndReload,a)})}}export{V as GPN_SearchFKEnum};
