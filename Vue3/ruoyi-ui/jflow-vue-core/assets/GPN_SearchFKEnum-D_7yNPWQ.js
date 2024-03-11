var K=Object.defineProperty;var y=(e,o,r)=>o in e?K(e,o,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[o]=r;var c=(e,o,r)=>(y(e,typeof o!="symbol"?o+"":o,r),r);var a=(e,o,r)=>new Promise((p,n)=>{var s=t=>{try{m(r.next(t))}catch(i){n(i)}},l=t=>{try{m(r.throw(t))}catch(i){n(i)}},m=t=>t.done?p(t.value):Promise.resolve(t.value).then(s,l);m((r=r.apply(e,o)).next())});import{SearchFKEnum as E}from"./SearchFKEnum-BqcEpmS_.js";import{MapAttr as C}from"./MapAttr-BjRgq8GX.js";import{PageBaseGroupNew as I,GPNReturnObj as S,GPNReturnType as h}from"./PageBaseGroupNew-CKe3hy1Y.js";import"./UAC-CJnUDkUl.js";import"./entry/index-BPOj_xeY-1710129341684.js";import"./vue-B0MSvQD-.js";import"./antd-VpienqVS.js";import"./Map-CLwG4W0y.js";import"./Attrs-dcm49MEw.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-C5GXGwio.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-8n-EjYlj.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-pupUsr-v.js";import"./RefMethod-CMdZNb9i.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-CR_tcwpR.js";import"./EnMapExt-MUEw1q_z.js";import"./EntityMyPK-BnqUziEV.js";import"./Entities-DavnJT3l.js";import"./GPE_ActiveDDL-Ct1vFHDT.js";import"./PageBaseGroupEdit-B6J7GWKq.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-VNcEBa-D.js";import"./Help-B-ydULcp.js";import"./MapExt-DHy7bX1T.js";import"./SFTable-CcWQpMtW.js";import"./EntityNoName-EBlid65I.js";import"./SFDBSrc-iKD5cDmp.js";import"./BSEntity-BTZV6UXd.js";import"./GPEActiveDDLSFTable-gRgb98FS.js";import"./Events-BFY56zvK.js";import"./GPEActiveDDLSelfSetting-DDaW0C8D.js";import"./GloComm-DfQApfOM.js";import"./FrmTrack-Dr9CQKlX.js";import"./DBAccess--t_dwML8.js";import"./GPE_AutoFullDLL-CJKJO_eY.js";import"./GPEAutoFullDLL-BaIhtt94.js";import"./GPEAutoFullDDLSFTable-BbQbrPSe.js";class lt extends I{constructor(){super("GPN_SearchFKEnum");c(this,"Docs2",`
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
     `;this.SelectItemsByList("1","选择外键枚举字段",this.Docs2,!1,p)}GenerSorts(){return a(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(r,p,n,s,l){return a(this,null,function*(){const m=this.RequestVal("RefPKVal"),t=new E;t.FrmID=m,t.KeyOfEn=n,t.Name=s,t.MyPK=t.FrmID+"_"+t.KeyOfEn,(yield t.IsExits())==!0?alert("该查询条件已经存在."):yield t.Insert();const i=new C;i.MyPK=t.MyPK,yield i.Retrieve(),t.UIBindKey=i.UIBindKey,i.LGType==1&&(t.IsEnum=1),t.Update();const u="/@/WF/Comm/En.vue?EnName=TS.CCBill.SearchFKEnum&PKVal="+t.MyPK;return new S(h.CloseAndReload,u)})}}export{lt as GPN_SearchFKEnum};
