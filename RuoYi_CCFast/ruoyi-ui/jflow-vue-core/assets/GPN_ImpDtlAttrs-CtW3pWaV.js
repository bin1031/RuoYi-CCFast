var u=Object.defineProperty;var D=(a,e,t)=>e in a?u(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var d=(a,e,t)=>D(a,typeof e!="symbol"?e+"":e,t);var o=(a,e,t)=>new Promise((c,n)=>{var f=s=>{try{r(t.next(s))}catch(i){n(i)}},S=s=>{try{r(t.throw(s))}catch(i){n(i)}},r=s=>s.done?c(s.value):Promise.resolve(s.value).then(f,S);r((t=t.apply(a,e)).next())});import{P as h,L as I,D as y,b9 as P,G as _,k as G}from"./entry/index-CrOumEr0-1756890935465.js";import"./vue-DIUZ-5Ar.js";import"./antd-MhMRpmW_.js";class A extends h{constructor(){super("GPN_ImpDtlAttrs");d(this,"Imp",`
  #### 帮助
  - 选择一个从表，然后导入字段.
  - 已经有的就自动创建.
  - 
  #### 配置图
  - sdfsdfsd
`);d(this,"Imp_SelectDtl",`
  #### 帮助
  - csdfsadfsad
  #### 配置图
  - sdfsdfsd
`);d(this,"Imp_SelectDtl_SelectFields",`
  #### 帮助
  - csdfsadfsad
  #### 配置图
  - sdfsdfsd
`);this.PageTitle="导入实体字段"}Init(){this.AddGroup("A","导入实体字段"),this.AddBlank("Imp","准备",this.Imp),this.SelectItemsByList("Imp.SelectDtl","选择从表",this.Imp_SelectDtl,!1,I.SQLOfMapDtl),this.SelectItemsByList("Imp.SelectDtl.SelectFields","选择字段",this.Imp_SelectDtl_SelectFields,!0,this.GenerTableFields)}GenerTableFields(){return o(this,null,function*(){const t=this.RequestVal("tb1","Imp.SelectDtl"),c=yield y.RunSQLReturnTable(I.SQLOfMapDtlFields(t));return JSON.stringify(c)})}GenerSorts(){return o(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,c,n,f,S){return o(this,null,function*(){if(t==="Imp.SelectDtl.SelectFields"){const r=this.PKVal,s=n.split(",");let i="";const l=new P;for(let p=0;p<s.length;p++){const m=s[p];if(l.MyPK=m,yield l.Retrieve(),l.MyPK=r+"_"+l.Key,(yield l.IsExits())==!0){i+=`@字段: ${m} - ${l.Name} 已经存在.`;continue}l.FK_MapData=r;try{yield l.Insert()}catch(N){continue}i+=`@字段: ${m} - ${l.Name} 成功导入...`}return new _(G.Message,i)}})}}export{A as GPN_ImpDtlAttrs};
