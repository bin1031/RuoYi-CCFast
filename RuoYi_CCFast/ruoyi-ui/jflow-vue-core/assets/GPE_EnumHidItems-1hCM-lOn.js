var h=Object.defineProperty;var D=(r,e,t)=>e in r?h(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var l=(r,e,t)=>D(r,typeof e!="symbol"?e+"":e,t);var u=(r,e,t)=>new Promise((m,a)=>{var n=s=>{try{o(t.next(s))}catch(p){a(p)}},i=s=>{try{o(t.throw(s))}catch(p){a(p)}},o=s=>s.done?m(s.value):Promise.resolve(s.value).then(n,i);o((t=t.apply(r,e)).next())});import{PageBaseGroupEdit as d}from"./PageBaseGroupEdit-Cvrb-_w3.js";import{M as x,a as I}from"./MapExt-DWBaimOb.js";import{q as E,G as y,k as c}from"./entry/index-D6-ypoeZ-1757859415989.js";import{EnumHidItem as f}from"./EnumHidItem-DdVB2OV8.js";import"./Help-D0bDMZWg.js";import"./vue-Csu46N3s.js";import"./antd-Bb2oDYpU.js";class K extends d{constructor(){super("GPE_EnumHidItems");l(this,"Desc0",`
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
  `);this.PageTitle="点击事件隐藏选项"}AfterSave(t,m){}BtnClick(t,m,a){var n;if(a=="字典维护"){const i=E.UrlSearch("TS.FrmUI.SFTable");return new y(c.OpenUrlByDrawer75,i)}if(a==="落值填充"||a==="填充"){const i=E.UrlEn("TS.MapExt.FullData",(n=this.entity)==null?void 0:n.MyPK);return new y(c.OpenUrlByDrawer75,i)}}Init(){return u(this,null,function*(){this.entity=new x,this.KeyOfEn=I.DoWay,yield this.entity.InitDataForMapAttr("EnumHidItems",this.GetRequestVal("PKVal")),this.AddGroup("A","点击事件隐藏选项"),this.Blank("0","禁用",this.Desc0),this.AddEntity("1","启用",new f,this.Desc1)})}}export{K as GPE_EnumHidItems};
