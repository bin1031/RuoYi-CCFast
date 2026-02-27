var g=Object.defineProperty;var h=(i,r,e)=>r in i?g(i,r,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[r]=e;var n=(i,r,e)=>h(i,typeof r!="symbol"?r+"":r,e);var m=(i,r,e)=>new Promise((l,a)=>{var S=t=>{try{c(e.next(t))}catch(p){a(p)}},P=t=>{try{c(e.throw(t))}catch(p){a(p)}},c=t=>t.done?l(t.value):Promise.resolve(t.value).then(S,P);c((e=e.apply(i,r)).next())});import{PCenter as A}from"./PCenter-lBIa8GRF.js";import{X as y,y as o,W as G,D as d,G as C,k as D}from"./entry/index-D1KiW6Ye-1772173619516.js";import{AuthType as s}from"./AuthType-CrkD6Sy7.js";import{b as u}from"./antd-CUTIsBG-.js";import"./PowerCenter-BpNmIED5.js";import"./vue-B_nnECRD.js";class B extends y{constructor(){super("GPN_PCenter");n(this,"Docs0",`
  #### 帮助
  - 所有人都可以有权限。
  #### 配置图
   ![输入图片说明](./resource/CCFast/GPM/PCenter/Img/Anyone.png "屏幕截图.png") 

`);n(this,"Docs1",`
  #### 帮助
  - 只有管理员有权限。
  #### 配置图
  ![输入图片说明](./resource/CCFast/GPM/PCenter/Img/Admin.png "屏幕截图.png") 

  `);n(this,"Docs2",`
  #### 帮助
  - 管理员和二级管理员有权限。
  #### 配置图
  ![输入图片说明](./resource/CCFast/GPM/PCenter/Img/AdminerAndAmin2.png "屏幕截图.png") 

  
  `);n(this,"Docs3",`
  #### 帮助
  - 按选择的人员赋权。
  #### 配置图
  - ![输入图片说明](./resource/CCFast/GPM/PCenter/Img/Emp.png "屏幕截图.png") 
  `);n(this,"Docs4",`
  #### 帮助
  - 按选择的角色人员赋权。
  #### 配置图
   ![输入图片说明](./resource/CCFast/GPM/PCenter/Img/Stations.png "屏幕截图.png") 
  `);n(this,"Docs5",`
  #### 帮助
  - 按选择的部门人员赋权。
  #### 配置图
   ![输入图片说明](./resource/CCFast/GPM/PCenter/Img/Dept.png "屏幕截图.png") 
  `);n(this,"Docs6",`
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
  `);n(this,"AnyOrgs_Help",`
#### 所有组织
- **功能说明**: 设置权限为所有组织的人员都可以访问
- **适用场景**: 
  - 需要跨组织访问的场景
  - 需要所有组织共享的资源
- **注意事项**: 
  - 此权限范围最大
  - 所有组织的人员都可以访问
  - 请谨慎使用此权限
`);n(this,"SpecOrgStations_Help",`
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
`);this.ForEntityClassID="TS.GPM.PCenter",this.PageTitle="新建权限"}Init(){const e=this.RequestVal("CtrlObj");this.AddGroup("A","本组织权限"),e!="FlowORFrm"&&this.AddBlank(s.Anyone,"所有人(本组织)",this.Docs0),this.AddBlank(s.Adminer,"管理员",this.Docs1),this.AddBlank(s.AdminerAndAdmin2,"管理员、二级管理员",this.Docs2),this.SelectItemsByTreeEns(s.Emps,"按人员计算",this.Docs3,!0,o.srcDeptLazily,"0",o.srcEmpLazily,"",!0,o.srcEmpSearchKey,!0),this.SelectItemsByGroupList(s.Stations,"按角色计算",this.Docs4,!0,o.srcStationTypes,o.srcStations),this.SelectItemsByTree(s.Depts,"按部门计算",this.Docs5,!0,o.srcDeptLazily,"0",!0,"",!0),this.TextBox1_Name(s.SQL,"按SQL计算",this.Docs6,"查询SQL","SELECT Count(*) FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo' ","输入的SQL返回"),e!="MyView"&&e!="FlowORFrm"&&(this.AddGroup("B","高级权限"),this.AddBlank(s.AnyOrgs,"所有组织",this.AnyOrgs_Help),this.SelectItemsByList(s.SpecOrgs,"指定组织所有人员",this.Docs4,!0,o.srcOrgs),this.SelectItemsByGroupList(s.SpecOrgStations,"指定组织的指定岗位",this.SpecOrgStations_Help,!0,o.srcStationTypes,o.srcStations),this.SelectItemsByTree(s.SpecOrgDepts,"指定组织的指定部门",this.Docs5,!0,o.srcDeptLazily,"0",!0,"",!0))}GenerSorts(){return m(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,l,a,S,P){return m(this,null,function*(){const c=this.RefPKVal,t=new A;if(t.CtrlObj=this.RequestVal("CtrlObj"),t.CtrlPKVal=c,t.CtrlModel=e,t.CtrlModelT=this.GetPageName(e),t.IDs=a,t.IDsT=S,t.OrgNo=G.OrgNo,t.MyPK=d.GenerGUID(),(e===s.Anyone||e===s.Adminer||e===s.AdminerAndAdmin2||e===s.AnyOrgs||e===s.SpecOrgs)&&(t.IDs="无",t.IDNames="无",t.MyPK=t.CtrlPKVal+"_"+e,(yield t.IsExits())==!0))return u.info("已经存在这个模式"),new C(D.DoNothing);const p=new Map([[s.Emps,"TS.GPM.PCenterEmp"],[s.Depts,"TS.GPM.PCenterDept"],[s.Stations,"TS.GPM.PCenterStation"],[s.SQL,"TS.GPM.PCenterSQL"],[s.SpecOrgStations,"TS.GPM.SpecOrgStation"],[s.SpecOrgs,"TS.GPM.SpecOrg"]]);return t.SetPara("EnName",p.get(e)||"None"),yield t.Insert(),u.info("创建成功"),new C(D.CloseAndReload)})}}export{B as GPN_PCenter};
