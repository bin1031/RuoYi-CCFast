import{XM as e,ZP as t,dP as n,fP as r,mj as i,oB as a,rF as o,vh as s}from"./mobile-app-CtoiDAbU.js";import{AuthType as c}from"./AuthType-C_eGzX1J.js";var l=class extends r{constructor(){super(`GPN_PCenter`),this.ForEntityClassID=`TS.GPM.PCenter`,this.PageTitle=`新建权限`}Init(){let e=this.RequestVal(`CtrlObj`);this.AddGroup(`A`,`本组织权限`),e!=`FlowORFrm`&&this.AddBlank(c.Anyone,`所有人(本组织)`,this.Docs0),this.AddBlank(c.Adminer,`管理员`,this.Docs1),this.AddBlank(c.AdminerAndAdmin2,`管理员、二级管理员`,this.Docs2),this.SelectItemsByTreeEns(c.Emps,`按人员计算`,this.Docs3,!0,t.srcDeptLazily,`0`,t.srcEmpLazily,``,!0,t.srcEmpSearchKey,!0),this.SelectItemsByGroupList(c.Stations,`按角色计算`,this.Docs4,!0,t.srcStationTypes,t.srcStations),this.SelectItemsByTree(c.Depts,`按部门计算`,this.Docs5,!0,t.srcDeptLazily,`0`,!0,``,!0),this.TextBox1_Name(c.SQL,`按SQL计算`,this.Docs6,`查询SQL`,`SELECT Count(*) FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo' `,`输入的SQL返回`),e!=`MyView`&&e!=`FlowORFrm`&&(this.AddGroup(`B`,`高级权限`),this.AddBlank(c.AnyOrgs,`所有组织`,this.AnyOrgs_Help),this.SelectItemsByList(c.SpecOrgs,`指定组织所有人员`,this.Docs4,!0,t.srcOrgs),this.SelectItemsByGroupList(c.SpecOrgStations,`指定组织的指定岗位`,this.SpecOrgStations_Help,!0,t.srcStationTypes,t.srcStations),this.SelectItemsByTree(c.SpecOrgDepts,`指定组织的指定部门`,this.Docs5,!0,t.srcDeptLazily,`0`,!0,``,!0))}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(t,r,l,u,d){let f=this.RefPKVal,p=new s;if(p.CtrlObj=this.RequestVal(`CtrlObj`),p.CtrlPKVal=f,p.CtrlModel=t,p.CtrlModelT=this.GetPageName(t),p.IDs=l,p.IDsT=u,p.OrgNo=i.OrgNo,p.MyPK=e.GenerGUID(),(t===c.Anyone||t===c.Adminer||t===c.AdminerAndAdmin2||t===c.AnyOrgs||t===c.SpecOrgs)&&(p.IDs=`无`,p.IDNames=`无`,p.MyPK=p.CtrlPKVal+`_`+t,await p.IsExits()==1))return a.info(`已经存在这个模式`),new n(o.DoNothing);let m=new Map([[c.Emps,`TS.GPM.PCenterEmp`],[c.Depts,`TS.GPM.PCenterDept`],[c.Stations,`TS.GPM.PCenterStation`],[c.SQL,`TS.GPM.PCenterSQL`],[c.SpecOrgStations,`TS.GPM.SpecOrgStation`],[c.SpecOrgs,`TS.GPM.SpecOrg`]]);return p.SetPara(`EnName`,m.get(t)||`None`),await p.Insert(),a.info(`创建成功`),new n(o.CloseAndReload)}Docs0=`
  #### 帮助
  - 所有人都可以有权限。
  #### 配置图
   ![输入图片说明](./resource/CCFast/GPM/PCenter/Img/Anyone.png "屏幕截图.png") 

`;Docs1=`
  #### 帮助
  - 只有管理员有权限。
  #### 配置图
  ![输入图片说明](./resource/CCFast/GPM/PCenter/Img/Admin.png "屏幕截图.png") 

  `;Docs2=`
  #### 帮助
  - 管理员和二级管理员有权限。
  #### 配置图
  ![输入图片说明](./resource/CCFast/GPM/PCenter/Img/AdminerAndAmin2.png "屏幕截图.png") 

  
  `;Docs3=`
  #### 帮助
  - 按选择的人员赋权。
  #### 配置图
  - ![输入图片说明](./resource/CCFast/GPM/PCenter/Img/Emp.png "屏幕截图.png") 
  `;Docs4=`
  #### 帮助
  - 按选择的角色人员赋权。
  #### 配置图
   ![输入图片说明](./resource/CCFast/GPM/PCenter/Img/Stations.png "屏幕截图.png") 
  `;Docs5=`
  #### 帮助
  - 按选择的部门人员赋权。
  #### 配置图
   ![输入图片说明](./resource/CCFast/GPM/PCenter/Img/Dept.png "屏幕截图.png") 
  `;Docs6=`
  #### 帮助
  - 自动抄送给要绑定的人员.1. 输入的SQL是一个查询语句，返回的一行的第一列数据。
  - 该数据大于0 ，就是真(可以拥有此权限)，否则就是假（不能操作此权限）。
  - SQL语句支持ccbpm的表达式，比如：SELECT count(*) FROM Port_Dept WHERE No='@WebUser.DeptNo'。
  #### 说明
  - @WebUser.No 当前登录的人员编号
  - @WebUser.DeptNo 当前登录的部门编号
  - @RDT 是当前日期， 比如：2020-01-01
  - @DateTime 是当前时间， 比如：2020-01-01 10:09
  #### 配置图
   ![输入图片说明](./resource/CCFast/GPM/PCenter/Img/Sql.png "屏幕截图.png") 
  `;AnyOrgs_Help=`
#### 所有组织
- **功能说明**: 设置权限为所有组织的人员都可以访问
- **适用场景**: 
  - 需要跨组织访问的场景
  - 需要所有组织共享的资源
- **注意事项**: 
  - 此权限范围最大
  - 所有组织的人员都可以访问
  - 请谨慎使用此权限
`;SpecOrgStations_Help=`
#### 指定组织的指定岗位
- **功能说明**: 设置权限为指定组织的指定岗位人员可以访问
- **操作步骤**:
  1. 选择岗位类型
  2. 选择具体的岗位
  3. 系统会自动创建权限规则
- **适用场景**: 
  - 需要跨组织但限制岗位的场景
  - 需要特定岗位访问的资源
- **注意事项**: 
  - 需要先选择组织
  - 然后选择该组织下的岗位
  - 只有指定组织的指定岗位人员可以访问
`};export{l as GPN_PCenter};