var d=Object.defineProperty;var l=(o,i,t)=>i in o?d(o,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[i]=t;var e=(o,i,t)=>(l(o,typeof i!="symbol"?i+"":i,t),t);var n=(o,i,t)=>new Promise((p,m)=>{var h=r=>{try{s(t.next(r))}catch(a){m(a)}},c=r=>{try{s(t.throw(r))}catch(a){m(a)}},s=r=>r.done?p(r.value):Promise.resolve(r.value).then(h,c);s((t=t.apply(o,i)).next())});import{b as E,a as D}from"./MapExt-DHy7bX1T.js";import{PageBaseGroupEdit as f}from"./PageBaseGroupEdit-B6J7GWKq.js";import"./UAC-CJnUDkUl.js";import"./entry/index-BPOj_xeY-1710129341684.js";import"./vue-B0MSvQD-.js";import"./antd-VpienqVS.js";import"./Map-CLwG4W0y.js";import"./Attrs-dcm49MEw.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-C5GXGwio.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-8n-EjYlj.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-pupUsr-v.js";import"./RefMethod-CMdZNb9i.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-CR_tcwpR.js";import"./EnMapExt-MUEw1q_z.js";import"./EntityMyPK-BnqUziEV.js";import"./Entities-DavnJT3l.js";import"./MapAttr-BjRgq8GX.js";import"./Events-BFY56zvK.js";import"./SFTable-CcWQpMtW.js";import"./EntityNoName-EBlid65I.js";import"./SFDBSrc-iKD5cDmp.js";import"./BSEntity-BTZV6UXd.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-VNcEBa-D.js";import"./Help-B-ydULcp.js";class X extends f{constructor(){super("GPE_QRCode");e(this,"Desc0",`
  #### 帮助
   - 禁用：不使用扫码录入。
   - 二维码：适用于移动端，扫二维码获得一些信息，进行一些操作。
   - 条码：适用于移动端，扫条码获得一些信息，进行一些操作。
  #### 场景
   - 利用扫描枪或手机扫描功能，把带有识别码的物品信息录入到系统中。
   - 比如：维修工具归还流程中，当工具归还时，可以利用外置扫描枪，扫描工具上的识别码（二维码或条码）。
   - 把工具的编号，名称等信息自动录入到流程表单中。
   
  

  `);e(this,"Desc1",`
  #### 帮助
   - 用户向通过扫描二维码之后获得一些信息，进行一些操作。
   - 我们把这个场景叫做二维码，扫描。
  `);e(this,"Desc2",`
  #### 帮助
   - 适用于移动端，扫条码获得一些信息，进行一些操作
  `);this.PageTitle="扫码录入"}Init(){return n(this,null,function*(){this.entity=new E,this.KeyOfEn=D.DoWay,yield this.entity.InitDataForMapAttr("QRCode",this.GetRequestVal("PKVal")),this.AddGroup("A","扫码录入"),this.Blank("0","禁用",this.Desc0),this.Blank("1","二维码",this.Desc1),this.Blank("2","条码",this.Desc2)})}AfterSave(t,p){if(t==p)throw new Error("Method not implemented.")}BtnClick(t,p,m){if(t==p||t===m)throw new Error("Method not implemented.")}}export{X as GPE_QRCode};
