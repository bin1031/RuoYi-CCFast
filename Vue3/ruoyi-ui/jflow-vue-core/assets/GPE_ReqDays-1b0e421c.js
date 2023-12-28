var d=Object.defineProperty;var y=(r,t,e)=>t in r?d(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var m=(r,t,e)=>(y(r,typeof t!="symbol"?t+"":t,e),e);var p=(r,t,e)=>new Promise((s,o)=>{var c=i=>{try{a(e.next(i))}catch(n){o(n)}},g=i=>{try{a(e.throw(i))}catch(n){o(n)}},a=i=>i.done?s(i.value):Promise.resolve(i.value).then(c,g);a((e=e.apply(r,t)).next())});import{a as D,M as h}from"./MapExt-1de51b77.js";import{PageBaseGroupEdit as E}from"./PageBaseGroupEdit-287607fe.js";import{GPEReqDays as q}from"./GPEReqDays-5a408e75.js";import"./index-68beeb37.js";import"./MapAttr-b9cf931d.js";import"./Events-141c34ea.js";import"./SFTable-39daafd0.js";import"./SFDBSrc-b5a81cac.js";import"./BSEntity-04e1e554.js";class G extends E{constructor(){super("GPE_ReqDays");m(this,"Desc1",`
  #### 帮助
  - 应用场景：在请假单中，根据请假日期从，请假日期到的差值，自动计算请假天数。
  #### 配置图例1
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/ReqDays/Img/ReqDaysBiaodan.png "屏幕截图.png") 
  - 配置图例2
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/ReqDays/Img/ReqDaysBiaodan2.png "屏幕截图.png") 
  #### 运行图例
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/ReqDays/Img/ReqDaysYanshi.png "屏幕截图.png") 
  `);m(this,"Desc2",`
  #### 帮助
   - 对两个日期求差，日期1-日期2= 天数.
   - 得出的值是一个整形的数值。
  #### 应用场景
   - 根据请假日期从，请假日期到自动计算请假天数.
  #### 效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/ReqDays/Img/ReqDaysYanshi.png "屏幕截图.png") 
  
  `);this.PageTitle="求两个日期之差"}Init(){return p(this,null,function*(){this.entity=new D,this.KeyOfEn=h.DoWay,this.AddGroup("A","求两个日期之差"),this.Blank("0","不启用",this.Desc2),this.AddEntity("1","选择日期",new q,this.Desc1)})}AfterSave(e,s){if(e==s)throw new Error("Method not implemented.")}BtnClick(e,s,o){if(e==s||e===o)throw new Error("Method not implemented.")}}export{G as GPE_ReqDays};
