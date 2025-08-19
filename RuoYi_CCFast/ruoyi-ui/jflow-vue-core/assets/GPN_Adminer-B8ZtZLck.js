var P=Object.defineProperty;var S=(r,t,e)=>t in r?P(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var l=(r,t,e)=>S(r,typeof t!="symbol"?t+"":t,e);var c=(r,t,e)=>new Promise((m,a)=>{var i=s=>{try{o(e.next(s))}catch(n){a(n)}},p=s=>{try{o(e.throw(s))}catch(n){a(n)}},o=s=>s.done?m(s.value):Promise.resolve(s.value).then(i,p);o((e=e.apply(r,t)).next())});import{Q as R,N,B,G,k as h}from"./entry/index-CEUR48pE-1755333736758.js";import"./vue-BCFGkJ-A.js";import"./antd-0zMMSKla.js";class D extends R{constructor(){super("GPN_Adminer");l(this,"NewDept",`
  #### 帮助
   - ccbpm支持一人多部门,每个部门支持多岗位.
  #### 详细说明
   - 组织结构可以与现在的系统集成, 集成信息: https://doc.ccbpm.cn
`);this.PageTitle="设置二级管理员"}Init(){const e=this.RequestVal("RefPKVal");this.SelectItemsByTreeEns("Emp","选择管理员",this.HelpUn,!1,N.SQLOfSelectAdminer(e),e,N.SQLOfAdminerEmpByDept,"")}GenerSorts(){return c(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,m,a,i,p){return c(this,null,function*(){const o=this.RequestVal("RefPKVal"),s=a,n=i,d=new B("BP.WF.Port.Dept",o);yield d.RetrieveFromDBSources();const u=yield d.DoMethodReturnString("DoSetAdminer",s,n);return new G(h.CloseAndReload,u)})}}export{D as GPN_Adminer};
