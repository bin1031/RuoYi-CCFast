var K=Object.defineProperty;var h=(n,r,t)=>r in n?K(n,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[r]=t;var l=(n,r,t)=>h(n,typeof r!="symbol"?r+"":r,t);var p=(n,r,t)=>new Promise((o,i)=>{var m=e=>{try{a(t.next(e))}catch(s){i(s)}},c=e=>{try{a(t.throw(e))}catch(s){i(s)}},a=e=>e.done?o(e.value):Promise.resolve(e.value).then(m,c);a((t=t.apply(n,r)).next())});import{SearchFKEnum as S}from"./SearchFKEnum-kTnKDoVS.js";import{X as y,y as E,bj as f,G as P,k as C}from"./entry/index-D1KiW6Ye-1772173619516.js";import{b as F}from"./antd-CUTIsBG-.js";import"./GPE_ActiveDDL-qKS63HqT.js";import"./PageBaseGroupEdit-XA5NiGIs.js";import"./Help-D0bDMZWg.js";import"./vue-B_nnECRD.js";import"./MapExt-BqYiDMSK.js";import"./GPEActiveDDLSelfSetting2025-BOprWPrV.js";import"./GPE_AutoFullDLL-BFk2t7lw.js";import"./GPEAutoFullDLL-tG_HBYiE.js";import"./GPEAutoFullDDLSFTable-C00b6aW8.js";class _ extends y{constructor(){super("GPN_SearchFKEnum");l(this,"Docs2",`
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

`);this.ForEntityClassID="TS.CCBill.SearchFKEnum",this.PageTitle="新建查询条件"}Init(){this.AddGroup("A","新建查询条件");const t=this.RefPKVal,o=E.SQLOfGpnSearchFKEnum(t);this.SelectItemsByList("1","选择外键枚举字段",this.Docs2,!1,o)}GenerSorts(){return p(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,o,i,m,c){return p(this,null,function*(){const a=this.RequestVal("RefPKVal"),e=new S;e.FrmID=a,e.KeyOfEn=i,e.Name=m,e.MyPK=e.FrmID+"_"+e.KeyOfEn,(yield e.IsExits())==!0?F.warning("该查询条件已经存在："+e.KeyOfEn):yield e.Insert();const s=new f;s.MyPK=e.MyPK,yield s.Retrieve(),e.UIBindKey=s.UIBindKey,s.LGType==1&&(e.IsEnum=1),yield e.Update();const u="/@/WF/Comm/En.vue?EnName=TS.CCBill.SearchFKEnum&PKVal="+e.MyPK;return new P(C.CloseAndReload,u)})}}export{_ as GPN_SearchFKEnum};
