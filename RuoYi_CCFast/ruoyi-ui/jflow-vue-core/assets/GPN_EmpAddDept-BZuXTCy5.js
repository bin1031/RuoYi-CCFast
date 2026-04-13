import{FN as e,RM as t,SF as n,ZP as r,dP as i,fP as a,mj as o,rF as s}from"./mobile-app-CtoiDAbU.js";var c=class extends a{constructor(){super(`GPN_EmpAddDept`),this.PageTitle=`增加部门`,this.ForEntityClassID=`TS.Port.DeptEmp`}Init(){this.AddGroup(`Dep1t`,`选择部门`),this.SelectItemsByTree(`Dept`,`选择部门`,this.NewDept,!0,r.srcDeptLazily,r.srcDeptRoot,!1,``,!0)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(r,a,c,l,u){let d=c.split(`,`).filter(e=>!!e),f=l.split(`,`).filter(e=>!!e),p=this.RefPKVal;for(let r=0;r<d.length;r++){let i=d[r],a=new t(i);a.No=i,await a.Retrieve();let s=new e;s.MyPK=i+`_`+p,await s.RetrieveFromDBSources()!=1&&(s.FK_Emp=p,s.FK_Dept=i,s.DeptName=f[r],s.StationNo=``,o.CCBPMRunModel==n.GroupInc?s.OrgNo=a.OrgNo:s.OrgNo=o.OrgNo,await s.Insert())}return new i(s.CloseAndReload,`创建成功`)}NewDept=`
  #### 帮助
   - ccbpm支持一人多部门，每个部门支持多岗位。
  #### 详细说明
   - 组织结构可以与现在的系统集成，集成信息: https://doc.ccbpm.cn
`};export{c as GPN_EmpAddDept};