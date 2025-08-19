var c=Object.defineProperty;var d=(i,e,t)=>e in i?c(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var l=(i,e,t)=>d(i,typeof e!="symbol"?e+"":e,t);var h=(i,e,t)=>new Promise((s,r)=>{var p=a=>{try{o(t.next(a))}catch(n){r(n)}},m=a=>{try{o(t.throw(a))}catch(n){r(n)}},o=a=>a.done?s(a.value):Promise.resolve(a.value).then(p,m);o((t=t.apply(i,e)).next())});import{M as D}from"./MapExt-CPOFzNmJ.js";import{PageBaseGroupEdit as B}from"./PageBaseGroupEdit-CB69mUf7.js";import"./entry/index-CEUR48pE-1755333736758.js";import"./vue-BCFGkJ-A.js";import"./antd-0zMMSKla.js";import"./Help-D0bDMZWg.js";class A extends B{constructor(){super("GPE_FieldFormat");l(this,"Desc0",` 
  #### 定义
  - 字段格式是指输入的格式与呈现的格式.
  - 输入格式: 在文本输入的时候,用特定的风格固定的格式. 比如:身份证格式、关键字格式。
  - 呈现格式: 在只读的模式下,呈现出来的样式,比如:电话、邮件、地址、事件点击以后能够呈现出来的效果.
  - 电话格式:移动端点击的时候直接启动电话.
  - 邮件: 点击的时候启动邮件程序.
  - 地址:移动端点击的时候弹出地址导航。
  - 事件:弹出日历.
  - 关键字: 输入的时候呈现 气泡文字.
   `);this.PageTitle="字段格式"}Init(){return h(this,null,function*(){this.entity=new D,this.KeyOfEn="DoWay",yield this.entity.InitDataForMapAttr("FieldFormat",this.GetRequestVal("PKVal"),"None"),this.AddGroup("A","字段格式"),this.Blank("None","不启用",this.Desc0),this.Blank("Tel","电话-启动电话链接(移动端)",this.Desc0),this.Blank("Email","邮件-启动邮件程序",this.Desc0),this.Blank("Addr","地址-打开导航",this.Desc0),this.Blank("Calendar","事件-加入到日历",this.Desc0),this.Blank("KeyWords","关键字输入",this.Desc0)})}AfterSave(t,s){}BtnClick(t,s,r){}}export{A as GPE_FieldFormat};
