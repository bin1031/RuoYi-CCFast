var d=Object.defineProperty;var u=(e,o,t)=>o in e?d(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var c=(e,o,t)=>(u(e,typeof o!="symbol"?o+"":o,t),t);var n=(e,o,t)=>new Promise((a,p)=>{var N=m=>{try{r(t.next(m))}catch(i){p(i)}},y=m=>{try{r(t.throw(m))}catch(i){p(i)}},r=m=>m.done?a(m.value):Promise.resolve(m.value).then(N,y);r((t=t.apply(e,o)).next())});import{Module as w}from"./Module-Bje8Nw8x.js";import{MySystem as G}from"./MySystem-hi4pWsJm.js";import{PageBaseGroupNew as S,GPNReturnObj as h,GPNReturnType as x}from"./PageBaseGroupNew-_TgO8CbL.js";import l from"./DBAccess-D5vxlfsn.js";import{f as I}from"./antd-DOCjsV4W.js";import"./EntityNoName-C09S8NE-.js";import"./DataType-DpTs4Ny-.js";import"./entry/index-BvRMAq0p-1712492094059.js";import"./vue-D_JyjWda.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-N-n8JtmH.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Entities-4-e8iIgz.js";import"./UAC-DLBlKWjS.js";import"./Map-BkyVcPMS.js";import"./Attrs-W9NDTQLV.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-DYBneIdb.js";import"./RefMethod-D-Xns3Pa.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Dka5PQlu.js";import"./EnMapExt-BT0shwX0.js";import"./PCenter-wJccV12e.js";import"./EntityMyPK-D0wMUuTS.js";import"./PowerCenter-Be-T_kMw.js";import"./Menu-KrgvLx4R.js";import"./PG_Module2Menu-BCsSq5rH.js";import"./PageBasePanelGroup-5LVBMwnD.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";import"./BSEntity-Bv1K2Onq.js";import"./GloComm-CJkZNLHr.js";import"./FrmTrack-JKCjHXSu.js";class pt extends S{constructor(){super("GPN_System");c(this,"NewSystem",`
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
`);this.PageTitle="新建系统"}Init(){this.AddGroup("NewSystem","新建系统"),this.TextBox1_Name("NewSystem","请输入系统名字",this.NewSystem,"系统名称","人力资源","请输入中文的系统名称."),this.AddGroup("Imp","导入系统(开发中)"),this.TextBox1_Name("Imp1","导入本机文件",this.HelpTodo,"系统名称","人力资源","请输入中文的系统名称."),this.TextBox1_Name("Imp2","到入已存在系统",this.HelpTodo,"系统名称","人力资源","请输入中文的系统名称.")}GenerSorts(){return n(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,a,p,N,y){return n(this,null,function*(){if(t==="Imp1"||t==="Imp2"){alert("功能在开发中.");return}const r=new G;r.Name=p,r.Icon="icon-user",r.No=l.GenerGUID(),yield r.Insert();for(let i=0;i<2;i++){const s=new w;s.No=l.GenerGUID(),s.Name="模块"+i,s.SystemNo=r.No,yield s.Insert()}I.info("创建成功.");const m="/#/WF/Comm/En?EnName=TS.GPM.MySystem&PKVal="+r.No;return new h(x.CloseAndReload,m)})}}export{pt as GPN_System};
