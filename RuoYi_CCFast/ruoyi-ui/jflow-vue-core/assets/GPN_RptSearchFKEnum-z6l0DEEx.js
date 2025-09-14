var F=Object.defineProperty;var I=(o,t,r)=>t in o?F(o,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):o[t]=r;var h=(o,t,r)=>I(o,typeof t!="symbol"?t+"":t,r);var u=(o,t,r)=>new Promise((c,s)=>{var p=n=>{try{i(r.next(n))}catch(a){s(a)}},l=n=>{try{i(r.throw(n))}catch(a){s(a)}},i=n=>n.done?c(n.value):Promise.resolve(n.value).then(p,l);i((r=r.apply(o,t)).next())});import{RptSearchFKEnum as K}from"./RptSearchFKEnum-D-m8SJl0.js";import{SysEnumMain as G}from"./SysEnumMain-CQjv21rN.js";import{P,K as f,G as d,k as y}from"./entry/index-D6-ypoeZ-1757859415989.js";import"./GPE_ActiveDDL-_qLSju-v.js";import"./PageBaseGroupEdit-Cvrb-_w3.js";import"./Help-D0bDMZWg.js";import"./vue-Csu46N3s.js";import"./antd-Bb2oDYpU.js";import"./MapExt-DWBaimOb.js";import"./GPEActiveDDLSFTable-DQeik4BW.js";import"./GPEActiveDDLSelfSetting-BlUlpbXr.js";import"./GPE_AutoFullDLL-WGMMEjT0.js";import"./GPEAutoFullDLL-ga09GpAY.js";import"./GPEAutoFullDDLSFTable-B16bjhj8.js";import"./SysEnum-Cwww5Hb1.js";class Q extends P{constructor(){super("GPN_RptSearchFKEnum");h(this,"Docs2",`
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

`);this.ForEntityClassID="TS.RptPage.RptSearchFKEnum",this.PageTitle="新建查询条件"}Init(){this.AddGroup("A","新建查询条件"),this.SelectItemsByGroupList("1","选择外键枚举字段",this.Docs2,!0,f.SQLEnumSFTableGroup,f.SQLEnumMainAndSFTable)}GenerSorts(){return u(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(r,c,s,p,l){return u(this,null,function*(){const i=this.RequestVal("RefPKVal");if(s){const n=s.split(","),a=p.split(",");let S=0;for(const m of n){if(m){const e=new K;e.FrmID=i,e.KeyOfEn=m,e.Name=a[S],e.UIBindKey=m;const E=new G;E.No=m,(yield E.IsExits())?e.IsEnum=1:e.IsEnum=0,e.MyPK=e.FrmID+"_"+e.KeyOfEn,(yield e.IsExits())==!0?alert("该查询条件已经存在."):yield e.Insert()}S++}}return new d(y.CloseAndReload)})}}export{Q as GPN_RptSearchFKEnum};
