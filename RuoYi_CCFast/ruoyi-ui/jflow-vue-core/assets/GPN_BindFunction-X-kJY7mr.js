var f=Object.defineProperty;var y=(a,t,n)=>t in a?f(a,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):a[t]=n;var u=(a,t,n)=>y(a,typeof t!="symbol"?t+"":t,n);var x=(a,t,n)=>new Promise((c,r)=>{var p=o=>{try{s(n.next(o))}catch(l){r(l)}},E=o=>{try{s(n.throw(o))}catch(l){r(l)}},s=o=>o.done?c(o.value):Promise.resolve(o.value).then(p,E);s((n=n.apply(a,t)).next())});import{X as d,bj as h}from"./entry/index-D1KiW6Ye-1772173619516.js";import{BindFunction as B}from"./BindFunction-Bc2aVRtL.js";import{RegularExpressionFactory as g}from"./RegularExpressionFactory-Ce2757pu.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./MapExt-BqYiDMSK.js";class k extends d{constructor(){super("GPN_BindFunction");u(this,"RegularExpressionLab",`
  #### 帮助
  - 什么是正则表达式，请baidu，这个名词。
  - 系统已经帮您准备一个常用正则表达式.
  - 请选择正确的事件，然后根据事件选择表达式.
  - 比如: 校验文本框是否是电话号码，应该在失去焦点，而不能在双击事件.
  #### 图例
  - 电话号码校验
  - 
`);u(this,"RegularExpressionSelf",`
  #### 帮助
  - 自定义正则表达式, 请在文本框输入正则表达式，然后执行创建。
  - 请正确的选择事件然.
`);u(this,"SelfFunc",`
  #### 帮助
  - 自定义函数，就是在服务器上创建一个js文件，写入一个函数.
  -  
`);u(this,"JSBody",`
#### 帮助
-  输入函数的脚本.
-  系统就会执行这些脚本，在您指定的事件里.
`);this.ForEntityClassID="TS.MapExt.BindFunction",this.PageTitle="新建绑定正则/函数"}Init(){this.AddGroup("A","绑定正则"),this.SelectItemsByGroupList("RegularExpressionLab","绑定正则表达式库","",!1,this.Group(),this.List()),this.TextBox2_NameNo("RegularExpressionSelf","自定义正则表达式",this.RegularExpressionSelf,"","正则表达式","提示信息",""),this.AddGroup("B","绑定函数"),this.SingleCodeBlock("JSBody","执行函数体","输入JS脚本",this.JSBody)}List(){return JSON.stringify(g.getLabs())}Group(){return JSON.stringify([{No:"onblur,onchange",Name:"onblur失去焦点,与onchange内容变化"},{No:"onblur",Name:"onblur失去焦点"},{No:"onchange",Name:"onchange内容变化"},{No:"onclick",Name:"onclick点击"},{No:"ondblclick",Name:"ondblclick双击"},{No:"onkeypress",Name:"onkeypress当键盘按键被按下并释放一个键时发生"},{No:"onkeyup",Name:"onkeyup释放键盘按键"}])}GenerSorts(){return x(this,null,function*(){return Promise.resolve([{No:"blur",Name:"blur失去焦点"},{No:"change",Name:"change内容变化"},{No:"enter",Name:"回车后事件"}])})}Save_TextBox_X(n,c,r,p,E){return x(this,null,function*(){const s=this.RequestVal("RefPKVal"),o=c,l=yield this.GetSortName(c),m=new h(s);yield m.Retrieve();const e=new B;e.ExtModel="BindFunction",e.Tag=o,e.Tag1=l,e.FK_MapData=m.FK_MapData,e.AttrOfOper=m.KeyOfEn,e.RefPKVal=s,e.Tag6=this.GetPageName(n);let i="TS.MapExt.BindFunction";if(n==="RegularExpressionLab"){e.ExtType="RegularExpression";const N=g.GetEn(r);e.Doc=N.Exp,e.Tag2=N.Message,i="TS.MapExt.RegularExpression"}n==="RegularExpressionSelf"&&(e.ExtType="RegularExpression",e.Doc=p,e.Tag2=r,i="TS.MapExt.RegularExpression"),n==="JSBody"&&(e.ExtType="JSBody",e.Doc=r,i="TS.MapExt.JSBody"),n==="SelfFunc"&&(e.ExtType="SelfFunc",e.Doc=p,i="TS.MapExt.SelfFunc"),e.SetPara("EnName",i),yield e.Insert();let S="";return S="/@/WF/Comm/En.vue?EnName="+i+"&PKVal="+e.MyPK,"url@"+S})}}export{k as GPN_BindFunction};
