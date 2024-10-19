var h=Object.defineProperty;var d=(s,e,t)=>e in s?h(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var r=(s,e,t)=>d(s,typeof e!="symbol"?e+"":e,t);var D=(s,e,t)=>new Promise((p,i)=>{var m=a=>{try{n(t.next(a))}catch(l){i(l)}},o=a=>{try{n(t.throw(a))}catch(l){i(l)}},n=a=>a.done?p(a.value):Promise.resolve(a.value).then(m,o);n((t=t.apply(s,e)).next())});import{b as c,a as E}from"./MapExt-B3C3Ytlo.js";import{DtlImpEn1 as f}from"./DtlImpEn1-BtIv-ytX.js";import{DtlImpEn3 as I}from"./DtlImpEn3-t1KLByre.js";import{DtlTreeEns as g}from"./DtlTreeEns-BuDE6zI5.js";import{PageBaseGroupEdit as u}from"./PageBaseGroupEdit-CeqWY_eH.js";import"./entry/index-DP0_HBWS-1729348513419.js";import"./vue-DGeTOT5N.js";import"./antd-DTUppLOT.js";import"./MapAttr-D0muQFTf.js";import"./Events-D9tOL1Ad.js";import"./SFTable-CDCitgij.js";import"./SFDBSrc-BKUggsgR.js";import"./Help-D0bDMZWg.js";class v extends u{constructor(){super("GPE_DtlImp");r(this,"help5",`
  #### 帮助
  - 对于比较复杂的导入，系统满足不了，需要个性化实现,就使用该模式.
  - 系统提供一个Demo,请参考/DataUser/DtlImpDemo.vue
  - 如何使用参考Demo.
  `);r(this,"Desc1",`
  #### 帮助
  - 按照要求配置数据源.
  - 在从表上显示导入功能,如下图:
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapDtl/EditModel/Card1.png "表格模式")

  #### 说明
   - 系统首先检查数据是否正确，如果有非法的数据，系统就会 0 导入.
   #### 检查内容：
    1. 数值类型的字段是否为空合法.
    1. 日期字段格式是否合理. 
    1. 枚举字段是否完整,比如：性别字段，枚举是男,女. 
    1. 外键字段(外部数据源)是否符合要求. 
    
  `);r(this,"Desc2",`
  #### 帮助
   - 制作 excel模板, 放入到: \\DataUser\\TempleteOfImp\\从表ID.xls
   - 在excel模板中填写数据.
   - 执行导入
   #### 说明
   - 系统首先检查数据是否正确，如果有非法的数据，系统就会 0 导入.
   #### 检查内容：
    1. 数值类型的字段是否为空合法.
    1. 日期字段格式是否合理. 
    1. 枚举字段是否完整,比如：性别字段，枚举是男,女. 
    1. 外键字段(外部数据源)是否符合要求. 

  `);r(this,"Desc3",`
  #### 表格查询(简单模式-SQL)
   - 按照要求配置数据源.
   - 在从表上显示导入功能,如下图:
   #### 说明
   - 系统首先检查数据是否正确，如果有非法的数据，系统就会 0 导入.
   #### 检查内容：
    1. 数值类型的字段是否为空合法.
    1. 日期字段格式是否合理. 
    1. 枚举字段是否完整,比如：性别字段，枚举是男,女. 
    1. 外键字段(外部数据源)是否符合要求. 
    
  `);this.PageTitle="从表导入"}Init(){this.entity=new c,this.KeyOfEn=E.DoWay,this.AddGroup("A","从表导入模式"),this.Blank("0","无,不设置(默认)","不设置导入."),this.AddEntity("1","表格查询(简单模式-SQL)",new f,this.Desc1),this.AddEntity("3","表格查询模式（高级）",new I,this.Desc3),this.AddEntity("4","左树右表(TreeEns)",new g,this.Desc3),this.AddGroup("B","自定义模式"),this.SingleTB("5","自定义url模式","Tag1",this.help5,"请输入URL:比如/src/DataUser/DtlImpDemo.vue")}AfterSave(t,p){return D(this,null,function*(){const i=new c,m=this.params.RefPKVal,o=this.params.RefPKVal+this.params.suffix;i.setPKVal(o),yield i.Retrieve(),i.SetValByKey("FK_MapData",m),i.DirectUpdate()})}BtnClick(t,p,i){}}export{v as GPE_DtlImp};
