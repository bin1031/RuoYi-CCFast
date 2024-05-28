var m=Object.defineProperty;var E=(a,e,t)=>e in a?m(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var r=(a,e,t)=>(E(a,typeof e!="symbol"?e+"":e,t),t);var n=(a,e,t)=>new Promise((p,i)=>{var D=s=>{try{o(t.next(s))}catch(l){i(l)}},h=s=>{try{o(t.throw(s))}catch(l){i(l)}},o=s=>s.done?p(s.value):Promise.resolve(s.value).then(D,h);o((t=t.apply(a,e)).next())});import{aU as c,aT as d}from"./entry/index-BMprQAxk-1716860382361.js";import{PageBaseGroupEdit as u}from"./PageBaseGroupEdit-2OXnnMC6.js";import{PageLoadFull as P}from"./PageLoadFull-DzPP2tDH.js";import"./vue-BELWaG5H.js";import"./antd-Bp9C0Vyj.js";import"./Help-B-ydULcp.js";class I extends u{constructor(){super("GPE_PageLoadFullDtl");r(this,"Desc0",`

  #### 帮助
   - 不设置(默认)：不对从表数据进行填充。
   - 设置从表填充：返回一个数据源，该数据源的列，需要与从表的列匹配，对于匹配上的数据自动填充。
  
  `);r(this,"Desc1",`
  #### 帮助
   - 填充从表的SQL。
   - 返回一个数据源，该数据源的列，需要与从表的列匹配，对于匹配上的数据自动填充。
   - 实例:SELECT * FROM Demo_Resume WHERE RefPK='@Key'
   - @Key 是系统约定的标记，就是选择的编号或者ID。
   - 这个数据源就会清空的方式复制到从表里面去。
  `);this.PageTitle="装载填充从表"}Init(){return n(this,null,function*(){this.entity=new c,this.KeyOfEn=d.DoWay,yield this.entity.InitDataForMapAttr("PageLoadFullDtl",this.GetRequestVal("PKVal")),this.AddGroup("A","装载填充"),this.Blank("0","不设置(默认)",this.Desc0),this.AddEntity("1","按SQL填充",new P,this.Desc1),this.Blank("2","按查询填充",this.Desc0)})}BtnClick(t,p,i){}AfterSave(t){}}export{I as GPE_PageLoadFullDtl};
