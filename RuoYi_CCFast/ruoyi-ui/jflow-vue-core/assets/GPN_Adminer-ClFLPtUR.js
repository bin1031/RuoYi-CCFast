import{VN as e,ZP as t,dP as n,fP as r,rF as i}from"./mobile-app-CtoiDAbU.js";var a=class extends r{constructor(){super(`GPN_Adminer`),this.PageTitle=`设置二级管理员`}Init(){let e=this.RequestVal(`RefPKVal`);this.AddGroup(`A`,`设置二级管理员`),this.SelectItemsByTreeEns(`Emp`,`选择管理员`,this.Emp_Help,!1,t.SQLOfSelectAdminer(e),e,t.SQLOfAdminerEmpByDept,``)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(t,r,a,o,s){let c=this.RequestVal(`RefPKVal`),l=a,u=o,d=new e(`BP.WF.Port.Dept`,c);await d.RetrieveFromDBSources();let f=await d.DoMethodReturnString(`DoSetAdminer`,l,u);return new n(i.CloseAndReload,f)}NewDept=`
  #### 帮助
   - ccbpm支持一人多部门,每个部门支持多岗位.
  #### 详细说明
   - 组织结构可以与现在的系统集成, 集成信息: https://doc.ccbpm.cn
`;Emp_Help=`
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
`};export{a as GPN_Adminer};