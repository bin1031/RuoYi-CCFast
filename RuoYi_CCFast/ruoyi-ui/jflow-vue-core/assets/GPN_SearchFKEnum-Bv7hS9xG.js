var K=Object.defineProperty;var h=(s,r,t)=>r in s?K(s,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[r]=t;var l=(s,r,t)=>h(s,typeof r!="symbol"?r+"":r,t);var p=(s,r,t)=>new Promise((a,i)=>{var m=e=>{try{o(t.next(e))}catch(n){i(n)}},c=e=>{try{o(t.throw(e))}catch(n){i(n)}},o=e=>e.done?a(e.value):Promise.resolve(e.value).then(m,c);o((t=t.apply(s,r)).next())});import{SearchFKEnum as S}from"./SearchFKEnum-CWzkbRfG.js";import{Q as E,N as y,b7 as P,G as C,q as F}from"./entry/index-Br7ZFFRK-1751329685562.js";import"./GPE_ActiveDDL-CX0kfQ_k.js";import"./PageBaseGroupEdit-BCnS2zyc.js";import"./Help-D0bDMZWg.js";import"./vue-BGZ6ssbR.js";import"./antd-rNwP4Z5g.js";import"./MapExt-BrdOk0Xb.js";import"./GPEActiveDDLSFTable-Bxxh2rz6.js";import"./GPEActiveDDLSelfSetting-B4FVNAKv.js";import"./GPE_AutoFullDLL-Bn-F3b2E.js";import"./GPEAutoFullDLL-Df9sIevw.js";import"./GPEAutoFullDDLSFTable-5_c8Wqzh.js";class v extends E{constructor(){super("GPN_SearchFKEnum");l(this,"Docs2",`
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

`);this.ForEntityClassID="TS.CCBill.SearchFKEnum",this.PageTitle="新建查询条件"}Init(){this.AddGroup("A","新建查询条件");const t=this.RefPKVal,a=y.SQLOfGpnSearchFKEnum(t);this.SelectItemsByList("1","选择外键枚举字段",this.Docs2,!1,a)}GenerSorts(){return p(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,a,i,m,c){return p(this,null,function*(){const o=this.RequestVal("RefPKVal"),e=new S;e.FrmID=o,e.KeyOfEn=i,e.Name=m,e.MyPK=e.FrmID+"_"+e.KeyOfEn,(yield e.IsExits())==!0?alert("该查询条件已经存在."):yield e.Insert();const n=new P;n.MyPK=e.MyPK,yield n.Retrieve(),e.UIBindKey=n.UIBindKey,n.LGType==1&&(e.IsEnum=1),e.Update();const u="/@/WF/Comm/En.vue?EnName=TS.CCBill.SearchFKEnum&PKVal="+e.MyPK;return new C(F.CloseAndReload,u)})}}export{v as GPN_SearchFKEnum};
