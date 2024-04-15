var K=Object.defineProperty;var y=(e,o,r)=>o in e?K(e,o,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[o]=r;var c=(e,o,r)=>(y(e,typeof o!="symbol"?o+"":o,r),r);var s=(e,o,r)=>new Promise((p,a)=>{var n=t=>{try{m(r.next(t))}catch(i){a(i)}},l=t=>{try{m(r.throw(t))}catch(i){a(i)}},m=t=>t.done?p(t.value):Promise.resolve(t.value).then(n,l);m((r=r.apply(e,o)).next())});import{SearchFKEnum as E}from"./SearchFKEnum-WFYvKjwP.js";import{a as C}from"./Map-DG7CJ33j.js";import{PageBaseGroupNew as I,GPNReturnObj as S,GPNReturnType as h}from"./PageBaseGroupNew-kOT6pvOX.js";import"./UAC-C7rnFDyS.js";import"./entry/index-BPbEso6l-1713150479245.js";import"./vue-D_JyjWda.js";import"./antd-7b27jOKk.js";import"./EntityMyPK-BTNpWrZP.js";import"./DataType-DrcXN9Uj.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-DOusMqy6.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Entities-CpY6kRvo.js";import"./GPE_ActiveDDL-C_czOhBE.js";import"./PageBaseGroupEdit-DWmnA9gq.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";import"./GPEActiveDDLSFTable-DwWp16Aj.js";import"./Attrs-CcIn2p-a.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-6XSs2Vfb.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D8AjsWgR.js";import"./EnMapExt-D0WXSP1-.js";import"./EntityNoName-C1d3eDmu.js";import"./BSEntity-tVmykP0k.js";import"./Events-D9tOL1Ad.js";import"./GPEActiveDDLSelfSetting-CnsqJyB0.js";import"./GloComm-DhKD3aCX.js";import"./FrmTrack-BqFeJRKd.js";import"./DBAccess-C2mD_1NC.js";import"./GPE_AutoFullDLL-Cl0mV4og.js";import"./GPEAutoFullDLL-YrShJcS_.js";import"./GPEAutoFullDDLSFTable-24bzAXBs.js";class pt extends I{constructor(){super("GPN_SearchFKEnum");c(this,"Docs2",`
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
     `;this.SelectItemsByList("1","选择外键枚举字段",this.Docs2,!1,p)}GenerSorts(){return s(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(r,p,a,n,l){return s(this,null,function*(){const m=this.RequestVal("RefPKVal"),t=new E;t.FrmID=m,t.KeyOfEn=a,t.Name=n,t.MyPK=t.FrmID+"_"+t.KeyOfEn,(yield t.IsExits())==!0?alert("该查询条件已经存在."):yield t.Insert();const i=new C;i.MyPK=t.MyPK,yield i.Retrieve(),t.UIBindKey=i.UIBindKey,i.LGType==1&&(t.IsEnum=1),t.Update();const u="/@/WF/Comm/En.vue?EnName=TS.CCBill.SearchFKEnum&PKVal="+t.MyPK;return new S(h.CloseAndReload,u)})}}export{pt as GPN_SearchFKEnum};
