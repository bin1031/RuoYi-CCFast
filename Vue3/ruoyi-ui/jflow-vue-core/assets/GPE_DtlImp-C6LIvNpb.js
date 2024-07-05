var h=Object.defineProperty;var d=(a,e,t)=>e in a?h(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var p=(a,e,t)=>d(a,typeof e!="symbol"?e+"":e,t);var c=(a,e,t)=>new Promise((r,s)=>{var m=i=>{try{o(t.next(i))}catch(l){s(l)}},n=i=>{try{o(t.throw(i))}catch(l){s(l)}},o=i=>i.done?r(i.value):Promise.resolve(i.value).then(m,n);o((t=t.apply(a,e)).next())});import{aV as D,aU as f}from"./entry/index-Q52-NmJg-1720170390331.js";import{DtlImpEn1 as E}from"./DtlImpEn1-ARz62nBe.js";import{DtlImpEn3 as x}from"./DtlImpEn3-CQlqXwPO.js";import{PageBaseGroupEdit as y}from"./PageBaseGroupEdit-Ck8jgEW6.js";import"./vue-C-gSZsqJ.js";import"./antd-ByTyTWuI.js";import"./Help-D0bDMZWg.js";class w extends y{constructor(){super("GPE_DtlImp");p(this,"Desc1",`
  #### 帮助
  - 按照要求配置数据源.
  - 在从表上显示导入功能,如下图:
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapDtl/EditModel/Card1.png "表格模式")

  
  `);p(this,"Desc2",`
  #### 帮助
   - 制作 excel模板, 放入到: \\DataUser\\TempleteOfImp\\从表ID.xls
   - 在excel模板中填写数据.
   - 执行导入
  `);p(this,"Desc3",`
  #### 表格查询(简单模式-SQL)
   - 按照要求配置数据源.
   - 在从表上显示导入功能,如下图:
   - 
  `);this.PageTitle="从表导入"}Init(){this.entity=new D,this.KeyOfEn=f.DoWay,this.AddGroup("A","从表导入模式"),this.Blank("0","无,不设置(默认)","不设置导入."),this.AddEntity("1","表格查询(简单模式-SQL)",new E,this.Desc1),this.AddEntity("3","表格查询模式（高级）",new x,this.Desc3),this.Blank("2","Excel文件模式",this.Desc2)}AfterSave(t,r){return c(this,null,function*(){const s=new D,m=this.params.RefPKVal,n=this.params.RefPKVal+this.params.suffix;s.setPKVal(n),yield s.Retrieve(),s.SetValByKey("FK_MapData",m),s.DirectUpdate()})}BtnClick(t,r,s){}}export{w as GPE_DtlImp};
