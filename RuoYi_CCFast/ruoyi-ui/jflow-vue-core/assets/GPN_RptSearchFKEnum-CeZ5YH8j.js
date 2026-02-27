var y=Object.defineProperty;var F=(o,t,r)=>t in o?y(o,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):o[t]=r;var f=(o,t,r)=>F(o,typeof t!="symbol"?t+"":t,r);var u=(o,t,r)=>new Promise((c,s)=>{var p=n=>{try{i(r.next(n))}catch(a){s(a)}},l=n=>{try{i(r.throw(n))}catch(a){s(a)}},i=n=>n.done?c(n.value):Promise.resolve(n.value).then(p,l);i((r=r.apply(o,t)).next())});import{RptSearchFKEnum as I}from"./RptSearchFKEnum-DCf9Eeqt.js";import{SysEnumMain as K}from"./SysEnumMain-DmWjZSJe.js";import{X as G,y as h,G as d,k as g}from"./entry/index-D1KiW6Ye-1772173619516.js";import{b as P}from"./antd-CUTIsBG-.js";import"./GPE_ActiveDDL-qKS63HqT.js";import"./PageBaseGroupEdit-XA5NiGIs.js";import"./Help-D0bDMZWg.js";import"./vue-B_nnECRD.js";import"./MapExt-BqYiDMSK.js";import"./GPEActiveDDLSelfSetting2025-BOprWPrV.js";import"./GPE_AutoFullDLL-BFk2t7lw.js";import"./GPEAutoFullDLL-tG_HBYiE.js";import"./GPEAutoFullDDLSFTable-C00b6aW8.js";import"./SysEnum-COPXk5Gf.js";class Q extends G{constructor(){super("GPN_RptSearchFKEnum");f(this,"Docs2",`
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

`);this.ForEntityClassID="TS.RptPage.RptSearchFKEnum",this.PageTitle="新建查询条件"}Init(){this.AddGroup("A","新建查询条件"),this.SelectItemsByGroupList("1","选择外键枚举字段",this.Docs2,!0,h.SQLEnumSFTableGroup,h.SQLEnumMainAndSFTable)}GenerSorts(){return u(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(r,c,s,p,l){return u(this,null,function*(){const i=this.RequestVal("RefPKVal");if(s){const n=s.split(","),a=p.split(",");let S=0;for(const m of n){if(m){const e=new I;e.FrmID=i,e.KeyOfEn=m,e.Name=a[S],e.UIBindKey=m;const E=new K;E.No=m,(yield E.IsExits())?e.IsEnum=1:e.IsEnum=0,e.MyPK=e.FrmID+"_"+e.KeyOfEn,(yield e.IsExits())==!0?P.warning("该查询条件已经存在："+e.KeyOfEn):yield e.Insert()}S++}}return new d(g.CloseAndReload)})}}export{Q as GPN_RptSearchFKEnum};
