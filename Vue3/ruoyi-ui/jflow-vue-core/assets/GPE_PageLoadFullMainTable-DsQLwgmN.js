var d=Object.defineProperty;var h=(a,i,t)=>i in a?d(a,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[i]=t;var m=(a,i,t)=>(h(a,typeof i!="symbol"?i+"":i,t),t);var l=(a,i,t)=>new Promise((s,e)=>{var n=o=>{try{r(t.next(o))}catch(p){e(p)}},E=o=>{try{r(t.throw(o))}catch(p){e(p)}},r=o=>o.done?s(o.value):Promise.resolve(o.value).then(n,E);r((t=t.apply(a,i)).next())});import{f as c,e as u}from"./Map-DaJJGl-W.js";import{PageLoadFull as g}from"./PageLoadFull-DhRoZ0Uv.js";import{PageBaseGroupEdit as P}from"./PageBaseGroupEdit-Bitqs7Cb.js";import"./Attrs-B3EJItRE.js";import"./EnumLab-ouq2Z18k.js";import"./entry/index-BSHCvnYS-1715227668914.js";import"./vue-BELWaG5H.js";import"./antd-CNeq-Lum.js";import"./Attr-5-n6SgZE.js";import"./Config-DX-PNn_l.js";import"./UAC-BLq0l7mQ.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-BCt6vpgE.js";import"./EnMapExt-DiN_7kQJ.js";import"./EntityMyPK-CjrjYcEL.js";import"./Entities-CcpKESzn.js";import"./EntityNoName-0NWMTgM7.js";import"./BSEntity-BjZ0MsOq.js";import"./Events-D9tOL1Ad.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-BJaEdL3h.js";import"./Help-B-ydULcp.js";class U extends P{constructor(){super("GPE_PageLoadFullMainTable");m(this,"Desc0",`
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
  `);m(this,"Desc1",`
  #### 帮助
   - 请点击【编辑】按钮执行编辑填充主表数据信息.
   - 填写格式，点击字段icon帮助.
  `);this.PageTitle="装载填充"}Init(){return l(this,null,function*(){this.entity=new c,this.KeyOfEn=u.DoWay,yield this.entity.InitDataForMapAttr("PageLoadFullMainTable",this.GetRequestVal("PKVal")),this.AddGroup("A","装载填充"),this.Blank("0","不设置",this.Desc0),this.AddEntity("1","按照SQL填充",new g,this.Desc1),this.Blank("2","按照查询填充",this.HelpUn)})}BtnClick(t,s,e){}AfterSave(t){}}export{U as GPE_PageLoadFullMainTable};
