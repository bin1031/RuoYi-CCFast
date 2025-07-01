var D=Object.defineProperty;var d=(r,a,e)=>a in r?D(r,a,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[a]=e;var o=(r,a,e)=>d(r,typeof a!="symbol"?a+"":a,e);var g=(r,a,e)=>new Promise((t,i)=>{var m=s=>{try{p(e.next(s))}catch(n){i(n)}},c=s=>{try{p(e.throw(s))}catch(n){i(n)}},p=s=>s.done?t(s.value):Promise.resolve(s.value).then(m,c);p((e=e.apply(r,a)).next())});import{M as y,a as E}from"./MapExt-D2-K-Irg.js";import{PageBaseGroupEdit as h}from"./PageBaseGroupEdit-D4g2cVVi.js";import"./entry/index-CRUJf3SL-1751357610276.js";import"./vue-BGZ6ssbR.js";import"./antd-rNwP4Z5g.js";import"./Help-D0bDMZWg.js";class I extends h{constructor(){super("GPN_RegularExpression");o(this,"Desc1",`
  #### 帮助
  - 应用场景：在请假单中，根据请假日期从，请假日期到的差值，自动计算请假天数。

  #### 配置图例1
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/ReqDays/Img/ReqDaysBiaodan.png "屏幕截图.png") 
  - 配置图例2
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/ReqDays/Img/ReqDaysBiaodan2.png "屏幕截图.png") 

  #### 运行图例
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/ReqDays/Img/ReqDaysYanshi.png "屏幕截图.png") 
  `);o(this,"Desc2",`
  #### 帮助
   - 对两个日期求差，日期1-日期2= 天数.
   - 得出的值是一个整形的数值。
  #### 应用场景
   - 根据请假日期从，请假日期到自动计算请假天数.
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/ReqDays/Img/ReqDaysYanshi.png "屏幕截图.png") 
  
  `);this.PageTitle="正则表达式"}BtnClick(e,t,i){throw new Error("Method not implemented.{pageID}")}Init(){this.entity=new y,this.KeyOfEn=E.DoWay,this.AddGroup("A","正则表达式"),this.Blank("0","不启用",this.Desc2)}AfterSave(e,t){return g(this,null,function*(){})}}export{I as GPN_RegularExpression};
