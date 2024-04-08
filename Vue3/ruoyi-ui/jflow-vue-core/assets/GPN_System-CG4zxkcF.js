var d=Object.defineProperty;var u=(e,o,t)=>o in e?d(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var c=(e,o,t)=>(u(e,typeof o!="symbol"?o+"":o,t),t);var n=(e,o,t)=>new Promise((a,p)=>{var N=m=>{try{r(t.next(m))}catch(i){p(i)}},y=m=>{try{r(t.throw(m))}catch(i){p(i)}},r=m=>m.done?a(m.value):Promise.resolve(m.value).then(N,y);r((t=t.apply(e,o)).next())});import{Module as w}from"./Module-DoO1iA07.js";import{MySystem as G}from"./MySystem-BtnA7LHe.js";import{PageBaseGroupNew as S,GPNReturnObj as h,GPNReturnType as x}from"./PageBaseGroupNew-rA65ZHaj.js";import l from"./DBAccess-D6RZ6YH6.js";import{f as I}from"./antd-DOCjsV4W.js";import"./EntityNoName-BQlRc5nK.js";import"./DataType-DLHOqlKk.js";import"./entry/index-C7Nxf_nc-1712545174056.js";import"./vue-D_JyjWda.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-CB2hVmIm.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Entities-CWTuYybL.js";import"./UAC-BKWMK1_Q.js";import"./Map-CxAiKTAd.js";import"./Attrs-DwYWfaos.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-C9c3Ls-H.js";import"./RefMethod-DV_grMzs.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-fotiapvE.js";import"./EnMapExt-_2iDRNkm.js";import"./PCenter-CabS6eN4.js";import"./EntityMyPK-DjObvKaj.js";import"./PowerCenter-D7IfO4Th.js";import"./Menu-BH37nlV_.js";import"./PG_Module2Menu-Dk2yQI7A.js";import"./PageBasePanelGroup-CrYv_AwG.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";import"./BSEntity-CrY6xuqO.js";import"./GloComm-goSrg7W5.js";import"./FrmTrack-C_wTi0jE.js";class pt extends S{constructor(){super("GPN_System");c(this,"NewSystem",`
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
