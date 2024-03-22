var h=Object.defineProperty;var E=(o,i,t)=>i in o?h(o,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[i]=t;var a=(o,i,t)=>(E(o,typeof i!="symbol"?i+"":i,t),t);var l=(o,i,t)=>new Promise((s,p)=>{var n=r=>{try{m(t.next(r))}catch(e){p(e)}},D=r=>{try{m(t.throw(r))}catch(e){p(e)}},m=r=>r.done?s(r.value):Promise.resolve(r.value).then(n,D);m((t=t.apply(o,i)).next())});import{b as c,a as d}from"./MapExt-lF73L-GZ.js";import{PageBaseGroupEdit as u}from"./PageBaseGroupEdit-BS6iQcqG.js";import{PageLoadFull as P}from"./PageLoadFull-CqUSllW9.js";import"./UAC-CQQW0w-B.js";import"./entry/index-B8LV66Yq-1711106914228.js";import"./vue-DQhlw3Fp.js";import"./antd-bxgYqXvL.js";import"./Map-B3DQZdLL.js";import"./Attrs-BA5LgYJz.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DAH1XG6G.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-BIkSBShB.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-DeGrIgTa.js";import"./RefMethod-pkK99_Sa.js";import"./Config-B_WBn3-T.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Cc8NRwXN.js";import"./EnMapExt-25wET449.js";import"./EntityMyPK-mZ7_lwI_.js";import"./Entities-B_wY8bsy.js";import"./MapAttr-D95kUl-i.js";import"./Events-BFY56zvK.js";import"./SFTable-C-uGSGg9.js";import"./EntityNoName-BfU375Wb.js";import"./SFDBSrc-DogFmeGs.js";import"./BSEntity-NhA5yziU.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-VNcEBa-D.js";import"./Help-B-ydULcp.js";class $ extends u{constructor(){super("GPE_PageLoadFullDtl");a(this,"Desc0",`

  #### 帮助
   - 不设置(默认)：不对从表数据进行填充。
   - 设置从表填充：返回一个数据源，该数据源的列，需要与从表的列匹配，对于匹配上的数据自动填充。
  
  `);a(this,"Desc1",`
  #### 帮助
   - 填充从表的SQL。
   - 返回一个数据源，该数据源的列，需要与从表的列匹配，对于匹配上的数据自动填充。
   - 实例:SELECT * FROM Demo_Resume WHERE RefPK='@Key'
   - @Key 是系统约定的标记，就是选择的编号或者ID。
   - 这个数据源就会清空的方式复制到从表里面去。
  `);this.PageTitle="装载填充从表"}Init(){return l(this,null,function*(){this.entity=new c,this.KeyOfEn=d.DoWay,yield this.entity.InitDataForMapAttr("PageLoadFullDtl",this.GetRequestVal("PKVal")),this.AddGroup("A","装载填充"),this.Blank("0","不设置(默认)",this.Desc0),this.AddEntity("1","按SQL填充",new P,this.Desc1),this.Blank("2","按查询填充",this.Desc0)})}BtnClick(t,s,p){}AfterSave(t){}}export{$ as GPE_PageLoadFullDtl};
