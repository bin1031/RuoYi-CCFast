var o=Object.defineProperty;var r=(a,t,e)=>t in a?o(a,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[t]=e;var i=(a,t,e)=>(r(a,typeof t!="symbol"?t+"":t,e),e);import{a as s,M as p}from"./MapExt-1de51b77.js";import{PageLoadFull as l}from"./PageLoadFull-45db9699.js";import{PageBaseGroupEdit as m}from"./PageBaseGroupEdit-287607fe.js";import"./index-68beeb37.js";import"./MapAttr-b9cf931d.js";import"./Events-141c34ea.js";import"./SFTable-39daafd0.js";import"./SFDBSrc-b5a81cac.js";import"./BSEntity-04e1e554.js";class b extends m{constructor(){super("GPE_PageLoadFullMainTable");i(this,"Desc0",`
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
  `);i(this,"Desc1",`
  #### 帮助
   - 请点击【编辑】按钮执行编辑填充主表数据信息.
   - 填写格式，点击字段icon帮助.
  `);this.PageTitle="装载填充"}Init(){this.entity=new s,this.KeyOfEn=p.DoWay,this.AddGroup("A","装载填充"),this.Blank("0","不设置",this.Desc0),this.AddEntity("1","主表填充",new l,this.Desc1)}BtnClick(e,n,E){}AfterSave(e){}}export{b as GPE_PageLoadFullMainTable};
