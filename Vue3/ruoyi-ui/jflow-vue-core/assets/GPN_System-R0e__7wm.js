var d=Object.defineProperty;var u=(m,o,t)=>o in m?d(m,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):m[o]=t;var c=(m,o,t)=>(u(m,typeof o!="symbol"?o+"":o,t),t);var n=(m,o,t)=>new Promise((a,p)=>{var N=r=>{try{e(t.next(r))}catch(i){p(i)}},y=r=>{try{e(t.throw(r))}catch(i){p(i)}},e=r=>r.done?a(r.value):Promise.resolve(r.value).then(N,y);e((t=t.apply(m,o)).next())});import{Module as w}from"./Module-B7QME4gF.js";import{MySystem as G}from"./MySystem-e1ATU8FT.js";import{PageBaseGroupNew as S,GPNReturnObj as h,GPNReturnType as x}from"./PageBaseGroupNew-C98cbsB7.js";import l from"./DBAccess-DA3mfcIE.js";import{f as I}from"./antd-C_yzycpo.js";import"./EntityNoName-VgCDnIhS.js";import"./entry/index-Cd3mirsX-1713775451301.js";import"./vue-D_JyjWda.js";import"./Entities-CpXplQzw.js";import"./UAC-Bf0Kp6Qe.js";import"./Map-DTegMGFL.js";import"./Attrs-DIeNkkQx.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-DaPlIJbU.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D18E1nqa.js";import"./EnMapExt-BqT6MgMp.js";import"./EntityMyPK-CpIVflHZ.js";import"./BSEntity-CuNDulLz.js";import"./Events-D9tOL1Ad.js";import"./PCenter-DB1yhwAw.js";import"./PowerCenter-Bh6PbaYi.js";import"./Menu-CgA7qsU9.js";import"./PG_Module2Menu-Cv3BFyAw.js";import"./PageBasePanelGroup-HLeWJiyg.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";import"./GloComm-DQKIee4q.js";import"./FrmTrack-Dgf7qntE.js";class ot extends S{constructor(){super("GPN_System");c(this,"NewSystem",`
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
`);this.PageTitle="新建系统"}Init(){this.AddGroup("NewSystem","新建系统"),this.TextBox1_Name("NewSystem","请输入系统名字",this.NewSystem,"系统名称","人力资源","请输入中文的系统名称."),this.AddGroup("Imp","导入系统(开发中)"),this.TextBox1_Name("Imp1","导入本机文件",this.HelpTodo,"系统名称","人力资源","请输入中文的系统名称."),this.TextBox1_Name("Imp2","到入已存在系统",this.HelpTodo,"系统名称","人力资源","请输入中文的系统名称.")}GenerSorts(){return n(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,a,p,N,y){return n(this,null,function*(){if(t==="Imp1"||t==="Imp2"){alert("功能在开发中.");return}const e=new G;e.Name=p,e.Icon="icon-user",e.No=l.GenerGUID(),yield e.Insert();for(let i=0;i<2;i++){const s=new w;s.No=l.GenerGUID(),s.Name="模块"+i,s.SystemNo=e.No,yield s.Insert()}I.info("创建成功.");const r="/#/WF/Comm/En?EnName=TS.GPM.MySystem&PKVal="+e.No;return new h(x.CloseAndReload,r)})}}export{ot as GPN_System};
