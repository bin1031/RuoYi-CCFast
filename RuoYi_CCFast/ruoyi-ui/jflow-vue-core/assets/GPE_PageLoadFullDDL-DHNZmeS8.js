var h=Object.defineProperty;var E=(a,e,t)=>e in a?h(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var p=(a,e,t)=>E(a,typeof e!="symbol"?e+"":e,t);var l=(a,e,t)=>new Promise((m,i)=>{var r=o=>{try{s(t.next(o))}catch(n){i(n)}},N=o=>{try{s(t.throw(o))}catch(n){i(n)}},s=o=>o.done?m(o.value):Promise.resolve(o.value).then(r,N);s((t=t.apply(a,e)).next())});import{M as c,a as D}from"./MapExt-BrdOk0Xb.js";import{MENoNameP0 as P}from"./MENoNameP0-Dv-5CgVE.js";import{r as S,G as u,q as A}from"./entry/index-Br7ZFFRK-1751329685562.js";import{PageBaseGroupEdit as g}from"./PageBaseGroupEdit-BCnS2zyc.js";import"./vue-BGZ6ssbR.js";import"./antd-rNwP4Z5g.js";import"./Help-D0bDMZWg.js";class M extends g{constructor(){super("GPE_PageLoadFullDDL");p(this,"Desc0",`
 
  #### 帮助
   - 不设置(默认)：不对主表数据进行填充。
   - 设置下拉框填充：返回一个数据源用来填充下拉框，该行里必须有No,Name两个字段 No就是下拉框的值，Name就是下拉框的标签。
  
  `);p(this,"Desc1",`
  #### 帮助
   - 填充下拉框的SQL。
   - 返回一个数据源用来填充下拉框，该行里必须有No,Name两个字段 No就是下拉框的值，Name就是下拉框的标签。
   - 实例(选择的人员的角色下拉框)： SELECT B.FK_Station AS No, A.Name FROM Port_Station A, Port_DeptEmpStation B WHERE B.FK_Emp='@Key' AND B.Station=A.No
   - @Key 系统约定的选择的编号。
  `);this.PageTitle="装载填充"}Init(){return l(this,null,function*(){this.entity=new c,this.KeyOfEn=D.DoWay,this.Btns=[{pageNo:"2",list:["字典维护"]}],yield this.entity.InitDataForMapAttr("PageLoadFullDDL",this.GetRequestVal("PKVal"),"0"),this.AddGroup("A","装载填充"),this.Blank("0","不设置(默认)",this.Desc0),this.SingleTBSQL("1","自定义填充",D.Doc,this.Desc1),this.AddEntity("2","绑定字典填充",new P,this.Desc1)})}BtnClick(t,m,i){if(i=="字典维护"){const r=S.UrlSearch("TS.FrmUI.SFTable");return new u(A.OpenUrlByDrawer75,r)}}AfterSave(t){}}export{M as GPE_PageLoadFullDDL};
