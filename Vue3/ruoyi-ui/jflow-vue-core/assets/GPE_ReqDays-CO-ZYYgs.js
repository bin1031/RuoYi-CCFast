var g=Object.defineProperty;var D=(r,i,t)=>i in r?g(r,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[i]=t;var a=(r,i,t)=>(D(r,typeof i!="symbol"?i+"":i,t),t);var n=(r,i,t)=>new Promise((o,p)=>{var y=e=>{try{m(t.next(e))}catch(s){p(s)}},c=e=>{try{m(t.throw(e))}catch(s){p(s)}},m=e=>e.done?o(e.value):Promise.resolve(e.value).then(y,c);m((t=t.apply(r,i)).next())});import{f as d,e as h}from"./Map-BDrNqjlo.js";import{PageBaseGroupEdit as E}from"./PageBaseGroupEdit-vkv4zwhQ.js";import{GPEReqDays as q}from"./GPEReqDays-D-9mjSdB.js";import"./Attrs-UKZio8KW.js";import"./EnumLab-DyYKi7wT.js";import"./entry/index-DAbfIRJ9-1713492720770.js";import"./vue-D_JyjWda.js";import"./antd-CCCkxUT9.js";import"./Attr-BZra1JAd.js";import"./Config-DX-PNn_l.js";import"./UAC-va2iRNfK.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-DBXeaxMM.js";import"./EnMapExt-CaGanTpk.js";import"./EntityMyPK-DUW6R2Dr.js";import"./Entities-uf4CcVER.js";import"./EntityNoName-BofygSJI.js";import"./BSEntity-PnMnp-tP.js";import"./Events-D9tOL1Ad.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";class b extends E{constructor(){super("GPE_ReqDays");a(this,"Desc1",`
  #### 帮助
  - 应用场景：在请假单中，根据请假日期从，请假日期到的差值，自动计算请假天数。
  #### 配置图例1
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/ReqDays/Img/ReqDaysBiaodan.png "屏幕截图.png") 
  - 配置图例2
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/ReqDays/Img/ReqDaysBiaodan2.png "屏幕截图.png") 
  #### 运行图例
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/ReqDays/Img/ReqDaysYanshi.png "屏幕截图.png") 
  `);a(this,"Desc2",`
  #### 帮助
   - 对两个日期求差，日期1-日期2= 天数.
   - 得出的值是一个整形的数值。
  #### 应用场景
   - 根据请假日期从，请假日期到自动计算请假天数.
  #### 效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/ReqDays/Img/ReqDaysYanshi.png "屏幕截图.png") 
  
  `);this.PageTitle="求两个日期之差"}Init(){return n(this,null,function*(){this.entity=new d,this.KeyOfEn=h.DoWay,yield this.entity.InitDataForMapAttr("ReqDays",this.GetRequestVal("PKVal")),this.AddGroup("A","求两个日期之差"),this.Blank("0","不启用",this.Desc2),this.AddEntity("1","选择日期",new q,this.Desc1)})}AfterSave(t,o){if(t==o)throw new Error("Method not implemented.")}BtnClick(t,o,p){if(t==o||t===p)throw new Error("Method not implemented.")}}export{b as GPE_ReqDays};
