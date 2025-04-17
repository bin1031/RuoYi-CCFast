var K=Object.defineProperty;var y=(o,e,r)=>e in o?K(o,e,{enumerable:!0,configurable:!0,writable:!0,value:r}):o[e]=r;var c=(o,e,r)=>y(o,typeof e!="symbol"?e+"":e,r);var p=(o,e,r)=>new Promise((m,n)=>{var s=t=>{try{a(r.next(t))}catch(i){n(i)}},l=t=>{try{a(r.throw(t))}catch(i){n(i)}},a=t=>t.done?m(t.value):Promise.resolve(t.value).then(s,l);a((r=r.apply(o,e)).next())});import{SearchFKEnum as E}from"./SearchFKEnum-Bde0Pa0b.js";import{MapAttr as C}from"./MapAttr-CqupD4Td.js";import{P as I,G as S,l as h}from"./entry/index-UPvV1eud-1744855712139.js";import"./GPE_ActiveDDL-CiKX0Nwk.js";import"./PageBaseGroupEdit-CMX21smB.js";import"./Help-D0bDMZWg.js";import"./vue-DEq9IAYv.js";import"./antd-CuKVyN6-.js";import"./MapExt-C0iHfkDs.js";import"./SFTable-BAPQE70w.js";import"./SFDBSrc-BXTNwHWr.js";import"./GPEActiveDDLSFTable-DjW17-cg.js";import"./Events-D9tOL1Ad.js";import"./GPEActiveDDLSelfSetting-Cjs4UQAA.js";import"./GloComm-C0mZ-cog.js";import"./FrmTrack-D07gdNul.js";import"./DBAccess-C4BVhNyY.js";import"./SFPara-De14j-ew.js";import"./SFColumn-BQ49BbaL.js";import"./DataBankBase-CesfW9TG.js";import"./GloDBSrcHelper-CD3_17zK.js";import"./GPE_AutoFullDLL-ptQEG_f6.js";import"./GPEAutoFullDLL-DoDvmYOM.js";import"./GPEAutoFullDDLSFTable-DjapHg8Y.js";class H extends I{constructor(){super("GPN_SearchFKEnum");c(this,"Docs2",`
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

`);this.ForEntityClassID="TS.CCBill.SearchFKEnum",this.PageTitle="新建查询条件"}Init(){this.AddGroup("A","新建查询条件");const m=`SELECT KeyOfEn as No, Name FROM Sys_MapAttr
     WHERE FK_MapData='${this.RefPKVal}'
     AND UIVisible=1 
     AND  (UIContralType=1 OR UIContralType=2 OR UIContralType=3)
     `;this.SelectItemsByList("1","选择外键枚举字段",this.Docs2,!1,m)}GenerSorts(){return p(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(r,m,n,s,l){return p(this,null,function*(){const a=this.RequestVal("RefPKVal"),t=new E;t.FrmID=a,t.KeyOfEn=n,t.Name=s,t.MyPK=t.FrmID+"_"+t.KeyOfEn,(yield t.IsExits())==!0?alert("该查询条件已经存在."):yield t.Insert();const i=new C;i.MyPK=t.MyPK,yield i.Retrieve(),t.UIBindKey=i.UIBindKey,i.LGType==1&&(t.IsEnum=1),t.Update();const u="/@/WF/Comm/En.vue?EnName=TS.CCBill.SearchFKEnum&PKVal="+t.MyPK;return new S(h.CloseAndReload,u)})}}export{H as GPN_SearchFKEnum};
