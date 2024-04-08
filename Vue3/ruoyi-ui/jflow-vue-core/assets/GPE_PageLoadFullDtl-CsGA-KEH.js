var h=Object.defineProperty;var E=(o,i,t)=>i in o?h(o,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[i]=t;var a=(o,i,t)=>(E(o,typeof i!="symbol"?i+"":i,t),t);var l=(o,i,t)=>new Promise((s,p)=>{var n=r=>{try{m(t.next(r))}catch(e){p(e)}},D=r=>{try{m(t.throw(r))}catch(e){p(e)}},m=r=>r.done?s(r.value):Promise.resolve(r.value).then(n,D);m((t=t.apply(o,i)).next())});import{b as c,a as d}from"./MapExt-B0932w4C.js";import{PageBaseGroupEdit as u}from"./PageBaseGroupEdit-DgcXJ_Ar.js";import{PageLoadFull as P}from"./PageLoadFull-DUkC5kdO.js";import"./UAC-BKWMK1_Q.js";import"./entry/index-C7Nxf_nc-1712545174056.js";import"./vue-D_JyjWda.js";import"./antd-DOCjsV4W.js";import"./Map-CxAiKTAd.js";import"./Attrs-DwYWfaos.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DLHOqlKk.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-CB2hVmIm.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-C9c3Ls-H.js";import"./RefMethod-DV_grMzs.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-fotiapvE.js";import"./EnMapExt-_2iDRNkm.js";import"./EntityMyPK-DjObvKaj.js";import"./Entities-CWTuYybL.js";import"./MapAttr-By9RhnnK.js";import"./Events-D9tOL1Ad.js";import"./SFTable-5u9VD-RD.js";import"./EntityNoName-BQlRc5nK.js";import"./SFDBSrc-CDcY4riA.js";import"./BSEntity-CrY6xuqO.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";class $ extends u{constructor(){super("GPE_PageLoadFullDtl");a(this,"Desc0",`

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
