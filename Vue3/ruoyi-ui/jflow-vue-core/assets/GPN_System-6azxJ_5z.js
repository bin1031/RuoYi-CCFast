var w=Object.defineProperty;var N=(n,e,t)=>e in n?w(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var d=(n,e,t)=>(N(n,typeof e!="symbol"?e+"":e,t),t);var l=(n,e,t)=>new Promise((m,o)=>{var c=i=>{try{s(t.next(i))}catch(r){o(r)}},u=i=>{try{s(t.throw(i))}catch(r){o(r)}},s=i=>i.done?m(i.value):Promise.resolve(i.value).then(c,u);s((t=t.apply(n,e)).next())});import{Module as G}from"./Module-BWGBsiH9.js";import{MySystem as M}from"./MySystem-Co3s4nt8.js";import{aX as f,aq as p,ar as A,H as h}from"./entry/index-DWGGoYRS-1717460562400.js";import y from"./DBAccess-Ddd0_14Y.js";import{GloComm as S}from"./GloComm-B8Kshjnl.js";import{f as C}from"./antd-CAq2h-hM.js";import"./PCenter-BgGpcvfl.js";import"./PowerCenter-CY0jNRQO.js";import"./vue-BELWaG5H.js";import"./Menu-BijcBp8O.js";import"./PG_Module2Menu-BbUSFZcD.js";import"./PageBasePanelGroup-C0iKq27X.js";import"./FrmTrack-mZPJJXjQ.js";class V extends f{constructor(){super("GPN_System");d(this,"AlertWord_doctor",`
   我是一个医院,我想创建一个关于 肺癌 病种精细化管理的系统。
   菜单包括但不限于，病人基础资料管理、病例管理等。
   菜单要求如下：
   1. 我们把管理的主体，称为管理对象，比如：病人就是管理主体就是对象。
   2. 请把信息的查询与维护合并一个菜单，如果是管理对象称为什么什么台账，如果是单据称为什么什么单。
   3. 我们把统计分析的菜单称为报表。
 `);d(this,"AlertWordNewSystem",`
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
`);this.PageTitle="新建系统"}Init(){this.AddGroup("AI","创建系统","icon-magic-wand"),this.TextArea("AISystem","AI创建",this.AINewSystem,"输入提示词",this.AlertWordNewSystem,"请输入提示词，详情参考帮助."),this.SelectItemsByTree("AISystem.Menus","确认菜单内容",this.HelpTodo,!0,this.GenerMenus,"100"),this.TextBox1_Name("NewSystem","手工创建",this.NewSystem,"系统名称","人力资源","请输入中文的系统名称."),this.AddIcon("icon-list","NewSystem"),this.AddIcon("icon-like","AISystem"),this.AddGroup("AICrete","AI创建提示词"),this.TextArea("Doctor","病种管理",this.AINewSystem,"输入提示词",this.AlertWord_doctor,"请输入提示词，详情参考帮助."),this.SelectItemsByTree("Doctor.Menus","确认菜单内容",this.HelpTodo,!0,this.GenerMenus,"100"),this.AddGroup("Imp","导入系统(开发中)"),this.TextBox1_Name("Imp1","导入本机文件",this.HelpTodo,"系统名称","人力资源","请输入中文的系统名称."),this.TextBox1_Name("Imp2","到入已存在系统",this.HelpTodo,"系统名称","人力资源","请输入中文的系统名称.")}GenerMenus(){return l(this,null,function*(){const t=new h("BP.WF.HttpHandler.WF_Admin_AI");let m=this.RequestVal("tb1","AISystem");(m==null||m==null||m=="")&&(m=this.RequestVal("tb1","Doctor")),t.AddPara("Words",m);const o=yield t.DoMethodReturnString("App_Menus");return o.includes("err@")==!0?(alert(o),null):JSON.stringify(o)})}GenerSorts(){return l(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,m,o,c,u){return l(this,null,function*(){if(t==="Imp1"||t==="Imp2"){alert("功能在开发中.");return}if(t=="AISystem.Menus"||t.includes(".Menus")){const r=new h("BP.WF.HttpHandler.WF_Admin_AI");r.AddPara("Nodes",o);const a=yield r.DoMethodReturnString("App_MenuSave"),I=S.UrlEn("TS.GPM.MySystem",a);return new p(A.CloseAndReload,I)}if(t!="NewSystem")return;const s=new M;s.Name=o,s.Icon="icon-user",s.No=y.GenerGUID(),yield s.Insert();for(let r=0;r<2;r++){const a=new G;a.No=y.GenerGUID(),a.Name="模块"+r,a.Icon="icon-fire",a.SystemNo=s.No,yield a.Insert()}C.info("创建成功.");const i=S.UrlEn("TS.GPM.MySystem",s.No);return new p(A.CloseAndReload,i)})}}export{V as GPN_System};
