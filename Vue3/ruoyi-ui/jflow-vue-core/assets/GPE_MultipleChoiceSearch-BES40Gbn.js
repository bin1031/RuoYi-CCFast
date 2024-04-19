var s=Object.defineProperty;var u=(o,i,e)=>i in o?s(o,i,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[i]=e;var a=(o,i,e)=>(u(o,typeof i!="symbol"?i+"":i,e),e);var n=(o,i,e)=>new Promise((c,r)=>{var t=p=>{try{h(e.next(p))}catch(m){r(m)}},l=p=>{try{h(e.throw(p))}catch(m){r(m)}},h=p=>p.done?c(p.value):Promise.resolve(p.value).then(t,l);h((e=e.apply(o,i)).next())});import{a as M,f as S,e as g}from"./Map-BDrNqjlo.js";import{MultipleChoiceSearchEn1 as E}from"./MultipleChoiceSearchEn1-JIDrH6zo.js";import{MultipleChoiceSearchEn2 as d}from"./MultipleChoiceSearchEn2-B9E-KXHj.js";import{PageBaseGroupEdit as C}from"./PageBaseGroupEdit-vkv4zwhQ.js";import"./Attrs-UKZio8KW.js";import"./EnumLab-DyYKi7wT.js";import"./entry/index-DAbfIRJ9-1713492720770.js";import"./vue-D_JyjWda.js";import"./antd-CCCkxUT9.js";import"./Attr-BZra1JAd.js";import"./Config-DX-PNn_l.js";import"./UAC-va2iRNfK.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-DBXeaxMM.js";import"./EnMapExt-CaGanTpk.js";import"./EntityMyPK-DUW6R2Dr.js";import"./Entities-uf4CcVER.js";import"./EntityNoName-BofygSJI.js";import"./BSEntity-PnMnp-tP.js";import"./Events-D9tOL1Ad.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";class j extends C{constructor(){super("GPE_MultipleChoiceSearch");a(this,"Desc0",`
  #### 帮助
   - 在配置页面中配置好数据源，那么录入的时候可以根据录入的关键词，搜素出相关的内容。
  #### 应用场景
   - 比如，申请人，申请原因等；
  #### 搜索选择-效果图
  - 搜索选择
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSearch/Img/MultipleChoiceSearch.png "屏幕截图.png")
  #### 搜索+输入多选-效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSearch/Img/MultipleInputSearch.png "屏幕截图.png")
  `);a(this,"Desc1",`
  #### 帮助
   - 搜索选择:选择的范围必须是在数据源中.
   - 可以通过关键字，进行搜索数据源的内容.
  #### 配置图
  
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSearch/Img/MultipleChoiceSearchPeizhi.png "数据源配置")
  #### 效果图
  
   - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSearch/Img/MultipleChoiceSearch.png "运行效果")
  `);a(this,"Desc2",`
  #### 帮助
  - 搜索选择+输入多选:选择的范围是数据源中的，也可以是录入的.
  - 可以通过关键字，进行搜索数据源的内容进行选择也可以输入数据.
  #### 配置图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSearch/Img/MultipleChoiceSearchPeizhi2.png "数据源配置")
  #### 效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSearch/Img/MultipleInputSearch.png "屏幕截图.png")
  `);this.PageTitle="搜索选择"}BtnClick(e,c,r){if(e==c||e===r)throw new Error("Method not implemented.")}AfterSave(e,c){return n(this,null,function*(){if(e!="None"){let r=this.GetRequestVal("PKVal");r.endsWith("_MultipleChoiceSearch")&&(r=r.replace("_MultipleChoiceSearch",""));const t=new M,l=r;t.setPKVal(r+"T"),(yield t.RetrieveFromDBSources())==0&&(t.setPKVal(l),yield t.RetrieveFromDBSources(),t.MyPK=t.MyPK+"T",t.KeyOfEn=t.KeyOfEn+"T",t.Name=t.Name+"T",t.UIVisible=!1,t.UIIsEnable=!1,yield t.Insert())}if(e==c)throw new Error("Method not implemented.")})}Init(){return n(this,null,function*(){this.entity=new S,this.KeyOfEn=g.DoWay,yield this.entity.InitDataForMapAttr("MultipleChoiceSearch",this.GetRequestVal("PKVal")),this.AddGroup("A","搜索选择"),this.Blank("0","不设置",this.Desc0),this.AddEntity("1","搜索选择",new E,this.Desc1),this.AddEntity("2","搜索选择+输入多选",new d,this.Desc2)})}}export{j as GPE_MultipleChoiceSearch};
