var g=Object.defineProperty;var D=(a,e,t)=>e in a?g(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var p=(a,e,t)=>(D(a,typeof e!="symbol"?e+"":e,t),t);var m=(a,e,t)=>new Promise((i,r)=>{var y=s=>{try{n(t.next(s))}catch(o){r(o)}},c=s=>{try{n(t.throw(s))}catch(o){r(o)}},n=s=>s.done?i(s.value):Promise.resolve(s.value).then(y,c);n((t=t.apply(a,e)).next())});import{aU as d,aT as h}from"./entry/index-DWGGoYRS-1717460562400.js";import{PageBaseGroupEdit as E}from"./PageBaseGroupEdit-CpQYhv2v.js";import{GPEReqDays as q}from"./GPEReqDays-BWXqZEnU.js";import"./vue-BELWaG5H.js";import"./antd-CAq2h-hM.js";import"./Help-B-ydULcp.js";class f extends E{constructor(){super("GPE_ReqDays");p(this,"Desc1",`
  #### 帮助
  - 应用场景：在请假单中，根据请假日期从，请假日期到的差值，自动计算请假天数。
  #### 配置图例1
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/ReqDays/Img/ReqDaysBiaodan.png "屏幕截图.png") 
  - 配置图例2
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/ReqDays/Img/ReqDaysBiaodan2.png "屏幕截图.png") 
  #### 运行图例
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/ReqDays/Img/ReqDaysYanshi.png "屏幕截图.png") 
  `);p(this,"Desc2",`
  #### 帮助
   - 对两个日期求差，日期1-日期2= 天数.
   - 得出的值是一个整形的数值。
  #### 应用场景
   - 根据请假日期从，请假日期到自动计算请假天数.
  #### 效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/ReqDays/Img/ReqDaysYanshi.png "屏幕截图.png") 
  
  `);this.PageTitle="求两个日期之差"}Init(){return m(this,null,function*(){this.entity=new d,this.KeyOfEn=h.DoWay,yield this.entity.InitDataForMapAttr("ReqDays",this.GetRequestVal("PKVal")),this.AddGroup("A","求两个日期之差"),this.Blank("0","不启用",this.Desc2),this.AddEntity("1","选择日期",new q,this.Desc1)})}AfterSave(t,i){if(t==i)throw new Error("Method not implemented.")}BtnClick(t,i,r){if(t==i||t===r)throw new Error("Method not implemented.")}}export{f as GPE_ReqDays};
