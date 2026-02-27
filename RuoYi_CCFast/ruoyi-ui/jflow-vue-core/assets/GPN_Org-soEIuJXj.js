var N=Object.defineProperty;var c=(n,e,o)=>e in n?N(n,e,{enumerable:!0,configurable:!0,writable:!0,value:o}):n[e]=o;var P=(n,e,o)=>c(n,typeof e!="symbol"?e+"":e,o);var u=(n,e,o)=>new Promise((p,d)=>{var t=r=>{try{l(o.next(r))}catch(a){d(a)}},g=r=>{try{l(o.throw(r))}catch(a){d(a)}},l=r=>r.done?p(r.value):Promise.resolve(r.value).then(t,g);l((o=o.apply(n,e)).next())});import{X as A,W as m,G as s,k as i,l as S,r as G}from"./entry/index-D1KiW6Ye-1772173619516.js";import w from"./HttpHandler-BXXYgg3R.js";import{b as O}from"./antd-CUTIsBG-.js";import"./vue-B_nnECRD.js";class C extends A{constructor(){super("GPN_Org");P(this,"Emp_Help",`
#### 新建组织
- **功能说明**: 创建新的组织架构
- **权限要求**: 仅管理员可以执行此操作
- **操作步骤**:
  1. 输入组织账号（必须是半角字母、数字或下划线，不能包含中文字符）
  2. 输入组织名称
  3. 系统会自动创建组织
- **注意事项**: 
  - 组织账号不能包含中文字符
  - 组织账号必须唯一
  - 创建成功后会自动跳转到组织管理页面
`);this.PageTitle="新建组织"}Init(){return u(this,null,function*(){if(console.log({WebUser:m}),m.No!="admin"){O.error("err@您好:"+m.Name+",非管理员用户不能执行.");return}this.AddGroup("A","组织"),this.TextBox2_NameNo("Emp","新建组织",this.Emp_Help,"","组织账号","组织名称","")})}GenerSorts(){return u(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(o,p,d,t,g){return u(this,null,function*(){if(new RegExp("[一-龥]+").test(t))return new s(i.Error,"组织账号不允许包含中文字符，请输入半角字母/数字/下划线。");if(t==null||t==null)return new s(i.Error,"组织账号不能为空。");const r=new w("BP.Cloud.HttpHandler.Admin");r.AddPara("SortNo",p),r.AddPara("OrgNo",t),r.AddPara("OrgName",d);const a=yield r.DoMethodReturnString("Organization_CreateOrg");return a.includes("err@")==!0?new s(i.Message,a):m.CCBPMRunModel==S.SAAS?new s(i.GoToUrl,G.UrlEn("TS.SaaS.OrgAdmin",t)):new s(i.GoToUrl,G.UrlEn("TS.Port.AdminGroup.Org",t))})}}export{C as GPN_Org};
