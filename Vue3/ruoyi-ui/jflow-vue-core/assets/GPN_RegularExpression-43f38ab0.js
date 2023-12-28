var D=Object.defineProperty;var d=(r,a,e)=>a in r?D(r,a,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[a]=e;var n=(r,a,e)=>(d(r,typeof a!="symbol"?a+"":a,e),e);var g=(r,a,e)=>new Promise((s,i)=>{var m=t=>{try{p(e.next(t))}catch(o){i(o)}},c=t=>{try{p(e.throw(t))}catch(o){i(o)}},p=t=>t.done?s(t.value):Promise.resolve(t.value).then(m,c);p((e=e.apply(r,a)).next())});import{a as y,M as E}from"./MapExt-1de51b77.js";import{PageBaseGroupEdit as h}from"./PageBaseGroupEdit-287607fe.js";import"./index-68beeb37.js";import"./MapAttr-b9cf931d.js";import"./Events-141c34ea.js";import"./SFTable-39daafd0.js";import"./SFDBSrc-b5a81cac.js";import"./BSEntity-04e1e554.js";class B extends h{constructor(){super("GPN_RegularExpression");n(this,"Desc1",`
  #### 帮助
  - 应用场景：在请假单中，根据请假日期从，请假日期到的差值，自动计算请假天数。

  #### 配置图例1
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/ReqDays/Img/ReqDaysBiaodan.png "屏幕截图.png") 
  - 配置图例2
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/ReqDays/Img/ReqDaysBiaodan2.png "屏幕截图.png") 

  #### 运行图例
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/ReqDays/Img/ReqDaysYanshi.png "屏幕截图.png") 
  `);n(this,"Desc2",`
  #### 帮助
   - 对两个日期求差，日期1-日期2= 天数.
   - 得出的值是一个整形的数值。
  #### 应用场景
   - 根据请假日期从，请假日期到自动计算请假天数.
  #### 效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/ReqDays/Img/ReqDaysYanshi.png "屏幕截图.png") 
  
  `);this.PageTitle="正则表达式"}BtnClick(e,s,i){throw new Error("Method not implemented.{pageID}")}Init(){this.entity=new y,this.KeyOfEn=E.DoWay,this.AddGroup("A","正则表达式"),this.Blank("0","不启用",this.Desc2)}AfterSave(e,s){return g(this,null,function*(){})}}export{B as GPN_RegularExpression};
