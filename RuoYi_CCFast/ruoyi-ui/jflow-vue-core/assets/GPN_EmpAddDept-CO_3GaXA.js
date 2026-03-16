import{CM as e,Fk as t,Sj as n,ZA as r,aM as i,fA as a,nM as o,xj as s}from"./mobile-app-B7PGQM-Z.js";var c=class extends n{constructor(){super(`GPN_EmpAddDept`),this.PageTitle=`增加部门`,this.ForEntityClassID=`TS.Port.DeptEmp`}Init(){this.AddGroup(`Dep1t`,`选择部门`),this.SelectItemsByTree(`Dept`,`选择部门`,this.NewDept,!0,o.srcDeptLazily,o.srcDeptRoot,!1,``,!0)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(n,o,c,l,u){let d=c.split(`,`).filter(e=>!!e),f=l.split(`,`).filter(e=>!!e),p=this.RefPKVal;for(let n=0;n<d.length;n++){let i=d[n],o=new a(i);o.No=i,await o.Retrieve();let s=new r;s.MyPK=i+`_`+p,await s.RetrieveFromDBSources()!=1&&(s.FK_Emp=p,s.FK_Dept=i,s.DeptName=f[n],s.StationNo=``,t.CCBPMRunModel==e.GroupInc?s.OrgNo=o.OrgNo:s.OrgNo=t.OrgNo,await s.Insert())}return new s(i.CloseAndReload,`创建成功`)}NewDept=`
  #### 帮助
   - ccbpm支持一人多部门，每个部门支持多岗位。
  #### 详细说明
   - 组织结构可以与现在的系统集成，集成信息: https://doc.ccbpm.cn
`};export{c as GPN_EmpAddDept};