var P=Object.defineProperty;var S=(r,t,e)=>t in r?P(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var p=(r,t,e)=>S(r,typeof t!="symbol"?t+"":t,e);var m=(r,t,e)=>new Promise((c,a)=>{var i=s=>{try{o(e.next(s))}catch(n){a(n)}},d=s=>{try{o(e.throw(s))}catch(n){a(n)}},o=s=>s.done?c(s.value):Promise.resolve(s.value).then(i,d);o((e=e.apply(r,t)).next())});import{X as G,y as u,B as R,G as h,k as A}from"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";class w extends G{constructor(){super("GPN_Adminer");p(this,"NewDept",`
  #### 帮助
   - ccbpm支持一人多部门,每个部门支持多岗位.
  #### 详细说明
   - 组织结构可以与现在的系统集成, 集成信息: https://doc.ccbpm.cn
`);p(this,"Emp_Help",`
#### 选择管理员
- **功能说明**: 为部门选择二级管理员
- **操作步骤**:
  1. 从部门树中选择部门
  2. 从人员列表中选择管理员
  3. 系统会自动设置管理员权限
- **注意事项**: 
  - 二级管理员可以管理该部门及其子部门
  - 可以为部门设置多个管理员
  - 设置管理员后需要确认操作
`);this.PageTitle="设置二级管理员"}Init(){const e=this.RequestVal("RefPKVal");this.AddGroup("A","设置二级管理员"),this.SelectItemsByTreeEns("Emp","选择管理员",this.Emp_Help,!1,u.SQLOfSelectAdminer(e),e,u.SQLOfAdminerEmpByDept,"")}GenerSorts(){return m(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,c,a,i,d){return m(this,null,function*(){const o=this.RequestVal("RefPKVal"),s=a,n=i,l=new R("BP.WF.Port.Dept",o);yield l.RetrieveFromDBSources();const N=yield l.DoMethodReturnString("DoSetAdminer",s,n);return new h(A.CloseAndReload,N)})}}export{w as GPN_Adminer};
