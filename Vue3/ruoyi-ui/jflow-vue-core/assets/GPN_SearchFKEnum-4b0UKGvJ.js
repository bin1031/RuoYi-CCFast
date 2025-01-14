var K=Object.defineProperty;var y=(o,r,e)=>r in o?K(o,r,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[r]=e;var c=(o,r,e)=>y(o,typeof r!="symbol"?r+"":r,e);var p=(o,r,e)=>new Promise((n,s)=>{var m=t=>{try{a(e.next(t))}catch(i){s(i)}},l=t=>{try{a(e.throw(t))}catch(i){s(i)}},a=t=>t.done?n(t.value):Promise.resolve(t.value).then(m,l);a((e=e.apply(o,r)).next())});import{SearchFKEnum as E}from"./SearchFKEnum-IU4sE4Du.js";import{MapAttr as C}from"./MapAttr-Cbl9N57w.js";import{ba as I,G as S,l as h}from"./entry/index-D8zHszEx-1736818097689.js";import"./GPE_ActiveDDL-BHQZzaAt.js";import"./PageBaseGroupEdit-gwAlBhAh.js";import"./Help-D0bDMZWg.js";import"./vue-Gs2A-FTJ.js";import"./antd-CYjn0DaE.js";import"./MapExt-UxoQTh77.js";import"./SFTable-uzpddQsF.js";import"./SFDBSrc-hpGMq8Zb.js";import"./GPEActiveDDLSFTable-Cq1uzvg4.js";import"./Events-D9tOL1Ad.js";import"./GPEActiveDDLSelfSetting-Bp8AmMb_.js";import"./GloComm-CPLC07hf.js";import"./FrmTrack-Djw0sx_t.js";import"./DBAccess-Ck8N_1Zu.js";import"./SFPara-DxVU7O06.js";import"./SFColumn-CMDMPqej.js";import"./GloDBSrcHelper-BTToeB0W.js";import"./GPE_AutoFullDLL-D9L2BJgi.js";import"./GPEAutoFullDLL-DOrJ-RJj.js";import"./GPEAutoFullDDLSFTable-BUIBfDUu.js";class j extends I{constructor(){super("GPN_SearchFKEnum");c(this,"Docs2",`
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

`);this.ForEntityClassID="TS.CCBill.SearchFKEnum",this.PageTitle="新建查询条件"}Init(){this.AddGroup("A","新建查询条件");const n=`SELECT KeyOfEn as No, Name FROM Sys_MapAttr
     WHERE FK_MapData='${this.RefPKVal}'
     AND UIVisible=1 
     AND  (UIContralType=1 OR UIContralType=2 OR UIContralType=3)
     `;this.SelectItemsByList("1","选择外键枚举字段",this.Docs2,!1,n)}GenerSorts(){return p(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,n,s,m,l){return p(this,null,function*(){const a=this.RequestVal("RefPKVal"),t=new E;t.FrmID=a,t.KeyOfEn=s,t.Name=m,t.MyPK=t.FrmID+"_"+t.KeyOfEn,(yield t.IsExits())==!0?alert("该查询条件已经存在."):yield t.Insert();const i=new C;i.MyPK=t.MyPK,yield i.Retrieve(),t.UIBindKey=i.UIBindKey,i.LGType==1&&(t.IsEnum=1),t.Update();const u="/@/WF/Comm/En.vue?EnName=TS.CCBill.SearchFKEnum&PKVal="+t.MyPK;return new S(h.CloseAndReload,u)})}}export{j as GPN_SearchFKEnum};
