var u=Object.defineProperty;var D=(l,e,t)=>e in l?u(l,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):l[e]=t;var p=(l,e,t)=>D(l,typeof e!="symbol"?e+"":e,t);var c=(l,e,t)=>new Promise((o,m)=>{var f=s=>{try{a(t.next(s))}catch(r){m(r)}},S=s=>{try{a(t.throw(s))}catch(r){m(r)}},a=s=>s.done?o(s.value):Promise.resolve(s.value).then(f,S);a((t=t.apply(l,e)).next())});import{P as h,K as I,G as y,o as P}from"./entry/index-CpK4w3HG-1748052766720.js";import{MapAttr as _}from"./MapAttr-CPZ-uFgb.js";import{D as G}from"./DBAccess-Cs8UGi0v.js";import"./vue-DEq9IAYv.js";import"./antd-KleDYVtK.js";import"./Events-D9tOL1Ad.js";import"./form-pA-UwV0J.js";import"./SFTable-DVSQaRAf.js";import"./SFDBSrc-EvtW794K.js";import"./SFPara-fUTotpHn.js";import"./SFColumn-D5l2erI3.js";import"./DataBankBase-edXZJy_D.js";import"./GloDBSrcHelper-By3LKfe3.js";class E extends h{constructor(){super("GPN_ImpDtlAttrs");p(this,"Imp",`
  #### 帮助
  - 选择一个从表，然后导入字段.
  - 已经有的就自动创建.
  - 
  #### 配置图
  - sdfsdfsd
`);p(this,"Imp_SelectDtl",`
  #### 帮助
  - csdfsadfsad
  #### 配置图
  - sdfsdfsd
`);p(this,"Imp_SelectDtl_SelectFields",`
  #### 帮助
  - csdfsadfsad
  #### 配置图
  - sdfsdfsd
`);this.PageTitle="导入实体字段"}Init(){this.AddGroup("A","导入实体字段"),this.AddBlank("Imp","准备",this.Imp),this.SelectItemsByList("Imp.SelectDtl","选择从表",this.Imp_SelectDtl,!1,I.SQLOfMapDtl),this.SelectItemsByList("Imp.SelectDtl.SelectFields","选择字段",this.Imp_SelectDtl_SelectFields,!0,this.GenerTableFields)}GenerTableFields(){return c(this,null,function*(){const t=this.RequestVal("tb1","Imp.SelectDtl"),o=yield G.RunSQLReturnTable(I.SQLOfMapDtlFields(t));return JSON.stringify(o)})}GenerSorts(){return c(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,o,m,f,S){return c(this,null,function*(){if(t==="Imp.SelectDtl.SelectFields"){const a=this.PKVal,s=m.split(",");let r="";const i=new _;for(let n=0;n<s.length;n++){const d=s[n];if(i.MyPK=d,yield i.Retrieve(),i.MyPK=a+"_"+i.Key,(yield i.IsExits())==!0){r+=`@字段: ${d} - ${i.Name} 已经存在.`;continue}i.FK_MapData=a;try{yield i.Insert()}catch(N){continue}r+=`@字段: ${d} - ${i.Name} 成功导入...`}return new y(P.Message,r)}})}}export{E as GPN_ImpDtlAttrs};
