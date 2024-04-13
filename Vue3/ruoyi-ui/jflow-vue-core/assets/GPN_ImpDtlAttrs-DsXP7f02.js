var I=Object.defineProperty;var u=(r,e,t)=>e in r?I(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var a=(r,e,t)=>(u(r,typeof e!="symbol"?e+"":e,t),t);var n=(r,e,t)=>new Promise((l,m)=>{var S=s=>{try{p(t.next(s))}catch(o){m(o)}},f=s=>{try{p(t.throw(s))}catch(o){m(o)}},p=s=>s.done?l(s.value):Promise.resolve(s.value).then(S,f);p((t=t.apply(r,e)).next())});import{a as D}from"./Map-CV7g1c7m.js";import{PageBaseGroupNew as N,GPNReturnObj as _,GPNReturnType as y}from"./PageBaseGroupNew-C_RT4dOi.js";import h from"./DBAccess-CKvFHTuI.js";import"./Attrs-BJGdUTzy.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-Co6YmCWq.js";import"./entry/index-DYiKYbb9-1712995621163.js";import"./vue-D_JyjWda.js";import"./antd-BpIQzwDt.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-D34y_6Wk.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-BTQWhsy5.js";import"./Attr-DcpvuTNZ.js";import"./Config-DX-PNn_l.js";import"./UAC-VFI77870.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D_U-k6Wz.js";import"./EnMapExt-CZrMjlo3.js";import"./EntityMyPK-CRo-VxAb.js";import"./Entities-Cvq59Y9g.js";import"./EntityNoName-BwMautX2.js";import"./BSEntity-DPXERJ0s.js";import"./Events-D9tOL1Ad.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";class Z extends N{constructor(){super("GPN_ImpDtlAttrs");a(this,"Imp",`
  #### 帮助
  - 选择一个从表，然后导入字段.
  - 已经有的就自动创建.
  - 
  #### 配置图
  - sdfsdfsd
`);a(this,"Imp_SelectDtl",`
  #### 帮助
  - csdfsadfsad
  #### 配置图
  - sdfsdfsd
`);a(this,"Imp_SelectDtl_SelectFields",`
  #### 帮助
  - csdfsadfsad
  #### 配置图
  - sdfsdfsd
`);this.PageTitle="导入实体字段"}Init(){this.AddGroup("A","导入实体字段"),this.AddBlank("Imp","准备",this.Imp),this.SelectItemsByList("Imp.SelectDtl","选择从表",this.Imp_SelectDtl,!1,"SELECT No,Name FROM Sys_MapDtl "),this.SelectItemsByList("Imp.SelectDtl.SelectFields","选择字段",this.Imp_SelectDtl_SelectFields,!0,this.GenerTableFields)}GenerTableFields(){return n(this,null,function*(){const l=`SELECT MyPK as No, Name FROM Sys_MapAttr WHERE FK_MapData='${this.RequestVal("tb1","Imp.SelectDtl")}' `,m=yield h.RunSQLReturnTable(l);return JSON.stringify(m)})}GenerSorts(){return n(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,l,m,S,f){return n(this,null,function*(){if(t==="Imp.SelectDtl.SelectFields"){const p=this.PKVal,s=m.split(",");let o="";const i=new D;for(let c=0;c<s.length;c++){const d=s[c];if(i.MyPK=d,yield i.Retrieve(),i.MyPK=p+"_"+i.Key,(yield i.IsExits())==!0){o+=`@字段: ${d} - ${i.Name} 已经存在.`;continue}i.FK_MapData=p,yield i.Insert(),o+=`@字段: ${d} - ${i.Name} 成功导入...`}return new _(y.Message,o)}})}}export{Z as GPN_ImpDtlAttrs};
