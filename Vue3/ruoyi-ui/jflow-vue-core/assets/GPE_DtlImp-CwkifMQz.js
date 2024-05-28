var D=Object.defineProperty;var d=(i,e,t)=>e in i?D(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var o=(i,e,t)=>(d(i,typeof e!="symbol"?e+"":e,t),t);var h=(i,e,t)=>new Promise((p,s)=>{var r=a=>{try{m(t.next(a))}catch(l){s(l)}},n=a=>{try{m(t.throw(a))}catch(l){s(l)}},m=a=>a.done?p(a.value):Promise.resolve(a.value).then(r,n);m((t=t.apply(i,e)).next())});import{aU as c,aT as f}from"./entry/index-BMprQAxk-1716860382361.js";import{DtlImpEn1 as E}from"./DtlImpEn1-BimvvLij.js";import{DtlImpEn3 as x}from"./DtlImpEn3-CUiIDk9F.js";import{DtlImpEn4 as y}from"./DtlImpEn4-DmqFuZ1t.js";import{PageBaseGroupEdit as I}from"./PageBaseGroupEdit-2OXnnMC6.js";import"./vue-BELWaG5H.js";import"./antd-Bp9C0Vyj.js";import"./Help-B-ydULcp.js";class k extends I{constructor(){super("GPE_DtlImp");o(this,"Desc4",`
  #### 帮助
   - 制作 excel模板, 放入到: \\DataUser\\TempleteOfImp\\从表ID.xls
   - 在excel模板中填写数据
   - 执行导入
  `);o(this,"Desc",`
  #### 帮助
   - 制作 excel模板, 放入到: \\DataUser\\TempleteOfImp\\从表ID.xls
   - 在excel模板中填写数据
   - 执行导入
  `);this.PageTitle="从表导入"}Init(){this.entity=new c,this.KeyOfEn=f.DoWay,this.AddGroup("A","从表导入模式"),this.Blank("0","无,不设置(默认)","不设置导入."),this.AddEntity("1","表格查询(简单模式-SQL)",new E,this.HelpUn),this.AddEntity("4","表格查询(简单模式-配置查询)",new y,this.Desc4),this.AddEntity("3","表格查询模式（高级）",new x,this.HelpUn),this.Blank("2","Excel文件模式",this.Desc),this.AddGroup("B","相关功能")}AfterSave(t,p){return h(this,null,function*(){const s=new c,r=this.params.RefPKVal,n=this.params.RefPKVal+this.params.suffix;s.setPKVal(n),yield s.Retrieve(),s.SetValByKey("FK_MapData",r),s.DirectUpdate()})}BtnClick(t,p,s){if(t==p||t===s)throw new Error("Method not implemented.")}}export{k as GPE_DtlImp};
