var c=Object.defineProperty;var l=(i,e,t)=>e in i?c(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var p=(i,e,t)=>l(i,typeof e!="symbol"?e+"":e,t);var m=(i,e,t)=>new Promise((a,o)=>{var h=r=>{try{n(t.next(r))}catch(s){o(s)}},d=r=>{try{n(t.throw(r))}catch(s){o(s)}},n=r=>r.done?a(r.value):Promise.resolve(r.value).then(h,d);n((t=t.apply(i,e)).next())});import{M as u,a as E}from"./MapExt-CAd4f4eL.js";import{PageBaseGroupEdit as x}from"./PageBaseGroupEdit-D1uMH_4p.js";import{o as f}from"./entry/index-DvfQ_1dU-1755742809327.js";import"./Help-D0bDMZWg.js";import"./vue-DIUZ-5Ar.js";import"./antd-DgRu8-Aq.js";class B extends x{constructor(){super("GPE_EndLabEnum");p(this,"Desc1",`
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
   `);this.PageTitle="后置枚举选项"}Init(){return m(this,null,function*(){this.entity=new u,this.KeyOfEn=E.DoWay,yield this.entity.InitDataForMapAttr("EndLabEnum",this.GetRequestVal("PKVal")),this.AddGroup("A","后置枚举选项"),this.Blank("0","不启用",this.Desc1),this.SingleTB("1","启用",E.Doc,this.Desc1,"人民币,美元,欧元",f.AppString)})}AfterSave(t,a){if(t==a)throw new Error("Method not implemented.")}BtnClick(t,a,o){if(t==a||t===o)throw new Error("Method not implemented.")}}export{B as GPE_EndLabEnum};
