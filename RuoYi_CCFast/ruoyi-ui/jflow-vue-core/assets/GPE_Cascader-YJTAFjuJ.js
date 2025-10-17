var d=Object.defineProperty;var f=(r,s,t)=>s in r?d(r,s,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[s]=t;var m=(r,s,t)=>f(r,typeof s!="symbol"?s+"":s,t);var l=(r,s,t)=>new Promise((o,a)=>{var e=i=>{try{c(t.next(i))}catch(p){a(p)}},n=i=>{try{c(t.throw(i))}catch(p){a(p)}},c=i=>i.done?o(i.value):Promise.resolve(i.value).then(e,n);c((t=t.apply(r,s)).next())});import{M as h}from"./MapExt-DR-5zjIF.js";import{TBCascader as y}from"./TBCascader-DN1w4K70.js";import{PageBaseGroupEdit as u}from"./PageBaseGroupEdit-5yzN1rmM.js";import{bf as C,p as P,G as E,i as w}from"./entry/index-DH2PiaXz-1760670841976.js";import"./Help-D0bDMZWg.js";import"./vue-BLfRiYCM.js";import"./antd-C5ejuQXR.js";class N extends u{constructor(){super("GPE_Cascader");m(this,"Desc0",` 
  #### 帮助
  - 用于解决三级级联的关系选择,比如：省份、城市、区县
  - 也可以采用级联的模式.
  - 系统的存储类似于pop的有两个字段，一个字段abc, 影子字段abcT。
  - 字段：abc存储的是编号，格式为: 37-29-23 
  - 字段: abcT存储的是名称，格式为: 山东省-菏泽市-定陶区.  这个字段是隐藏字段,由系统自动增加上的.
  #### 效果图
  - ![级联选择器:效果图.](./resource/WF/CCForm/Cascader.png "级联选择器")
  
   `);this.PageTitle="级联选择器"}Init(){return l(this,null,function*(){this.entity=new h,this.KeyOfEn="DoWay",yield this.entity.InitDataForMapAttr("Cascader",this.GetRequestVal("PKVal"),"None"),this.AddGroup("A","级联选择器"),this.Blank("None","不启用",this.Desc0),this.AddEntity("Cascader3","启用3级级联",new y,this.Desc0),this.Btns=[{pageNo:"Cascader3",list:["填充"]}]})}AfterSave(t,o){return l(this,null,function*(){if(t!="None"){let a=this.GetRequestVal("PKVal");a.endsWith("_Cascader")&&(a=a.replace("_Cascader",""));const e=new C,n=a;e.setPKVal(a+"T"),(yield e.RetrieveFromDBSources())==0&&(e.setPKVal(n),yield e.RetrieveFromDBSources(),e.MyPK=e.MyPK+"T",e.KeyOfEn=e.KeyOfEn+"T",e.Name=e.Name+"T",e.UIVisible=!1,e.UIIsEnable=!1,yield e.Insert())}if(t==o)throw new Error("Method not implemented.")})}BtnClick(t,o,a){var e;if(a==="落值填充"||a==="填充"){const n=P.UrlEn("TS.MapExt.FullData",(e=this.entity)==null?void 0:e.MyPK);return new E(w.OpenUrlByDrawer75,n)}}}export{N as GPE_Cascader};
