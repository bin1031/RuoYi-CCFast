var h=Object.defineProperty;var u=(a,e,t)=>e in a?h(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var l=(a,e,t)=>u(a,typeof e!="symbol"?e+"":e,t);var n=(a,e,t)=>new Promise((p,i)=>{var c=s=>{try{o(t.next(s))}catch(r){i(r)}},m=s=>{try{o(t.throw(s))}catch(r){i(r)}},o=s=>s.done?p(s.value):Promise.resolve(s.value).then(c,m);o((t=t.apply(a,e)).next())});import{N as D}from"./entry/index-CRUJf3SL-1751357610276.js";import{M as E,a as d}from"./MapExt-D2-K-Irg.js";import{PageBaseGroupEdit as P}from"./PageBaseGroupEdit-D4g2cVVi.js";import{PageLoadFull as S}from"./PageLoadFull-BvwQLzs8.js";import"./vue-BGZ6ssbR.js";import"./antd-rNwP4Z5g.js";import"./Help-D0bDMZWg.js";class I extends P{constructor(){super("GPE_PageLoadFullDtl");l(this,"Desc0",`

  #### 帮助
   - 不设置(默认)：不对从表数据进行填充。
   - 设置从表填充：返回一个数据源，该数据源的列，需要与从表的列匹配，对于匹配上的数据自动填充。
  
  `);l(this,"Desc1",`
  #### 帮助
   - 填充从表的SQL。
   - 返回一个数据源，该数据源的列，需要与从表的列匹配，对于匹配上的数据自动填充。
   - 实例:SELECT * FROM Demo_Resume WHERE RefPK='@Key'
   - @Key 是系统约定的标记，就是选择的编号或者ID。
   - 这个数据源就会清空的方式复制到从表里面去。
  `);this.PageTitle="装载填充从表"}Init(){return n(this,null,function*(){this.entity=new E,this.KeyOfEn=d.DoWay,yield this.entity.InitDataForMapAttr("PageLoadFullDtl",this.GetRequestVal("PKVal")),this.AddGroup("A","装载填充"),this.Blank("None","不设置(默认)",this.Desc0),this.AddEntity("Self","按SQL填充",new S,this.Desc1),this.SelectItemsByGroupList("SFTable","按照查询填充",this.HelpUn,!1,D.srcDBSrc,D.srcDBSFSearch,"Doc")})}BtnClick(t,p,i){}AfterSave(t){}}export{I as GPE_PageLoadFullDtl};
