var f=Object.defineProperty;var _=(r,e,t)=>e in r?f(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var l=(r,e,t)=>(_(r,typeof e!="symbol"?e+"":e,t),t);var d=(r,e,t)=>new Promise((n,o)=>{var S=s=>{try{p(t.next(s))}catch(m){o(m)}},I=s=>{try{p(t.throw(s))}catch(m){o(m)}},p=s=>s.done?n(s.value):Promise.resolve(s.value).then(S,I);p((t=t.apply(r,e)).next())});import{MapAttr as D}from"./MapAttr-BjRgq8GX.js";import{PageBaseGroupNew as y,GPNReturnObj as M,GPNReturnType as N}from"./PageBaseGroupNew-CKe3hy1Y.js";import"./UAC-CJnUDkUl.js";import"./entry/index-BPOj_xeY-1710129341684.js";import"./vue-B0MSvQD-.js";import"./antd-VpienqVS.js";import"./Map-CLwG4W0y.js";import"./Attrs-dcm49MEw.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-C5GXGwio.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-8n-EjYlj.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-pupUsr-v.js";import"./RefMethod-CMdZNb9i.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-CR_tcwpR.js";import"./EnMapExt-MUEw1q_z.js";import"./EntityMyPK-BnqUziEV.js";import"./Entities-DavnJT3l.js";import"./Events-BFY56zvK.js";import"./Group-D-E0jV6Y.js";import"./Page-VNcEBa-D.js";import"./EnumLab-mdeofZu2.js";class J extends y{constructor(){super("GPN_ImpDtlAttrs");l(this,"Imp",`
  #### 帮助
  - 选择一个从表，然后导入字段.
  - 已经有的就自动创建.
  - 
  #### 配置图
  - sdfsdfsd
`);l(this,"Imp_SelectDtl",`
  #### 帮助
  - csdfsadfsad
  #### 配置图
  - sdfsdfsd
`);l(this,"Imp_SelectDtl_SelectFields",`
  #### 帮助
  - csdfsadfsad
  #### 配置图
  - sdfsdfsd
`);this.PageTitle="导入实体字段"}Init(){this.AddGroup("A","导入实体字段"),this.AddBlank("Imp","准备",this.Imp),this.SelectItemsByList("Imp.SelectDtl","选择从表",this.Imp_SelectDtl,!1,"SELECT No,Name FROM Sys_MapDtl "),this.SelectItemsByList("Imp.SelectDtl.SelectFields","选择字段",this.Imp_SelectDtl_SelectFields,!0,"SELECT MyPK as No, Name FROM Sys_MapAttr WHERE FK_MapData='@Imp.SelectDtl_tb1' ")}GenerSorts(){return d(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,n,o,S,I){return d(this,null,function*(){if(t==="Imp.SelectDtl.SelectFields"){const p=this.PKVal,s=o.split(",");let m="";const i=new D;for(let a=0;a<s.length;a++){const c=s[a];if(i.MyPK=c,yield i.Retrieve(),i.MyPK=p+"_"+i.Key,(yield i.IsExits())==!0){m+=`@字段: ${c} - ${i.Name} 已经存在.`;continue}i.FK_MapData=p,yield i.Insert(),m+=`@字段: ${c} - ${i.Name} 成功导入...`}return new M(N.Message,m)}})}}export{J as GPN_ImpDtlAttrs};
