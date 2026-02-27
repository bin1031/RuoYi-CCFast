var m=Object.defineProperty;var u=(a,t,i)=>t in a?m(a,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):a[t]=i;var o=(a,t,i)=>u(a,typeof t!="symbol"?t+"":t,i);var n=(a,t,i)=>new Promise((p,r)=>{var e=c=>{try{h(i.next(c))}catch(s){r(s)}},l=c=>{try{h(i.throw(c))}catch(s){r(s)}},h=c=>c.done?p(c.value):Promise.resolve(c.value).then(e,l);h((i=i.apply(a,t)).next())});import{M,a as g}from"./MapExt-BqYiDMSK.js";import{MultipleChoiceSearchEn1 as S}from"./MultipleChoiceSearchEn1-Bg5cSH-R.js";import{MultipleChoiceSearchEn12025 as E}from"./MultipleChoiceSearchEn12025-UXBUWmZW.js";import{MultipleChoiceSearchEn2 as C}from"./MultipleChoiceSearchEn2-BfMajOSh.js";import{MultipleChoiceSearchEn22025 as d}from"./MultipleChoiceSearchEn22025-CLnBk69N.js";import{PageBaseGroupEdit as f}from"./PageBaseGroupEdit-XA5NiGIs.js";import{bj as A}from"./entry/index-D1KiW6Ye-1772173619516.js";import"./Help-D0bDMZWg.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";class L extends f{constructor(){super("GPE_MultipleChoiceSearch");o(this,"Desc0",`
  #### 不设置搜索选择
  - 不使用搜索选择功能，字段按普通方式处理。
  - 适用于不需要搜索选择功能的场景。
  #### 搜索选择说明
  - **功能**：在配置页面中配置好数据源，那么录入的时候可以根据录入的关键词，搜索出相关的内容。
  - **应用场景**：申请人、申请原因等需要搜索并多选的场景。
  #### 效果图
  - 搜索选择
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSearch/Img/MultipleChoiceSearch.png "屏幕截图.png")
  - 搜索+输入多选
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSearch/Img/MultipleInputSearch.png "屏幕截图.png")
  `);o(this,"Desc1",`
  #### 搜索选择
  - 选择的范围必须是在数据源中，不能输入新内容。
  - 可以通过关键字，进行搜索数据源的内容。
  - **特点**：只能从数据源中选择，不能自由输入。
  #### 使用场景
  - 适用于选项必须来自数据源的场景
  - 适用于需要严格控制选项范围的场景
  #### 配置图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSearch/Img/MultipleChoiceSearchPeizhi.png "数据源配置")
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSearch/Img/MultipleChoiceSearch.png "运行效果")
  #### 注意事项
  - 必须先在配置页面配置数据源
  - 只能从数据源中选择，不能输入新内容
  - 支持多选，多个值用逗号分隔
  `);o(this,"Desc2",`
  #### 搜索选择+输入多选
  - 选择的范围是数据源中的，也可以是录入的。
  - 可以通过关键字，进行搜索数据源的内容进行选择，也可以输入数据。
  - **特点**：既可以从数据源中选择，也可以自由输入新内容。
  #### 使用场景
  - 适用于需要灵活输入的场景
  - 适用于数据源可能不完整，需要补充的场景
  #### 配置图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSearch/Img/MultipleChoiceSearchPeizhi2.png "数据源配置")
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSearch/Img/MultipleInputSearch.png "屏幕截图.png")
  #### 注意事项
  - 可以先从数据源中选择，也可以直接输入新内容
  - 支持多选，多个值用逗号分隔
  - 输入的新内容会保存到字段中
  `);this.PageTitle="搜索选择"}Init(){return n(this,null,function*(){this.entity=new M,this.KeyOfEn=g.DoWay,yield this.entity.InitDataForMapAttr("MultipleChoiceSearch",this.GetRequestVal("PKVal")),this.AddGroup("A","搜索选择"),this.AddEntity("1","搜索选择",new S,this.Desc1),this.AddEntity("1_2025","搜索选择2025",new E,this.Desc1),this.AddEntity("2","搜索选择+输入",new C,this.Desc2),this.AddEntity("2_2025","搜索选择+输入2025",new d,this.Desc2),this.Blank("0","不设置",this.Desc0)})}AfterSave(i,p){return n(this,null,function*(){if(i!="None"){let r=this.GetRequestVal("PKVal");r.endsWith("_MultipleChoiceSearch")&&(r=r.replace("_MultipleChoiceSearch",""));const e=new A,l=r;e.setPKVal(r+"T"),(yield e.RetrieveFromDBSources())==0&&(e.setPKVal(l),yield e.RetrieveFromDBSources(),e.MyPK=e.MyPK+"T",e.KeyOfEn=e.KeyOfEn+"T",e.Name=e.Name+"T",e.UIVisible=!1,e.UIIsEnable=!1,yield e.Insert())}})}BtnClick(i,p,r){}}export{L as GPE_MultipleChoiceSearch};
