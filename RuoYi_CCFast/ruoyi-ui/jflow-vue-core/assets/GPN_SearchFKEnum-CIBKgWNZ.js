var K=Object.defineProperty;var h=(s,r,t)=>r in s?K(s,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[r]=t;var l=(s,r,t)=>h(s,typeof r!="symbol"?r+"":r,t);var p=(s,r,t)=>new Promise((a,i)=>{var m=e=>{try{o(t.next(e))}catch(n){i(n)}},c=e=>{try{o(t.throw(e))}catch(n){i(n)}},o=e=>e.done?a(e.value):Promise.resolve(e.value).then(m,c);o((t=t.apply(s,r)).next())});import{SearchFKEnum as S}from"./SearchFKEnum-ByMnvGCs.js";import{P as E,J as P,b1 as y,G as C,k as F}from"./entry/index-UGeOqSxJ-1753747838344.js";import"./GPE_ActiveDDL-ttvyY0b9.js";import"./PageBaseGroupEdit-B5v7Y2zM.js";import"./Help-D0bDMZWg.js";import"./vue-Csu46N3s.js";import"./antd-BDYKjsnJ.js";import"./MapExt-BduPeYKG.js";import"./GPEActiveDDLSFTable-CoMjcu-4.js";import"./GPEActiveDDLSelfSetting-D9796ksw.js";import"./GPE_AutoFullDLL-eWGqB3y0.js";import"./GPEAutoFullDLL-aKzYVnpj.js";import"./GPEAutoFullDDLSFTable-Br1Jewif.js";class v extends E{constructor(){super("GPN_SearchFKEnum");l(this,"Docs2",`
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

`);this.ForEntityClassID="TS.CCBill.SearchFKEnum",this.PageTitle="新建查询条件"}Init(){this.AddGroup("A","新建查询条件");const t=this.RefPKVal,a=P.SQLOfGpnSearchFKEnum(t);this.SelectItemsByList("1","选择外键枚举字段",this.Docs2,!1,a)}GenerSorts(){return p(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,a,i,m,c){return p(this,null,function*(){const o=this.RequestVal("RefPKVal"),e=new S;e.FrmID=o,e.KeyOfEn=i,e.Name=m,e.MyPK=e.FrmID+"_"+e.KeyOfEn,(yield e.IsExits())==!0?alert("该查询条件已经存在."):yield e.Insert();const n=new y;n.MyPK=e.MyPK,yield n.Retrieve(),e.UIBindKey=n.UIBindKey,n.LGType==1&&(e.IsEnum=1),e.Update();const u="/@/WF/Comm/En.vue?EnName=TS.CCBill.SearchFKEnum&PKVal="+e.MyPK;return new C(F.CloseAndReload,u)})}}export{v as GPN_SearchFKEnum};
