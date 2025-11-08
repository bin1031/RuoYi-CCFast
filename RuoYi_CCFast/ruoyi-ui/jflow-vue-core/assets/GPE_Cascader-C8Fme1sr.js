var d=Object.defineProperty;var h=(r,s,t)=>s in r?d(r,s,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[s]=t;var m=(r,s,t)=>h(r,typeof s!="symbol"?s+"":s,t);var p=(r,s,t)=>new Promise((o,a)=>{var e=i=>{try{c(t.next(i))}catch(l){a(l)}},n=i=>{try{c(t.throw(i))}catch(l){a(l)}},c=i=>i.done?o(i.value):Promise.resolve(i.value).then(e,n);c((t=t.apply(r,s)).next())});import{M as y}from"./MapExt-CwK-eRK4.js";import{TBCascader as f}from"./TBCascader-Bf6L39g5.js";import{PageBaseGroupEdit as u}from"./PageBaseGroupEdit-BVt_K_J6.js";import{bc as C,t as P,G as E,k as w}from"./entry/index-HS4fR-_V-1762592299580.js";import"./Help-D0bDMZWg.js";import"./vue-DTi-L95t.js";import"./antd-DI4oMVqw.js";class N extends u{constructor(){super("GPE_Cascader");m(this,"Desc0",` 
  #### 帮助
  - 用于解决三级级联的关系选择,比如：省份、城市、区县
  - 也可以采用级联的模式.
  - 系统的存储类似于pop的有两个字段，一个字段abc, 影子字段abcT。
  - 字段：abc存储的是编号，格式为: 37-29-23 
  - 字段: abcT存储的是名称，格式为: 山东省-菏泽市-定陶区.  这个字段是隐藏字段,由系统自动增加上的.
  #### 效果图
  - ![级联选择器:效果图.](./resource/WF/CCForm/Cascader.png "级联选择器")
  
   `);this.PageTitle="级联选择器"}Init(){return p(this,null,function*(){this.entity=new y,this.KeyOfEn="DoWay",yield this.entity.InitDataForMapAttr("Cascader",this.GetRequestVal("PKVal"),"None"),this.AddGroup("A","级联选择器"),this.Blank("None","不启用",this.Desc0),this.AddEntity("Cascader3","启用3级级联",new f,this.Desc0),this.Btns=[{pageNo:"Cascader3",list:["填充"]}]})}AfterSave(t,o){return p(this,null,function*(){if(t!="None"){let a=this.GetRequestVal("PKVal");a.endsWith("_Cascader")&&(a=a.replace("_Cascader",""));const e=new C,n=a;e.setPKVal(a+"T"),(yield e.RetrieveFromDBSources())==0&&(e.setPKVal(n),yield e.RetrieveFromDBSources(),e.MyPK=e.MyPK+"T",e.KeyOfEn=e.KeyOfEn+"T",e.Name=e.Name+"T",e.UIVisible=!1,e.UIIsEnable=!1,yield e.Insert())}if(t==o)throw new Error("Method not implemented.")})}BtnClick(t,o,a){var e;if(a==="落值填充"||a==="填充"){const n=P.UrlEn("TS.MapExt.FullData",(e=this.entity)==null?void 0:e.MyPK);return new E(w.OpenUrlByDrawer75,n)}}}export{N as GPE_Cascader};
