var m=Object.defineProperty;var u=(c,i,e)=>i in c?m(c,i,{enumerable:!0,configurable:!0,writable:!0,value:e}):c[i]=e;var h=(c,i,e)=>u(c,typeof i!="symbol"?i+"":i,e);var s=(c,i,e)=>new Promise((a,r)=>{var t=o=>{try{p(e.next(o))}catch(n){r(n)}},l=o=>{try{p(e.throw(o))}catch(n){r(n)}},p=o=>o.done?a(o.value):Promise.resolve(o.value).then(t,l);p((e=e.apply(c,i)).next())});import{M,a as E}from"./MapExt-DR-5zjIF.js";import{MultipleChoiceSearchEn1 as S}from"./MultipleChoiceSearchEn1-BbLhLLLR.js";import{MultipleChoiceSearchEn12025 as d}from"./MultipleChoiceSearchEn12025-Bdnj1Tai.js";import{MultipleChoiceSearchEn2 as g}from"./MultipleChoiceSearchEn2-BzDQsqUY.js";import{MultipleChoiceSearchEn22025 as C}from"./MultipleChoiceSearchEn22025-D8-pozDs.js";import{PageBaseGroupEdit as f}from"./PageBaseGroupEdit-5yzN1rmM.js";import{bf as A}from"./entry/index-DH2PiaXz-1760670841976.js";import"./Help-D0bDMZWg.js";import"./vue-BLfRiYCM.js";import"./antd-C5ejuQXR.js";class L extends f{constructor(){super("GPE_MultipleChoiceSearch");h(this,"Desc0",`
  #### 帮助
   - 在配置页面中配置好数据源，那么录入的时候可以根据录入的关键词，搜素出相关的内容。
  #### 应用场景
   - 比如，申请人，申请原因等；
  #### 搜索选择-效果图
  - 搜索选择
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSearch/Img/MultipleChoiceSearch.png "屏幕截图.png")
  #### 搜索+输入多选-效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSearch/Img/MultipleInputSearch.png "屏幕截图.png")
  `);h(this,"Desc1",`
  #### 帮助
   - 搜索选择:选择的范围必须是在数据源中.
   - 可以通过关键字，进行搜索数据源的内容.
  #### 配置图
  
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSearch/Img/MultipleChoiceSearchPeizhi.png "数据源配置")
  #### 效果图
  
   - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSearch/Img/MultipleChoiceSearch.png "运行效果")
  `);h(this,"Desc2",`
  #### 帮助
  - 搜索选择+输入多选:选择的范围是数据源中的，也可以是录入的.
  - 可以通过关键字，进行搜索数据源的内容进行选择也可以输入数据.
  #### 配置图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSearch/Img/MultipleChoiceSearchPeizhi2.png "数据源配置")
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSearch/Img/MultipleInputSearch.png "屏幕截图.png")
  `);this.PageTitle="搜索选择"}BtnClick(e,a,r){if(e==a||e===r)throw new Error("Method not implemented.")}AfterSave(e,a){return s(this,null,function*(){if(e!="None"){let r=this.GetRequestVal("PKVal");r.endsWith("_MultipleChoiceSearch")&&(r=r.replace("_MultipleChoiceSearch",""));const t=new A,l=r;t.setPKVal(r+"T"),(yield t.RetrieveFromDBSources())==0&&(t.setPKVal(l),yield t.RetrieveFromDBSources(),t.MyPK=t.MyPK+"T",t.KeyOfEn=t.KeyOfEn+"T",t.Name=t.Name+"T",t.UIVisible=!1,t.UIIsEnable=!1,yield t.Insert())}if(e==a)throw new Error("Method not implemented.")})}Init(){return s(this,null,function*(){this.entity=new M,this.KeyOfEn=E.DoWay,yield this.entity.InitDataForMapAttr("MultipleChoiceSearch",this.GetRequestVal("PKVal")),this.AddGroup("A","搜索选择"),this.AddEntity("1","搜索选择",new S,this.Desc1),this.AddEntity("1_2025","搜索选择2025",new d,this.Desc1),this.AddEntity("2","搜索选择+输入多选",new g,this.Desc2),this.AddEntity("2_2025","搜索选择+输入多选2025",new C,this.Desc2),this.Blank("0","不设置",this.Desc0)})}}export{L as GPE_MultipleChoiceSearch};
