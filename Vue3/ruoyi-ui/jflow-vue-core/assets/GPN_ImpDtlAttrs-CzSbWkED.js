var S=Object.defineProperty;var D=(i,e,t)=>e in i?S(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var n=(i,e,t)=>D(i,typeof e!="symbol"?e+"":e,t);var m=(i,e,t)=>new Promise((c,r)=>{var f=s=>{try{o(t.next(s))}catch(l){r(l)}},I=s=>{try{o(t.throw(s))}catch(l){r(l)}},o=s=>s.done?c(s.value):Promise.resolve(s.value).then(f,I);o((t=t.apply(i,e)).next())});import{MapAttr as N}from"./MapAttr-viT907bp.js";import{ba as u,G as y,l as _}from"./entry/index-BYsVexqe-1733821540531.js";import{D as h}from"./DBAccess-DWa5mFpV.js";import"./Events-D9tOL1Ad.js";import"./vue-Gs2A-FTJ.js";import"./antd-CGsyqbj-.js";import"./SFTable-C2WjGBFr.js";import"./SFDBSrc-B1nhBpnZ.js";import"./SFPara-DgIq0CLn.js";import"./SFColumn-B6Hx9hZM.js";class g extends u{constructor(){super("GPN_ImpDtlAttrs");n(this,"Imp",`
  #### 帮助
  - 选择一个从表，然后导入字段.
  - 已经有的就自动创建.
  - 
  #### 配置图
  - sdfsdfsd
`);n(this,"Imp_SelectDtl",`
  #### 帮助
  - csdfsadfsad
  #### 配置图
  - sdfsdfsd
`);n(this,"Imp_SelectDtl_SelectFields",`
  #### 帮助
  - csdfsadfsad
  #### 配置图
  - sdfsdfsd
`);this.PageTitle="导入实体字段"}Init(){this.AddGroup("A","导入实体字段"),this.AddBlank("Imp","准备",this.Imp),this.SelectItemsByList("Imp.SelectDtl","选择从表",this.Imp_SelectDtl,!1,"SELECT No,Name FROM Sys_MapDtl "),this.SelectItemsByList("Imp.SelectDtl.SelectFields","选择字段",this.Imp_SelectDtl_SelectFields,!0,this.GenerTableFields)}GenerTableFields(){return m(this,null,function*(){const c=`SELECT MyPK as No, Name FROM Sys_MapAttr WHERE FK_MapData='${this.RequestVal("tb1","Imp.SelectDtl")}' AND KeyOfEn NOT IN ('OID','FID','RefPK','Rec','RDT','CDT') `,r=yield h.RunSQLReturnTable(c);return JSON.stringify(r)})}GenerSorts(){return m(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,c,r,f,I){return m(this,null,function*(){if(t==="Imp.SelectDtl.SelectFields"){const o=this.PKVal,s=r.split(",");let l="";const a=new N;for(let p=0;p<s.length;p++){const d=s[p];if(a.MyPK=d,yield a.Retrieve(),a.MyPK=o+"_"+a.Key,(yield a.IsExits())==!0){l+=`@字段: ${d} - ${a.Name} 已经存在.`;continue}a.FK_MapData=o;try{yield a.Insert()}catch(F){continue}l+=`@字段: ${d} - ${a.Name} 成功导入...`}return new y(_.Message,l)}})}}export{g as GPN_ImpDtlAttrs};
