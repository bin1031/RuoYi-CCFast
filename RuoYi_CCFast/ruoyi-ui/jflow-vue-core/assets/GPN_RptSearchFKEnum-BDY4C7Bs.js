var F=Object.defineProperty;var I=(o,t,r)=>t in o?F(o,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):o[t]=r;var h=(o,t,r)=>I(o,typeof t!="symbol"?t+"":t,r);var u=(o,t,r)=>new Promise((c,s)=>{var p=n=>{try{i(r.next(n))}catch(a){s(a)}},l=n=>{try{i(r.throw(n))}catch(a){s(a)}},i=n=>n.done?c(n.value):Promise.resolve(n.value).then(p,l);i((r=r.apply(o,t)).next())});import{RptSearchFKEnum as G}from"./RptSearchFKEnum-CYqNFiUt.js";import{SysEnumMain as K}from"./SysEnumMain-Caqze1hk.js";import{V as d,O as f,G as y,k as P}from"./entry/index-HS4fR-_V-1762592299580.js";import"./GPE_ActiveDDL-DGpfNqc2.js";import"./PageBaseGroupEdit-BVt_K_J6.js";import"./Help-D0bDMZWg.js";import"./vue-DTi-L95t.js";import"./antd-DI4oMVqw.js";import"./MapExt-CwK-eRK4.js";import"./GPEActiveDDLSelfSetting2025-B6cL3e_A.js";import"./GPE_AutoFullDLL-CFS7tAJ5.js";import"./GPEAutoFullDLL-C4sv-lVS.js";import"./GPEAutoFullDDLSFTable-BFMxMEc4.js";import"./SysEnum-CR_Jf--c.js";class V extends d{constructor(){super("GPN_RptSearchFKEnum");h(this,"Docs2",`
  #### 帮助
  - 按照外键或枚举字段做为查询条件，一个表单里有枚举或者外键字段(能放入到下拉框的字段) 都可以作为查询条件.
  - 比如:按性别、政治面貌、班级来查询.
  - 在上面选择您要查询的字段，点击确定按钮. 每次只能创建一个，如果需要创建多个.
  #### 实现级联查询
  - 请编辑属性: 参考如何设置级联查询.
  #### 实现对查询范围进行控制.
  - 请编辑属性: 参考如何设置查询范围的权限控制.

  #### 配置图
  ![输入图片说明](./resource/CCBill/SearchCond/SearchFKEnumSetting.png "屏幕截图.png")  
  #### 效果图
  - 按照配置的字段显示的查询条件.
  ![输入图片说明](./resource/CCBill/SearchCond/SearchFKEnum.png "屏幕截图.png")  

`);this.ForEntityClassID="TS.RptPage.RptSearchFKEnum",this.PageTitle="新建查询条件"}Init(){this.AddGroup("A","新建查询条件"),this.SelectItemsByGroupList("1","选择外键枚举字段",this.Docs2,!0,f.SQLEnumSFTableGroup,f.SQLEnumMainAndSFTable)}GenerSorts(){return u(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(r,c,s,p,l){return u(this,null,function*(){const i=this.RequestVal("RefPKVal");if(s){const n=s.split(","),a=p.split(",");let S=0;for(const m of n){if(m){const e=new G;e.FrmID=i,e.KeyOfEn=m,e.Name=a[S],e.UIBindKey=m;const E=new K;E.No=m,(yield E.IsExits())?e.IsEnum=1:e.IsEnum=0,e.MyPK=e.FrmID+"_"+e.KeyOfEn,(yield e.IsExits())==!0?alert("该查询条件已经存在."):yield e.Insert()}S++}}return new y(P.CloseAndReload)})}}export{V as GPN_RptSearchFKEnum};
