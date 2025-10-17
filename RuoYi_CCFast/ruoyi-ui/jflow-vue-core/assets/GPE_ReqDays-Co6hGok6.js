var g=Object.defineProperty;var D=(i,e,t)=>e in i?g(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var p=(i,e,t)=>D(i,typeof e!="symbol"?e+"":e,t);var m=(i,e,t)=>new Promise((a,r)=>{var y=s=>{try{n(t.next(s))}catch(o){r(o)}},c=s=>{try{n(t.throw(s))}catch(o){r(o)}},n=s=>s.done?a(s.value):Promise.resolve(s.value).then(y,c);n((t=t.apply(i,e)).next())});import{M as d,a as h}from"./MapExt-DR-5zjIF.js";import{PageBaseGroupEdit as E}from"./PageBaseGroupEdit-5yzN1rmM.js";import{GPEReqDays as q}from"./GPEReqDays-BGz_6HeU.js";import"./entry/index-DH2PiaXz-1760670841976.js";import"./vue-BLfRiYCM.js";import"./antd-C5ejuQXR.js";import"./Help-D0bDMZWg.js";class w extends E{constructor(){super("GPE_ReqDays");p(this,"Desc1",`
  #### 帮助
  - 应用场景：在请假单中，根据请假日期从，请假日期到的差值，自动计算请假天数。
  #### 配置图例1
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/ReqDays/Img/ReqDaysBiaodan.png "屏幕截图.png") 
  - 配置图例2
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/ReqDays/Img/ReqDaysBiaodan2.png "屏幕截图.png") 
  #### 运行图例
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/ReqDays/Img/ReqDaysYanshi.png "屏幕截图.png") 
  `);p(this,"Desc2",`
  #### 帮助
   - 对两个日期求差，日期1-日期2= 天数.
   - 得出的值是一个整形的数值。
  #### 应用场景
   - 根据请假日期从，请假日期到自动计算请假天数.
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/ReqDays/Img/ReqDaysYanshi.png "屏幕截图.png") 
  
  `);this.PageTitle="求两个日期之差"}Init(){return m(this,null,function*(){this.entity=new d,this.KeyOfEn=h.DoWay,yield this.entity.InitDataForMapAttr("ReqDays",this.GetRequestVal("PKVal")),this.AddGroup("A","求两个日期之差"),this.Blank("0","不启用",this.Desc2),this.AddEntity("1","选择日期",new q,this.Desc1)})}AfterSave(t,a){if(t==a)throw new Error("Method not implemented.")}BtnClick(t,a,r){if(t==a||t===r)throw new Error("Method not implemented.")}}export{w as GPE_ReqDays};
