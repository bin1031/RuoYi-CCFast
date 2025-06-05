var c=Object.defineProperty;var l=(r,i,t)=>i in r?c(r,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[i]=t;var p=(r,i,t)=>l(r,typeof i!="symbol"?i+"":i,t);var m=(r,i,t)=>new Promise((o,a)=>{var h=e=>{try{n(t.next(e))}catch(s){a(s)}},d=e=>{try{n(t.throw(e))}catch(s){a(s)}},n=e=>e.done?o(e.value):Promise.resolve(e.value).then(h,d);n((t=t.apply(r,i)).next())});import{M as u,a as E}from"./MapExt-DZeFodAN.js";import{PageBaseGroupEdit as x}from"./PageBaseGroupEdit-Bp-0uC5s.js";import{D as f}from"./entry/index-BYomc_Fl-1749084528906.js";import"./MapAttr-D8CQNjNz.js";import"./Events-D9tOL1Ad.js";import"./form-pA-UwV0J.js";import"./vue-DEq9IAYv.js";import"./antd-KleDYVtK.js";import"./SFTable-Tn99I9ym.js";import"./SFDBSrc-W835P7Ex.js";import"./Help-D0bDMZWg.js";class T extends x{constructor(){super("GPE_EndLabEnum");p(this,"Desc1",`
  #### 后缀提示
  - 人民币,美元,欧元
  - 吨,公斤,千克,克
  - 
  #### 配置项存储
  - Sys_MapExt
  - 
  #### 数据存储
  - AtPara里面.
  - xxx
   `);this.PageTitle="后置枚举选项"}Init(){return m(this,null,function*(){this.entity=new u,this.KeyOfEn=E.DoWay,yield this.entity.InitDataForMapAttr("EndLabEnum",this.GetRequestVal("PKVal")),this.AddGroup("A","后置枚举选项"),this.Blank("0","不启用",this.Desc1),this.SingleTB("1","启用",E.Doc,this.Desc1,"人民币,美元,欧元",f.AppString)})}AfterSave(t,o){if(t==o)throw new Error("Method not implemented.")}BtnClick(t,o,a){if(t==o||t===a)throw new Error("Method not implemented.")}}export{T as GPE_EndLabEnum};
