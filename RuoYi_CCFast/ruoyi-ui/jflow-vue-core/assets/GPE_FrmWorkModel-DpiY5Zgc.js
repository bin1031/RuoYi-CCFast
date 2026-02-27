var c=Object.defineProperty;var m=(e,a,t)=>a in e?c(e,a,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[a]=t;var r=(e,a,t)=>m(e,typeof a!="symbol"?a+"":a,t);var p=(e,a,t)=>new Promise((i,o)=>{var D=s=>{try{n(t.next(s))}catch(h){o(h)}},l=s=>{try{n(t.throw(s))}catch(h){o(h)}},n=s=>s.done?i(s.value):Promise.resolve(s.value).then(D,l);n((t=t.apply(e,a)).next())});import{M,a as d}from"./MapExt-BqYiDMSK.js";import{PageBaseGroupEdit as k}from"./PageBaseGroupEdit-XA5NiGIs.js";import"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Help-D0bDMZWg.js";class N extends k{constructor(){super("GPE_FrmWorkModel");r(this,"DescNormal",`
  #### 常规模式
  - 标准的表单工作模式，适用于大多数业务场景。
  - 表单按照正常流程工作，不进行同期数据对比。
  - **使用场景**：常规业务表单、普通数据录入等。
  `);r(this,"DescYear",`
  #### 年度同期模式
  - 按年度同期对比数据，可以对比同一操作人去年同期的业务数据。
  - **对比周期**：年度（一年前同期）
  - **使用场景**：年度业绩对比、年度数据分析等。
  - **示例**：查看2024年3月的业绩，可以对比2023年3月的同期业绩。
  #### 注意事项
  - 需要系统中有历史同期数据
  - 适用于需要年度对比的业务场景
  `);r(this,"DescQuarter",`
  #### 季度同期模式
  - 按季度同期对比数据，可以对比同一操作人上个季度同期的业务数据。
  - **对比周期**：季度（一个季度前同期）
  - **使用场景**：季度业绩对比、季度数据分析等。
  - **示例**：查看2024年Q1的业绩，可以对比2023年Q1的同期业绩。
  #### 注意事项
  - 需要系统中有历史同期数据
  - 适用于需要季度对比的业务场景
  `);r(this,"DescMonth",`
  #### 月份同期模式
  - 按月份同期对比数据，可以对比同一操作人上个月同期的业务数据。
  - **对比周期**：月份（一个月前同期）
  - **使用场景**：月度业绩对比、月度数据分析等。
  - **示例**：查看2024年3月的业绩，可以对比2024年2月的同期业绩。
  #### 注意事项
  - 需要系统中有历史同期数据
  - 适用于需要月度对比的业务场景
  `);this.PageTitle="工作模式"}Init(){return p(this,null,function*(){this.entity=new M,this.KeyOfEn=d.DoWay,yield this.entity.InitDataForMapData("FrmWorkModel",this.GetRequestVal("PKVal"),"None"),this.AddGroup("A","工作模式"),this.Blank("None","常规模式",this.DescNormal),this.AddGroup("B","操作人同期模式"),this.Blank("D1Year","年度同期模式",this.DescYear),this.Blank("D2JD","季度同期模式",this.DescQuarter),this.Blank("D2Month","月份同期模式",this.DescMonth)})}BtnClick(t,i,o){}AfterSave(t,i){return p(this,null,function*(){})}}export{N as GPE_FrmWorkModel};
