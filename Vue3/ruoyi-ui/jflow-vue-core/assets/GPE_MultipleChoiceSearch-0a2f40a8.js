var p=Object.defineProperty;var h=(t,i,e)=>i in t?p(t,i,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[i]=e;var r=(t,i,e)=>(h(t,typeof i!="symbol"?i+"":i,e),e);import{a as l,M as n}from"./MapExt-1de51b77.js";import{MultipleChoiceSearchEn1 as m}from"./MultipleChoiceSearchEn1-9fcea415.js";import{MultipleChoiceSearchEn2 as a}from"./MultipleChoiceSearchEn2-38836760.js";import{PageBaseGroupEdit as s}from"./PageBaseGroupEdit-287607fe.js";import"./index-68beeb37.js";import"./MapAttr-b9cf931d.js";import"./Events-141c34ea.js";import"./SFTable-39daafd0.js";import"./SFDBSrc-b5a81cac.js";import"./BSEntity-04e1e554.js";class I extends s{constructor(){super("GPE_MultipleChoiceSearch");r(this,"Desc0",`
  #### 帮助
   - 在配置页面中配置好数据源，那么录入的时候可以根据录入的关键词，搜素出相关的内容。
  #### 应用场景
   - 比如，申请人，申请原因等；
  #### 搜索选择-效果图
  - 搜索选择
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSearch/Img/MultipleChoiceSearch.png "屏幕截图.png")
  #### 搜索+输入多选-效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSearch/Img/MultipleInputSearch.png "屏幕截图.png")
  `);r(this,"Desc1",`
  #### 帮助
   - 搜索选择:选择的范围必须是在数据源中.
   - 可以通过关键字，进行搜索数据源的内容.
  #### 配置图
  
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSearch/Img/MultipleChoiceSearchPeizhi.png "数据源配置")
  #### 效果图
  
   - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSearch/Img/MultipleChoiceSearch.png "运行效果")
  `);r(this,"Desc2",`
  #### 帮助
  - 搜索选择+输入多选:选择的范围是数据源中的，也可以是录入的.
  - 可以通过关键字，进行搜索数据源的内容进行选择也可以输入数据.
  #### 配置图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSearch/Img/MultipleChoiceSearchPeizhi2.png "数据源配置")
  #### 效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSearch/Img/MultipleInputSearch.png "屏幕截图.png")
  `);this.PageTitle="搜索选择"}Init(){this.entity=new l,this.KeyOfEn=n.DoWay,this.AddGroup("A","搜索选择"),this.Blank("0","不设置",this.Desc0),this.AddEntity("1","搜索选择",new m,this.Desc1),this.AddEntity("2","搜索选择+输入多选",new a,this.Desc2)}AfterSave(e,o){if(e==o)throw new Error("Method not implemented.")}BtnClick(e,o,c){if(e==o||e===c)throw new Error("Method not implemented.")}}export{I as GPE_MultipleChoiceSearch};
