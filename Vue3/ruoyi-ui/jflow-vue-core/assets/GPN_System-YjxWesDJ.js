var d=Object.defineProperty;var u=(m,o,t)=>o in m?d(m,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):m[o]=t;var c=(m,o,t)=>(u(m,typeof o!="symbol"?o+"":o,t),t);var n=(m,o,t)=>new Promise((a,p)=>{var N=r=>{try{e(t.next(r))}catch(i){p(i)}},y=r=>{try{e(t.throw(r))}catch(i){p(i)}},e=r=>r.done?a(r.value):Promise.resolve(r.value).then(N,y);e((t=t.apply(m,o)).next())});import{Module as w}from"./Module-D7gK73yy.js";import{MySystem as G}from"./MySystem-CJOql5Oh.js";import{PageBaseGroupNew as S,GPNReturnObj as h,GPNReturnType as x}from"./PageBaseGroupNew-DgcZ1OfC.js";import l from"./DBAccess-DZpKPA8k.js";import{f as I}from"./antd-CCCkxUT9.js";import"./EntityNoName-BofygSJI.js";import"./entry/index-DAbfIRJ9-1713492720770.js";import"./vue-D_JyjWda.js";import"./Entities-uf4CcVER.js";import"./UAC-va2iRNfK.js";import"./Map-BDrNqjlo.js";import"./Attrs-UKZio8KW.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-BZra1JAd.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-DBXeaxMM.js";import"./EnMapExt-CaGanTpk.js";import"./EntityMyPK-DUW6R2Dr.js";import"./BSEntity-PnMnp-tP.js";import"./Events-D9tOL1Ad.js";import"./PCenter-Dmr-AG9s.js";import"./PowerCenter-CR_K1M3N.js";import"./Menu-CHzW_ZKa.js";import"./PG_Module2Menu-B2A0_1KF.js";import"./PageBasePanelGroup-4yVbbxSY.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";import"./GloComm-BXU11LA9.js";import"./FrmTrack-DAnEuqsK.js";class ot extends S{constructor(){super("GPN_System");c(this,"NewSystem",`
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
