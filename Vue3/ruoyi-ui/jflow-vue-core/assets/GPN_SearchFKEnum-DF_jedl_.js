var K=Object.defineProperty;var y=(o,e,r)=>e in o?K(o,e,{enumerable:!0,configurable:!0,writable:!0,value:r}):o[e]=r;var c=(o,e,r)=>(y(o,typeof e!="symbol"?e+"":e,r),r);var s=(o,e,r)=>new Promise((p,a)=>{var n=t=>{try{m(r.next(t))}catch(i){a(i)}},l=t=>{try{m(r.throw(t))}catch(i){a(i)}},m=t=>t.done?p(t.value):Promise.resolve(t.value).then(n,l);m((r=r.apply(o,e)).next())});import{SearchFKEnum as E}from"./SearchFKEnum-B_UbkbcC.js";import{a as C}from"./Map-BDrNqjlo.js";import{PageBaseGroupNew as I,GPNReturnObj as S,GPNReturnType as h}from"./PageBaseGroupNew-DgcZ1OfC.js";import"./UAC-va2iRNfK.js";import"./entry/index-DAbfIRJ9-1713492720770.js";import"./vue-D_JyjWda.js";import"./antd-CCCkxUT9.js";import"./EntityMyPK-DUW6R2Dr.js";import"./Entities-uf4CcVER.js";import"./GPE_ActiveDDL-DWruM2sb.js";import"./PageBaseGroupEdit-vkv4zwhQ.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";import"./GPEActiveDDLSFTable-CHFqJA9K.js";import"./Attrs-UKZio8KW.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-BZra1JAd.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-DBXeaxMM.js";import"./EnMapExt-CaGanTpk.js";import"./EntityNoName-BofygSJI.js";import"./BSEntity-PnMnp-tP.js";import"./Events-D9tOL1Ad.js";import"./GPEActiveDDLSelfSetting-BN2IA5dB.js";import"./GloComm-BXU11LA9.js";import"./FrmTrack-DAnEuqsK.js";import"./DBAccess-DZpKPA8k.js";import"./GPE_AutoFullDLL-ic19adJW.js";import"./GPEAutoFullDLL-C3_lBzPB.js";import"./GPEAutoFullDDLSFTable-B7XIbfLo.js";class rt extends I{constructor(){super("GPN_SearchFKEnum");c(this,"Docs2",`
  #### 帮助
  - 按照外键或枚举字段做为查询条件，一个表单里有枚举或者外键字段(能放入到下拉框的字段) 都可以作为查询条件.
  - 比如:按性别、政治面貌、班级来查询.
  - 在上面选择您要查询的字段，点击确定按钮. 每次只能创建一个，如果需要创建多个.
  #### 实现级联查询
  - 请编辑属性: 参考如何设置级联查询.
  #### 实现对查询范围进行控制.
  - 请编辑属性: 参考如何设置查询范围的权限控制.

  #### 配置图
  ![输入图片说明](/src/resource/CCBill/SearchCond/SearchFKEnumSetting.png "屏幕截图.png")  
  #### 效果图
  - 按照配置的字段显示的查询条件.
  ![输入图片说明](/src/resource/CCBill/SearchCond/SearchFKEnum.png "屏幕截图.png")  

`);this.ForEntityClassID="TS.CCBill.SearchFKEnum",this.PageTitle="新建查询条件"}Init(){this.AddGroup("A","新建查询条件");const p=`SELECT KeyOfEn as No, Name FROM Sys_MapAttr
     WHERE FK_MapData='${this.RefPKVal}'
     AND UIVisible=1 
     AND  (UIContralType=1 OR UIContralType=2 OR UIContralType=3)
     `;this.SelectItemsByList("1","选择外键枚举字段",this.Docs2,!1,p)}GenerSorts(){return s(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(r,p,a,n,l){return s(this,null,function*(){const m=this.RequestVal("RefPKVal"),t=new E;t.FrmID=m,t.KeyOfEn=a,t.Name=n,t.MyPK=t.FrmID+"_"+t.KeyOfEn,(yield t.IsExits())==!0?alert("该查询条件已经存在."):yield t.Insert();const i=new C;i.MyPK=t.MyPK,yield i.Retrieve(),t.UIBindKey=i.UIBindKey,i.LGType==1&&(t.IsEnum=1),t.Update();const u="/@/WF/Comm/En.vue?EnName=TS.CCBill.SearchFKEnum&PKVal="+t.MyPK;return new S(h.CloseAndReload,u)})}}export{rt as GPN_SearchFKEnum};
