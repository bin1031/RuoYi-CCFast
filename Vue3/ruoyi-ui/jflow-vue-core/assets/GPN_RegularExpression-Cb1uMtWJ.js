var D=Object.defineProperty;var d=(r,a,e)=>a in r?D(r,a,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[a]=e;var n=(r,a,e)=>d(r,typeof a!="symbol"?a+"":a,e);var m=(r,a,e)=>new Promise((i,p)=>{var g=t=>{try{s(e.next(t))}catch(o){p(o)}},c=t=>{try{s(e.throw(t))}catch(o){p(o)}},s=t=>t.done?i(t.value):Promise.resolve(t.value).then(g,c);s((e=e.apply(r,a)).next())});import{b as y,M as E}from"./MapExt-DnM3d8N5.js";import{PageBaseGroupEdit as h}from"./PageBaseGroupEdit-CQ_K7Qfi.js";import"./entry/index-CPYS8kCF-1740047470353.js";import"./vue-Gs2A-FTJ.js";import"./antd-BjVZPC8d.js";import"./MapAttr-B7ZYeCFv.js";import"./Events-D9tOL1Ad.js";import"./SFTable-D6lfkwkL.js";import"./SFDBSrc-D02VIm5o.js";import"./Help-D0bDMZWg.js";class _ extends h{constructor(){super("GPN_RegularExpression");n(this,"Desc1",`
  #### 帮助
  - 应用场景：在请假单中，根据请假日期从，请假日期到的差值，自动计算请假天数。

  #### 配置图例1
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/ReqDays/Img/ReqDaysBiaodan.png "屏幕截图.png") 
  - 配置图例2
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/ReqDays/Img/ReqDaysBiaodan2.png "屏幕截图.png") 

  #### 运行图例
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/ReqDays/Img/ReqDaysYanshi.png "屏幕截图.png") 
  `);n(this,"Desc2",`
  #### 帮助
   - 对两个日期求差，日期1-日期2= 天数.
   - 得出的值是一个整形的数值。
  #### 应用场景
   - 根据请假日期从，请假日期到自动计算请假天数.
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/ReqDays/Img/ReqDaysYanshi.png "屏幕截图.png") 
  
  `);this.PageTitle="正则表达式"}BtnClick(e,i,p){throw new Error("Method not implemented.{pageID}")}Init(){this.entity=new y,this.KeyOfEn=E.DoWay,this.AddGroup("A","正则表达式"),this.Blank("0","不启用",this.Desc2)}AfterSave(e,i){return m(this,null,function*(){})}}export{_ as GPN_RegularExpression};
