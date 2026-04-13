import{YP as e,db as t}from"./mobile-app-CtoiDAbU.js";import{l as n}from"./app-core-BSm7nhsV.js";var r=class extends t{constructor(){super(`GPE_IncomeWay`),this.PageTitle=`入学方式`}async Init(){this.entity=new n,this.KeyOfEn=`IncomeWay`,this.AddGroup(`A`,`入学方式`),this.Blank(`0`,`考试入学`,this.Desc0),this.SingleTB(`1`,`介绍入学`,`IncomeExt`,this.Desc0,`请输入介绍人名称，联系方式`,e.AppString),this.SingleTB(`2`,`转校生`,`IncomeExt`,this.Desc0,`请输入来自学校`,e.AppString)}AfterSave(e,t){}BtnClick(e,t,n){}Desc0=`
  #### 考试入学
  - **定义**：通过考试方式入学，是常见的入学方式
  - **特点**：通过统一的考试选拔学生
  - **适用场景**：普通招生、统一考试入学
  - **注意事项**：考试入学不需要填写额外的信息
  `};export{r as GPE_IncomeWay};