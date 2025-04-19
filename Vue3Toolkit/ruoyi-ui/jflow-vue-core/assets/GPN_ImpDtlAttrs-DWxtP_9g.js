var S=Object.defineProperty;var D=(a,e,t)=>e in a?S(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var m=(a,e,t)=>D(a,typeof e!="symbol"?e+"":e,t);var n=(a,e,t)=>new Promise((c,r)=>{var f=s=>{try{o(t.next(s))}catch(l){r(l)}},I=s=>{try{o(t.throw(s))}catch(l){r(l)}},o=s=>s.done?c(s.value):Promise.resolve(s.value).then(f,I);o((t=t.apply(a,e)).next())});import{MapAttr as N}from"./MapAttr-BvpMtkiu.js";import{P as u,G as y,l as _}from"./entry/index-DxmJisv3-1745050789291.js";import{D as P}from"./DBAccess-C7DqpLtp.js";import"./Events-D9tOL1Ad.js";import"./vue-B6GVRDGm.js";import"./antd-BhEPiM5R.js";import"./SFTable-CJHw7wAH.js";import"./SFDBSrc-KfN0BatR.js";import"./SFPara-CGS8GfLc.js";import"./SFColumn-By9aXynk.js";import"./DataBankBase-fXEYpIcc.js";import"./GloDBSrcHelper-CD3_17zK.js";class L extends u{constructor(){super("GPN_ImpDtlAttrs");m(this,"Imp",`
  #### 帮助
  - 选择一个从表，然后导入字段.
  - 已经有的就自动创建.
  - 
  #### 配置图
  - sdfsdfsd
`);m(this,"Imp_SelectDtl",`
  #### 帮助
  - csdfsadfsad
  #### 配置图
  - sdfsdfsd
`);m(this,"Imp_SelectDtl_SelectFields",`
  #### 帮助
  - csdfsadfsad
  #### 配置图
  - sdfsdfsd
`);this.PageTitle="导入实体字段"}Init(){this.AddGroup("A","导入实体字段"),this.AddBlank("Imp","准备",this.Imp),this.SelectItemsByList("Imp.SelectDtl","选择从表",this.Imp_SelectDtl,!1,"SELECT No,Name FROM Sys_MapDtl "),this.SelectItemsByList("Imp.SelectDtl.SelectFields","选择字段",this.Imp_SelectDtl_SelectFields,!0,this.GenerTableFields)}GenerTableFields(){return n(this,null,function*(){const c=`SELECT MyPK as No, Name FROM Sys_MapAttr WHERE FK_MapData='${this.RequestVal("tb1","Imp.SelectDtl")}' AND KeyOfEn NOT IN ('OID','FID','RefPK','Rec','RDT','CDT') `,r=yield P.RunSQLReturnTable(c);return JSON.stringify(r)})}GenerSorts(){return n(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,c,r,f,I){return n(this,null,function*(){if(t==="Imp.SelectDtl.SelectFields"){const o=this.PKVal,s=r.split(",");let l="";const i=new N;for(let p=0;p<s.length;p++){const d=s[p];if(i.MyPK=d,yield i.Retrieve(),i.MyPK=o+"_"+i.Key,(yield i.IsExits())==!0){l+=`@字段: ${d} - ${i.Name} 已经存在.`;continue}i.FK_MapData=o;try{yield i.Insert()}catch(F){continue}l+=`@字段: ${d} - ${i.Name} 成功导入...`}return new y(_.Message,l)}})}}export{L as GPN_ImpDtlAttrs};
