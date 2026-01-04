var c=Object.defineProperty;var l=(i,e,t)=>e in i?c(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var p=(i,e,t)=>l(i,typeof e!="symbol"?e+"":e,t);var m=(i,e,t)=>new Promise((a,n)=>{var h=r=>{try{o(t.next(r))}catch(s){n(s)}},d=r=>{try{o(t.throw(r))}catch(s){n(s)}},o=r=>r.done?a(r.value):Promise.resolve(r.value).then(h,d);o((t=t.apply(i,e)).next())});import{M as u,a as E}from"./MapExt-mycgyRsX.js";import{PageBaseGroupEdit as x}from"./PageBaseGroupEdit-DtM3K1mU.js";import{q as f}from"./entry/index-BxABNOAN-1767487484436.js";import"./Help-D0bDMZWg.js";import"./vue-3QyFLXOr.js";import"./antd-D6ttgieH.js";class B extends x{constructor(){super("GPE_EndLabEnum");p(this,"Desc1",`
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
   `);this.PageTitle="后置枚举选项"}Init(){return m(this,null,function*(){this.entity=new u,this.KeyOfEn=E.DoWay,yield this.entity.InitDataForMapAttr("EndLabEnum",this.GetRequestVal("PKVal")),this.AddGroup("A","后置枚举选项"),this.Blank("0","不启用",this.Desc1),this.SingleTB("1","启用",E.Doc,this.Desc1,"人民币,美元,欧元",f.AppString)})}AfterSave(t,a){if(t==a)throw new Error("Method not implemented.")}BtnClick(t,a,n){if(t==a||t===n)throw new Error("Method not implemented.")}}export{B as GPE_EndLabEnum};
