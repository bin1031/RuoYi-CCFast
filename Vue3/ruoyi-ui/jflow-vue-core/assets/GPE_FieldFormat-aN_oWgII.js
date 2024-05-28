var d=Object.defineProperty;var c=(e,a,t)=>a in e?d(e,a,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[a]=t;var o=(e,a,t)=>(c(e,typeof a!="symbol"?a+"":a,t),t);var p=(e,a,t)=>new Promise((s,n)=>{var h=i=>{try{l(t.next(i))}catch(r){n(r)}},m=i=>{try{l(t.throw(i))}catch(r){n(r)}},l=i=>i.done?s(i.value):Promise.resolve(i.value).then(h,m);l((t=t.apply(e,a)).next())});import{aU as B}from"./entry/index-BMprQAxk-1716860382361.js";import{PageBaseGroupEdit as F}from"./PageBaseGroupEdit-2OXnnMC6.js";import"./vue-BELWaG5H.js";import"./antd-Bp9C0Vyj.js";import"./Help-B-ydULcp.js";class y extends F{constructor(){super("GPE_FieldFormat");o(this,"Desc0",` 
  #### 帮助
  - 字段格式解析是为了,字段在只读的时候对字段的内容进行针对性的增加操作链接.
  - 比如：电话就可以直接打电话,邮件就可以点击启动本机的邮件程序,地址启动百度链接.
  #### 效果图
  - 暂无.
   `);this.PageTitle="字段格式"}Init(){return p(this,null,function*(){this.entity=new B,this.KeyOfEn="DoWay",yield this.entity.InitDataForMapAttr("FieldFormat",this.GetRequestVal("PKVal"),"None"),this.AddGroup("A","字段格式"),this.Blank("None","不启用",this.Desc0),this.Blank("Tel","电话-启动电话链接(移动端)",this.HelpUn),this.Blank("Email","邮件-启动邮件程序",this.HelpUn),this.Blank("Addr","地址-打开导航",this.HelpUn),this.Blank("Calendar","事件-加入到日历",this.HelpUn)})}AfterSave(t,s){}BtnClick(t,s,n){}}export{y as GPE_FieldFormat};
