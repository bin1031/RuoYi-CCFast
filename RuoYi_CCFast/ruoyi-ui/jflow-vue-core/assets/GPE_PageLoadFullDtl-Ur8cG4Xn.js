var D=Object.defineProperty;var g=(e,a,t)=>a in e?D(e,a,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[a]=t;var r=(e,a,t)=>g(e,typeof a!="symbol"?a+"":a,t);var p=(e,a,t)=>new Promise((n,i)=>{var h=s=>{try{l(t.next(s))}catch(o){i(o)}},m=s=>{try{l(t.throw(s))}catch(o){i(o)}},l=s=>s.done?n(s.value):Promise.resolve(s.value).then(h,m);l((t=t.apply(e,a)).next())});import{O as c}from"./entry/index-HS4fR-_V-1762592299580.js";import{M as u,a as E}from"./MapExt-CwK-eRK4.js";import{PageBaseGroupEdit as d}from"./PageBaseGroupEdit-BVt_K_J6.js";import{PageLoadFull as F}from"./PageLoadFull-DcsOhyEt.js";import"./vue-DTi-L95t.js";import"./antd-DI4oMVqw.js";import"./Help-D0bDMZWg.js";class B extends d{constructor(){super("GPE_PageLoadFullDtl");r(this,"Desc0",`

  #### 帮助
   - 不设置(默认)：不对从表数据进行填充。
   - 设置从表填充：返回一个数据源，该数据源的列，需要与从表的列匹配，对于匹配上的数据自动填充。
  
  `);r(this,"Desc1",`
  #### 帮助
   - 填充从表的SQL。
   - 返回一个数据源，该数据源的列，需要与从表的列匹配，对于匹配上的数据自动填充。
   - 实例:SELECT Name as MingCheng, Tel as DianHua, Email FROM WF_EMP
   - MingCheng 是表单的字段名
   - 这个数据源就会清空的方式复制到从表里面去。
  `);this.PageTitle="装载填充从表"}Init(){return p(this,null,function*(){this.entity=new u,this.KeyOfEn=E.DoWay,yield this.entity.InitDataForMapAttr("PageLoadFullDtl",this.GetRequestVal("PKVal")),this.AddGroup("A","装载填充"),this.Blank("None","不设置(默认)",this.Desc0),this.AddEntity("Self","按SQL填充",new F,this.Desc1),this.SelectItemsByGroupList("SFTable","按照查询填充",this.HelpUn,!1,c.srcDBSrc,c.srcDBSFSearch,"Doc")})}BtnClick(t,n,i){}AfterSave(t){}}export{B as GPE_PageLoadFullDtl};
