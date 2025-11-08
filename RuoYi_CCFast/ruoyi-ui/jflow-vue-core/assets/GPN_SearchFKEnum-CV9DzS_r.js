var K=Object.defineProperty;var h=(s,r,t)=>r in s?K(s,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[r]=t;var l=(s,r,t)=>h(s,typeof r!="symbol"?r+"":r,t);var c=(s,r,t)=>new Promise((o,i)=>{var m=e=>{try{a(t.next(e))}catch(n){i(n)}},p=e=>{try{a(t.throw(e))}catch(n){i(n)}},a=e=>e.done?o(e.value):Promise.resolve(e.value).then(m,p);a((t=t.apply(s,r)).next())});import{SearchFKEnum as S}from"./SearchFKEnum-Ct4YhQKL.js";import{V as E,O as y,bc as P,G as C,k as F}from"./entry/index-HS4fR-_V-1762592299580.js";import"./GPE_ActiveDDL-DGpfNqc2.js";import"./PageBaseGroupEdit-BVt_K_J6.js";import"./Help-D0bDMZWg.js";import"./vue-DTi-L95t.js";import"./antd-DI4oMVqw.js";import"./MapExt-CwK-eRK4.js";import"./GPEActiveDDLSelfSetting2025-B6cL3e_A.js";import"./GPE_AutoFullDLL-CFS7tAJ5.js";import"./GPEAutoFullDLL-C4sv-lVS.js";import"./GPEAutoFullDDLSFTable-BFMxMEc4.js";class O extends E{constructor(){super("GPN_SearchFKEnum");l(this,"Docs2",`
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

`);this.ForEntityClassID="TS.CCBill.SearchFKEnum",this.PageTitle="新建查询条件"}Init(){this.AddGroup("A","新建查询条件");const t=this.RefPKVal,o=y.SQLOfGpnSearchFKEnum(t);this.SelectItemsByList("1","选择外键枚举字段",this.Docs2,!1,o)}GenerSorts(){return c(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,o,i,m,p){return c(this,null,function*(){const a=this.RequestVal("RefPKVal"),e=new S;e.FrmID=a,e.KeyOfEn=i,e.Name=m,e.MyPK=e.FrmID+"_"+e.KeyOfEn,(yield e.IsExits())==!0?alert("该查询条件已经存在."):yield e.Insert();const n=new P;n.MyPK=e.MyPK,yield n.Retrieve(),e.UIBindKey=n.UIBindKey,n.LGType==1&&(e.IsEnum=1),e.Update();const u="/@/WF/Comm/En.vue?EnName=TS.CCBill.SearchFKEnum&PKVal="+e.MyPK;return new C(F.CloseAndReload,u)})}}export{O as GPN_SearchFKEnum};
