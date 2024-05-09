var I=Object.defineProperty;var u=(r,e,t)=>e in r?I(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var p=(r,e,t)=>(u(r,typeof e!="symbol"?e+"":e,t),t);var n=(r,e,t)=>new Promise((m,l)=>{var S=s=>{try{a(t.next(s))}catch(o){l(o)}},f=s=>{try{a(t.throw(s))}catch(o){l(o)}},a=s=>s.done?m(s.value):Promise.resolve(s.value).then(S,f);a((t=t.apply(r,e)).next())});import{a as D}from"./Map-DaJJGl-W.js";import{PageBaseGroupNew as N,GPNReturnObj as _,GPNReturnType as y}from"./PageBaseGroupNew-C1f2Dqas.js";import h from"./DBAccess-Doz6vvk5.js";import"./Attrs-B3EJItRE.js";import"./EnumLab-ouq2Z18k.js";import"./entry/index-BSHCvnYS-1715227668914.js";import"./vue-BELWaG5H.js";import"./antd-CNeq-Lum.js";import"./Attr-5-n6SgZE.js";import"./Config-DX-PNn_l.js";import"./UAC-BLq0l7mQ.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-BCt6vpgE.js";import"./EnMapExt-DiN_7kQJ.js";import"./EntityMyPK-CjrjYcEL.js";import"./Entities-CcpKESzn.js";import"./EntityNoName-0NWMTgM7.js";import"./BSEntity-BjZ0MsOq.js";import"./Events-D9tOL1Ad.js";import"./Group-D-E0jV6Y.js";import"./Page-BJaEdL3h.js";import"./EnumLab-mdeofZu2.js";class Q extends N{constructor(){super("GPN_ImpDtlAttrs");p(this,"Imp",`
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
`);this.PageTitle="导入实体字段"}Init(){this.AddGroup("A","导入实体字段"),this.AddBlank("Imp","准备",this.Imp),this.SelectItemsByList("Imp.SelectDtl","选择从表",this.Imp_SelectDtl,!1,"SELECT No,Name FROM Sys_MapDtl "),this.SelectItemsByList("Imp.SelectDtl.SelectFields","选择字段",this.Imp_SelectDtl_SelectFields,!0,this.GenerTableFields)}GenerTableFields(){return n(this,null,function*(){const m=`SELECT MyPK as No, Name FROM Sys_MapAttr WHERE FK_MapData='${this.RequestVal("tb1","Imp.SelectDtl")}' `,l=yield h.RunSQLReturnTable(m);return JSON.stringify(l)})}GenerSorts(){return n(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,m,l,S,f){return n(this,null,function*(){if(t==="Imp.SelectDtl.SelectFields"){const a=this.PKVal,s=l.split(",");let o="";const i=new D;for(let c=0;c<s.length;c++){const d=s[c];if(i.MyPK=d,yield i.Retrieve(),i.MyPK=a+"_"+i.Key,(yield i.IsExits())==!0){o+=`@字段: ${d} - ${i.Name} 已经存在.`;continue}i.FK_MapData=a,yield i.Insert(),o+=`@字段: ${d} - ${i.Name} 成功导入...`}return new _(y.Message,o)}})}}export{Q as GPN_ImpDtlAttrs};
