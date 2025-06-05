var F=Object.defineProperty;var h=(r,i,t)=>i in r?F(r,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[i]=t;var a=(r,i,t)=>h(r,typeof i!="symbol"?i+"":i,t);var m=(r,i,t)=>new Promise((p,n)=>{var u=e=>{try{s(t.next(e))}catch(o){n(o)}},c=e=>{try{s(t.throw(e))}catch(o){n(o)}},s=e=>e.done?p(e.value):Promise.resolve(e.value).then(u,c);s((t=t.apply(r,i)).next())});import{M as g,a as I}from"./MapExt-DZeFodAN.js";import{PageBaseGroupEdit as d}from"./PageBaseGroupEdit-Bp-0uC5s.js";import"./entry/index-BYomc_Fl-1749084528906.js";import"./vue-DEq9IAYv.js";import"./antd-KleDYVtK.js";import"./MapAttr-D8CQNjNz.js";import"./Events-D9tOL1Ad.js";import"./form-pA-UwV0J.js";import"./SFTable-Tn99I9ym.js";import"./SFDBSrc-W835P7Ex.js";import"./Help-D0bDMZWg.js";class B extends d{constructor(){super("GPE_FastInput");a(this,"Desc0",` 

  #### 帮助
  - 快速录入是为了解决重复数据相同内容的填写。
  - 能够减轻输入人员的劳动，并大幅度提高使用体验。
  - 快速录入是对用户可能要输入的内容，预先存储到数据库中，在用户录入的时候进行选择。
  - 比如：审核意见、 法律法规、请假原因
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/FastInput/Img/FastInput.png "屏幕截图.png")

   `);a(this,"Desc1",` 
  #### 帮助
   - 快速输入内容，多行用@分开。
  #### 配置图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/FastInput/Img/FastInputPeizhi.png "屏幕截图.png")
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/FastInput/Img/FastInput.png "屏幕截图.png")

  
   `);this.PageTitle="快速录入"}Init(){return m(this,null,function*(){this.entity=new g,this.KeyOfEn="DoWay",yield this.entity.InitDataForMapAttr("FastInput",this.GetRequestVal("PKVal"),"0"),this.AddGroup("A","快速录入"),this.Blank("0","不启用",this.Desc0),this.SingleTextArea("1","启用快速录入",I.Doc,"@同意",this.Desc1)})}AfterSave(t,p){if(t==p)throw new Error("Method not implemented.")}BtnClick(t,p,n){if(t==p||t===n)throw new Error("Method not implemented.")}}export{B as GPE_FastInput};
