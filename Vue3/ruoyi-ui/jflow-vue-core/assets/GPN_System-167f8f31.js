var p=Object.defineProperty;var u=(a,s,e)=>s in a?p(a,s,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[s]=e;var d=(a,s,e)=>(u(a,typeof s!="symbol"?s+"":s,e),e);var i=(a,s,e)=>new Promise((N,r)=>{var c=o=>{try{t(e.next(o))}catch(n){r(n)}},y=o=>{try{t(e.throw(o))}catch(n){r(n)}},t=o=>o.done?N(o.value):Promise.resolve(o.value).then(c,y);t((e=e.apply(a,s)).next())});import{fc as w,h2 as G,d8 as l,g$ as h,s as S,eZ as x,ad as I}from"./index-68beeb37.js";class T extends w{constructor(){super("GPN_System");d(this,"NewSystem",`
  #### 帮助
   - 输入系统名称，比如:人力资源,CRM,OA,财务管理,业务流程等.
   - 一个系统下有n个模块,一个模块下有n个菜单,菜单就是功能应用.
   - 系统、模块、菜单三个级别，每个级别上都可以使用权限控制，默认权限是开放的.
  #### 详细说明
   - 菜单是组织应用的基本元素。
   - CCFast 组织菜单形式分为系统、模块、菜单三级模式。
   - 不同类型的菜单解决不同应用场景。
   - CCFast 允许增加自己的自定义菜单，这样的话完全可以把ccfast作为一个权限管理系统.
   - 权限管理是从系统、模块、菜单三级的自上而下的管理模式。
   - CCFast 的系统设计，都是面对的菜单模式的系统设计。
   #### 视频教程.
   https://www.bilibili.com/video/BV12P4y1p74h/
`);this.PageTitle="新建系统"}Init(){this.AddGroup("NewSystem","新建系统"),this.TextBox1_Name("NewSystem","请输入系统名字",this.NewSystem,"系统名称","人力资源","请输入中文的系统名称."),this.AddGroup("Imp","导入系统(开发中)"),this.TextBox1_Name("Imp1","导入本机文件",this.HelpTodo,"系统名称","人力资源","请输入中文的系统名称."),this.TextBox1_Name("Imp2","到入已存在系统",this.HelpTodo,"系统名称","人力资源","请输入中文的系统名称.")}GenerSorts(){return i(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,N,r,c,y){return i(this,null,function*(){if(e==="Imp1"||e==="Imp2"){alert("功能在开发中.");return}const t=new G;t.Name=r,t.Icon="icon-user",t.No=l.GenerGUID(),yield t.Insert();for(let n=0;n<2;n++){const m=new h;m.No=l.GenerGUID(),m.Name="模块"+n,m.SystemNo=t.No,yield m.Insert()}S.info("创建成功.");const o="/#/WF/Comm/En?EnName=TS.GPM.MySystem&PKVal="+t.No;return new x(I.CloseAndReload,o)})}}export{T as GPN_System};
