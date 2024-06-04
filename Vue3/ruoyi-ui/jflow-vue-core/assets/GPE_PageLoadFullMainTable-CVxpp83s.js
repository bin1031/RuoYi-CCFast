var h=Object.defineProperty;var m=(e,a,t)=>a in e?h(e,a,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[a]=t;var r=(e,a,t)=>(m(e,typeof a!="symbol"?a+"":a,t),t);var p=(e,a,t)=>new Promise((n,s)=>{var E=i=>{try{l(t.next(i))}catch(o){s(o)}},d=i=>{try{l(t.throw(i))}catch(o){s(o)}},l=i=>i.done?n(i.value):Promise.resolve(i.value).then(E,d);l((t=t.apply(e,a)).next())});import{aU as c,aT as u}from"./entry/index-DWGGoYRS-1717460562400.js";import{PageLoadFull as g}from"./PageLoadFull-C6PhwjPQ.js";import{PageBaseGroupEdit as P}from"./PageBaseGroupEdit-CpQYhv2v.js";import"./vue-BELWaG5H.js";import"./antd-CAq2h-hM.js";import"./Help-B-ydULcp.js";class L extends P{constructor(){super("GPE_PageLoadFullMainTable");r(this,"Desc0",`
  #### 帮助
   - 定义:当表单加载的时，给当前表单一些数据填充到控件上，我们称为装载填充.
   - 不设置(默认)：不对主表数据进行填充。
   - 一个表单的控件分为主表，从表、主表的下拉框框数据。
   #### 应用场景
   - 比如填写申请单的时候，需要把自己的地址、邮件、电话信息设置的表单上。
   - 格式: SELECT Email, Addr, Tel FROM MyTable WHERE EmpNo='@WebUer.No' 
   - 返回一行一列的数据，列名与字段名对应的上.
   #### 其他说明
   - 在2022年以前的版本，在一个表单属性上设置装载填充，填充主表数据，从表数据，下拉框数据。
   - 在vue3以后的版本，这些装载填充功能，分配到各个控件属性中了。
  `);r(this,"Desc1",`
  #### 帮助
   - 请点击【编辑】按钮执行编辑填充主表数据信息.
   - 填写格式，点击字段icon帮助.
  `);this.PageTitle="装载填充"}Init(){return p(this,null,function*(){this.entity=new c,this.KeyOfEn=u.DoWay,yield this.entity.InitDataForMapAttr("PageLoadFullMainTable",this.GetRequestVal("PKVal")),this.AddGroup("A","装载填充"),this.Blank("0","不设置",this.Desc0),this.AddEntity("1","按照SQL填充",new g,this.Desc1),this.Blank("2","按照查询填充",this.HelpUn)})}BtnClick(t,n,s){}AfterSave(t){}}export{L as GPE_PageLoadFullMainTable};
