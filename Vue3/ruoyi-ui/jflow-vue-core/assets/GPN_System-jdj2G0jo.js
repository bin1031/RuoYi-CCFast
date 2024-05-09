var G=Object.defineProperty;var d=(m,o,t)=>o in m?G(m,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):m[o]=t;var l=(m,o,t)=>(d(m,typeof o!="symbol"?o+"":o,t),t);var n=(m,o,t)=>new Promise((a,s)=>{var N=e=>{try{r(t.next(e))}catch(i){s(i)}},c=e=>{try{r(t.throw(e))}catch(i){s(i)}},r=e=>e.done?a(e.value):Promise.resolve(e.value).then(N,c);r((t=t.apply(m,o)).next())});import{Module as u}from"./Module-RcCuGkaL.js";import{MySystem as w}from"./MySystem-BJg0NySI.js";import{PageBaseGroupNew as f,GPNReturnObj as I,GPNReturnType as S}from"./PageBaseGroupNew-C1f2Dqas.js";import y from"./DBAccess-Doz6vvk5.js";import{GloComm as h}from"./GloComm-DbmZApo7.js";import{f as x}from"./antd-CNeq-Lum.js";import"./EntityNoName-0NWMTgM7.js";import"./entry/index-BSHCvnYS-1715227668914.js";import"./vue-BELWaG5H.js";import"./Entities-CcpKESzn.js";import"./UAC-BLq0l7mQ.js";import"./Map-DaJJGl-W.js";import"./Attrs-B3EJItRE.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-5-n6SgZE.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-BCt6vpgE.js";import"./EnMapExt-DiN_7kQJ.js";import"./EntityMyPK-CjrjYcEL.js";import"./BSEntity-BjZ0MsOq.js";import"./Events-D9tOL1Ad.js";import"./PCenter-t5byzw2A.js";import"./PowerCenter-BUePp9gt.js";import"./Menu-fPCXzBZJ.js";import"./PG_Module2Menu-BaOsee0b.js";import"./PageBasePanelGroup-DI3hew9W.js";import"./Group-D-E0jV6Y.js";import"./Page-BJaEdL3h.js";import"./EnumLab-mdeofZu2.js";import"./FrmTrack-BN2ze9dg.js";class rt extends f{constructor(){super("GPN_System");l(this,"NewSystem",`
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
`);this.PageTitle="新建系统"}Init(){this.AddGroup("NewSystem","新建系统"),this.TextBox1_Name("NewSystem","请输入系统名字",this.NewSystem,"系统名称","人力资源","请输入中文的系统名称."),this.AddGroup("Imp","导入系统(开发中)"),this.TextBox1_Name("Imp1","导入本机文件",this.HelpTodo,"系统名称","人力资源","请输入中文的系统名称."),this.TextBox1_Name("Imp2","到入已存在系统",this.HelpTodo,"系统名称","人力资源","请输入中文的系统名称.")}GenerSorts(){return n(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,a,s,N,c){return n(this,null,function*(){if(t==="Imp1"||t==="Imp2"){alert("功能在开发中.");return}const r=new w;r.Name=s,r.Icon="icon-user",r.No=y.GenerGUID(),yield r.Insert();for(let i=0;i<2;i++){const p=new u;p.No=y.GenerGUID(),p.Name="模块"+i,p.Icon="icon-fire",p.SystemNo=r.No,yield p.Insert()}x.info("创建成功.");const e=h.UrlEn("TS.GPM.MySystem",r.No);return new I(S.CloseAndReload,e)})}}export{rt as GPN_System};
