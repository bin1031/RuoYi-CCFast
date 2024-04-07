var K=Object.defineProperty;var y=(e,o,r)=>o in e?K(e,o,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[o]=r;var c=(e,o,r)=>(y(e,typeof o!="symbol"?o+"":o,r),r);var a=(e,o,r)=>new Promise((p,n)=>{var s=t=>{try{m(r.next(t))}catch(i){n(i)}},l=t=>{try{m(r.throw(t))}catch(i){n(i)}},m=t=>t.done?p(t.value):Promise.resolve(t.value).then(s,l);m((r=r.apply(e,o)).next())});import{SearchFKEnum as E}from"./SearchFKEnum-UWIjy_V9.js";import{MapAttr as C}from"./MapAttr-6nat0CLV.js";import{PageBaseGroupNew as I,GPNReturnObj as S,GPNReturnType as h}from"./PageBaseGroupNew-_TgO8CbL.js";import"./UAC-DLBlKWjS.js";import"./entry/index-BvRMAq0p-1712492094059.js";import"./vue-D_JyjWda.js";import"./antd-DOCjsV4W.js";import"./Map-BkyVcPMS.js";import"./Attrs-W9NDTQLV.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DpTs4Ny-.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-N-n8JtmH.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-DYBneIdb.js";import"./RefMethod-D-Xns3Pa.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Dka5PQlu.js";import"./EnMapExt-BT0shwX0.js";import"./EntityMyPK-D0wMUuTS.js";import"./Entities-4-e8iIgz.js";import"./GPE_ActiveDDL-CZpIcWhg.js";import"./PageBaseGroupEdit-CUb8Z-Oh.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";import"./MapExt-ID8szAKf.js";import"./SFTable-CgYldYQk.js";import"./EntityNoName-C09S8NE-.js";import"./SFDBSrc-CKRtQrV8.js";import"./BSEntity-Bv1K2Onq.js";import"./GPEActiveDDLSFTable-BOwkiV7Y.js";import"./Events-D9tOL1Ad.js";import"./GPEActiveDDLSelfSetting-DSylo2u9.js";import"./GloComm-CJkZNLHr.js";import"./FrmTrack-JKCjHXSu.js";import"./DBAccess-D5vxlfsn.js";import"./GPE_AutoFullDLL-7CaaVAeg.js";import"./GPEAutoFullDLL-D48yFT-z.js";import"./GPEAutoFullDDLSFTable-CdtpLuTU.js";class ct extends I{constructor(){super("GPN_SearchFKEnum");c(this,"Docs2",`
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
     `;this.SelectItemsByList("1","选择外键枚举字段",this.Docs2,!1,p)}GenerSorts(){return a(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(r,p,n,s,l){return a(this,null,function*(){const m=this.RequestVal("RefPKVal"),t=new E;t.FrmID=m,t.KeyOfEn=n,t.Name=s,t.MyPK=t.FrmID+"_"+t.KeyOfEn,(yield t.IsExits())==!0?alert("该查询条件已经存在."):yield t.Insert();const i=new C;i.MyPK=t.MyPK,yield i.Retrieve(),t.UIBindKey=i.UIBindKey,i.LGType==1&&(t.IsEnum=1),t.Update();const u="/@/WF/Comm/En.vue?EnName=TS.CCBill.SearchFKEnum&PKVal="+t.MyPK;return new S(h.CloseAndReload,u)})}}export{ct as GPN_SearchFKEnum};
