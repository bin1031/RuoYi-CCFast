var F=Object.defineProperty;var h=(r,i,t)=>i in r?F(r,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[i]=t;var s=(r,i,t)=>(h(r,typeof i!="symbol"?i+"":i,t),t);var a=(r,i,t)=>new Promise((o,m)=>{var u=p=>{try{e(t.next(p))}catch(n){m(n)}},c=p=>{try{e(t.throw(p))}catch(n){m(n)}},e=p=>p.done?o(p.value):Promise.resolve(p.value).then(u,c);e((t=t.apply(r,i)).next())});import{b as g,a as I}from"./MapExt-lF73L-GZ.js";import{PageBaseGroupEdit as d}from"./PageBaseGroupEdit-BS6iQcqG.js";import"./UAC-CQQW0w-B.js";import"./entry/index-B8LV66Yq-1711106914228.js";import"./vue-DQhlw3Fp.js";import"./antd-bxgYqXvL.js";import"./Map-B3DQZdLL.js";import"./Attrs-BA5LgYJz.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DAH1XG6G.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-BIkSBShB.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-DeGrIgTa.js";import"./RefMethod-pkK99_Sa.js";import"./Config-B_WBn3-T.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Cc8NRwXN.js";import"./EnMapExt-25wET449.js";import"./EntityMyPK-mZ7_lwI_.js";import"./Entities-B_wY8bsy.js";import"./MapAttr-D95kUl-i.js";import"./Events-BFY56zvK.js";import"./SFTable-C-uGSGg9.js";import"./EntityNoName-BfU375Wb.js";import"./SFDBSrc-DogFmeGs.js";import"./BSEntity-NhA5yziU.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-VNcEBa-D.js";import"./Help-B-ydULcp.js";class Y extends d{constructor(){super("GPE_FastInput");s(this,"Desc0",` 

  #### 帮助
  - 快速录入是为了解决重复数据相同内容的填写。
  - 能够减轻输入人员的劳动，并大幅度提高使用体验。
  - 快速录入是对用户可能要输入的内容，预先存储到数据库中，在用户录入的时候进行选择。
  - 比如：审核意见、 法律法规、请假原因
  #### 效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/FastInput/Img/FastInput.png "屏幕截图.png")

   `);s(this,"Desc1",` 
  #### 帮助
   - 快速输入内容，多行用@分开。
  #### 配置图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/FastInput/Img/FastInputPeizhi.png "屏幕截图.png")
  #### 效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/FastInput/Img/FastInput.png "屏幕截图.png")

  
   `);this.PageTitle="快速录入"}Init(){return a(this,null,function*(){this.entity=new g,this.KeyOfEn="DoWay",yield this.entity.InitDataForMapAttr("FastInput",this.GetRequestVal("PKVal"),"0"),this.AddGroup("A","快速录入"),this.Blank("0","不启用",this.Desc0),this.SingleTextArea("1","启用快速录入",I.Doc,"@同意",this.Desc1)})}AfterSave(t,o){if(t==o)throw new Error("Method not implemented.")}BtnClick(t,o,m){if(t==o||t===m)throw new Error("Method not implemented.")}}export{Y as GPE_FastInput};
