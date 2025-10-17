var h=Object.defineProperty;var D=(r,e,t)=>e in r?h(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var l=(r,e,t)=>D(r,typeof e!="symbol"?e+"":e,t);var u=(r,e,t)=>new Promise((m,i)=>{var n=s=>{try{o(t.next(s))}catch(p){i(p)}},a=s=>{try{o(t.throw(s))}catch(p){i(p)}},o=s=>s.done?m(s.value):Promise.resolve(s.value).then(n,a);o((t=t.apply(r,e)).next())});import{PageBaseGroupEdit as d}from"./PageBaseGroupEdit-5yzN1rmM.js";import{M as x,a as I}from"./MapExt-DR-5zjIF.js";import{p as E,G as y,i as c}from"./entry/index-DH2PiaXz-1760670841976.js";import{EnumHidItem as f}from"./EnumHidItem-DXFKCiiw.js";import"./Help-D0bDMZWg.js";import"./vue-BLfRiYCM.js";import"./antd-C5ejuQXR.js";class K extends d{constructor(){super("GPE_EnumHidItems");l(this,"Desc0",`
  #### 帮助
  - 禁用：不启用.
  `);l(this,"Desc1",`
  #### 说明
   - 设置格式
   - @0=1,2,3
   - @1=4,5
   - 标识当选项是0的时候,枚举值隐藏1,2,3 当选项=1的时候，隐藏4,5.
   #### 枚举值
   - 请打开枚举库查看, 对应的IntKey.
   - 也可以通过,select * from sys_enum WHERE EnumKey='xxxxx' 查看 枚举的键值.
  `);this.PageTitle="点击事件隐藏选项"}AfterSave(t,m){}BtnClick(t,m,i){var n;if(i=="字典维护"){const a=E.UrlSearch("TS.FrmUI.SFTable");return new y(c.OpenUrlByDrawer75,a)}if(i==="落值填充"||i==="填充"){const a=E.UrlEn("TS.MapExt.FullData",(n=this.entity)==null?void 0:n.MyPK);return new y(c.OpenUrlByDrawer75,a)}}Init(){return u(this,null,function*(){this.entity=new x,this.KeyOfEn=I.DoWay,yield this.entity.InitDataForMapAttr("EnumHidItems",this.GetRequestVal("PKVal")),this.AddGroup("A","点击事件隐藏选项"),this.Blank("0","禁用",this.Desc0),this.AddEntity("1","启用",new f,this.Desc1)})}}export{K as GPE_EnumHidItems};
