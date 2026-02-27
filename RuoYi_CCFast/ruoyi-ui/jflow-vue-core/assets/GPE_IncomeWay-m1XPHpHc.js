var l=Object.defineProperty;var I=(i,e,t)=>e in i?l(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var n=(i,e,t)=>I(i,typeof e!="symbol"?e+"":e,t);var m=(i,e,t)=>new Promise((o,s)=>{var g=p=>{try{r(t.next(p))}catch(a){s(a)}},h=p=>{try{r(t.throw(p))}catch(a){s(a)}},r=p=>p.done?o(p.value):Promise.resolve(p.value).then(g,h);r((t=t.apply(i,e)).next())});import{Student as y}from"./Student-DoEByTbb.js";import{p as c}from"./entry/index-D1KiW6Ye-1772173619516.js";import{PageBaseGroupEdit as D}from"./PageBaseGroupEdit-XA5NiGIs.js";import"./BanJi-Db0D7G0g.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./FrmAttachmentDB-CcyLrv4v.js";import"./KeMu-BKRSpZ-I.js";import"./Help-D0bDMZWg.js";class T extends D{constructor(){super("GPE_IncomeWay");n(this,"Desc0",`
  #### 考试入学
  - **定义**：通过考试方式入学，是常见的入学方式
  - **特点**：通过统一的考试选拔学生
  - **适用场景**：普通招生、统一考试入学
  - **注意事项**：考试入学不需要填写额外的信息
  `);this.PageTitle="入学方式"}Init(){return m(this,null,function*(){this.entity=new y,this.KeyOfEn="IncomeWay",this.AddGroup("A","入学方式"),this.Blank("0","考试入学",this.Desc0),this.SingleTB("1","介绍入学","IncomeExt",this.Desc0,"请输入介绍人名称，联系方式",c.AppString),this.SingleTB("2","转校生","IncomeExt",this.Desc0,"请输入来自学校",c.AppString)})}AfterSave(t,o){}BtnClick(t,o,s){}}export{T as GPE_IncomeWay};
