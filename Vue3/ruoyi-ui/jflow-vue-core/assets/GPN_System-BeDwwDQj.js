var I=Object.defineProperty;var N=(n,t,e)=>t in n?I(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var d=(n,t,e)=>(N(n,typeof t!="symbol"?t+"":t,e),e);var l=(n,t,e)=>new Promise((m,a)=>{var p=o=>{try{s(e.next(o))}catch(r){a(r)}},c=o=>{try{s(e.throw(o))}catch(r){a(r)}},s=o=>o.done?m(o.value):Promise.resolve(o.value).then(p,c);s((e=e.apply(n,t)).next())});import{Module as f}from"./Module-CMColNQ4.js";import{MySystem as C}from"./MySystem-CHQpBNDQ.js";import{aX as G,aq as y,ar as u,H as A}from"./entry/index-BMprQAxk-1716860382361.js";import S from"./DBAccess-CX4JAwUY.js";import{GloComm as w}from"./GloComm-n4PI6Zjh.js";import{f as M}from"./antd-Bp9C0Vyj.js";import"./PCenter-BJkYP7wC.js";import"./PowerCenter-D085IZe2.js";import"./vue-BELWaG5H.js";import"./Menu-DT8sMggw.js";import"./PG_Module2Menu-BK3Z0EvN.js";import"./PageBasePanelGroup-CKGka-my.js";import"./FrmTrack-Bi4qlqtw.js";class g extends G{constructor(){super("GPN_System");d(this,"AlertWordNewSystem",`
  我是一个软件公司，公司里有50多辆小汽车，我想做一个车辆管理系统、
  包含车辆基础资料管理，加油管理模块。
  菜单要求如下：
  1. 把信息的查询与维护合并一个菜单，命名为什么什么台账。
  2. 对实体要有一个分析统计功能菜单。
`);d(this,"NewSystem",`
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
`);d(this,"AINewSystem",`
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
`);this.PageTitle="新建系统"}Init(){this.AddGroup("AI","创建系统","icon-magic-wand"),this.TextArea("AISystem","AI创建",this.AINewSystem,"输入提示词",this.AlertWordNewSystem,"请输入提示词，详情参考帮助."),this.SelectItemsByTree("AISystem.Menus","确认菜单内容",this.HelpTodo,!0,this.GenerMenus,"100"),this.TextBox1_Name("NewSystem","手工创建",this.NewSystem,"系统名称","人力资源","请输入中文的系统名称."),this.AddIcon("icon-list","NewSystem"),this.AddIcon("icon-like","AISystem"),this.AddGroup("Imp","导入系统(开发中)"),this.TextBox1_Name("Imp1","导入本机文件",this.HelpTodo,"系统名称","人力资源","请输入中文的系统名称."),this.TextBox1_Name("Imp2","到入已存在系统",this.HelpTodo,"系统名称","人力资源","请输入中文的系统名称.")}GenerMenus(){return l(this,null,function*(){const e=new A("BP.WF.HttpHandler.WF_Admin_AI");e.AddPara("Words",this.RequestVal("tb1","AISystem"));const m=yield e.DoMethodReturnString("App_Menus");return m.includes("err@")==!0?(alert(m),null):JSON.stringify(m)})}GenerSorts(){return l(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,m,a,p,c){return l(this,null,function*(){if(e==="Imp1"||e==="Imp2"){alert("功能在开发中.");return}if(e=="AISystem.Menus"){const r=new A("BP.WF.HttpHandler.WF_Admin_AI");r.AddPara("Nodes",a);const i=yield r.DoMethodReturnString("App_MenuSave"),h=w.UrlEn("TS.GPM.MySystem",i);return new y(u.CloseAndReload,h)}if(e!="NewSystem")return;const s=new C;s.Name=a,s.Icon="icon-user",s.No=S.GenerGUID(),yield s.Insert();for(let r=0;r<2;r++){const i=new f;i.No=S.GenerGUID(),i.Name="模块"+r,i.Icon="icon-fire",i.SystemNo=s.No,yield i.Insert()}M.info("创建成功.");const o=w.UrlEn("TS.GPM.MySystem",s.No);return new y(u.CloseAndReload,o)})}}export{g as GPN_System};
