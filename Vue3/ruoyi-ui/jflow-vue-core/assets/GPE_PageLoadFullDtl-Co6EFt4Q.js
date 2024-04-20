var h=Object.defineProperty;var E=(o,i,t)=>i in o?h(o,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[i]=t;var m=(o,i,t)=>(E(o,typeof i!="symbol"?i+"":i,t),t);var l=(o,i,t)=>new Promise((s,r)=>{var n=e=>{try{p(t.next(e))}catch(a){r(a)}},D=e=>{try{p(t.throw(e))}catch(a){r(a)}},p=e=>e.done?s(e.value):Promise.resolve(e.value).then(n,D);p((t=t.apply(o,i)).next())});import{f as c,e as d}from"./Map-C1mETfYf.js";import{PageBaseGroupEdit as u}from"./PageBaseGroupEdit-DjsqPrtQ.js";import{PageLoadFull as P}from"./PageLoadFull-BktQwDv6.js";import"./Attrs-CcdPU7qp.js";import"./EnumLab-DyYKi7wT.js";import"./entry/index-Dg1RUsML-1713602805609.js";import"./vue-D_JyjWda.js";import"./antd-CCCkxUT9.js";import"./Attr-FvxxhqPB.js";import"./Config-DX-PNn_l.js";import"./UAC-CtO-Z2jb.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-DLF_axCP.js";import"./EnMapExt-D6goHrh-.js";import"./EntityMyPK-CJBtjYGl.js";import"./Entities-Cernt-Oe.js";import"./EntityNoName-B1jB5WXN.js";import"./BSEntity-BTaLRCNS.js";import"./Events-D9tOL1Ad.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";class v extends u{constructor(){super("GPE_PageLoadFullDtl");m(this,"Desc0",`

  #### 帮助
   - 不设置(默认)：不对从表数据进行填充。
   - 设置从表填充：返回一个数据源，该数据源的列，需要与从表的列匹配，对于匹配上的数据自动填充。
  
  `);m(this,"Desc1",`
  #### 帮助
   - 填充从表的SQL。
   - 返回一个数据源，该数据源的列，需要与从表的列匹配，对于匹配上的数据自动填充。
   - 实例:SELECT * FROM Demo_Resume WHERE RefPK='@Key'
   - @Key 是系统约定的标记，就是选择的编号或者ID。
   - 这个数据源就会清空的方式复制到从表里面去。
  `);this.PageTitle="装载填充从表"}Init(){return l(this,null,function*(){this.entity=new c,this.KeyOfEn=d.DoWay,yield this.entity.InitDataForMapAttr("PageLoadFullDtl",this.GetRequestVal("PKVal")),this.AddGroup("A","装载填充"),this.Blank("0","不设置(默认)",this.Desc0),this.AddEntity("1","按SQL填充",new P,this.Desc1),this.Blank("2","按查询填充",this.Desc0)})}BtnClick(t,s,r){}AfterSave(t){}}export{v as GPE_PageLoadFullDtl};
