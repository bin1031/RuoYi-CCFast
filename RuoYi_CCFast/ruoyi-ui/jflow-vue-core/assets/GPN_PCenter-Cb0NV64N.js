var D=Object.defineProperty;var u=(o,r,e)=>r in o?D(o,r,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[r]=e;var i=(o,r,e)=>u(o,typeof r!="symbol"?r+"":r,e);var S=(o,r,e)=>new Promise((P,a)=>{var m=t=>{try{c(e.next(t))}catch(p){a(p)}},l=t=>{try{c(e.throw(t))}catch(p){a(p)}},c=t=>t.done?P(t.value):Promise.resolve(t.value).then(m,l);c((e=e.apply(o,r)).next())});import{PCenter as h}from"./PCenter-B4BV-EUm.js";import{V as g,y as n,W as d,D as G,G as A,k as y}from"./entry/index-BxABNOAN-1767487484436.js";import{AuthType as s}from"./AuthType-CrkD6Sy7.js";import{b as C}from"./antd-D6ttgieH.js";import"./PowerCenter-CV_GqKwp.js";import"./vue-3QyFLXOr.js";class B extends g{constructor(){super("GPN_PCenter");i(this,"Docs0",`
  #### 帮助
  - 所有人都可以有权限。
  #### 配置图
   ![输入图片说明](./resource/CCFast/GPM/PCenter/Img/Anyone.png "屏幕截图.png") 

`);i(this,"Docs1",`
  #### 帮助
  - 只有管理员有权限。
  #### 配置图
  ![输入图片说明](./resource/CCFast/GPM/PCenter/Img/Admin.png "屏幕截图.png") 

  `);i(this,"Docs2",`
  #### 帮助
  - 管理员和二级管理员有权限。
  #### 配置图
  ![输入图片说明](./resource/CCFast/GPM/PCenter/Img/AdminerAndAmin2.png "屏幕截图.png") 

  
  `);i(this,"Docs3",`
  #### 帮助
  - 按选择的人员赋权。
  #### 配置图
  - ![输入图片说明](./resource/CCFast/GPM/PCenter/Img/Emp.png "屏幕截图.png") 
  `);i(this,"Docs4",`
  #### 帮助
  - 按选择的角色人员赋权。
  #### 配置图
   ![输入图片说明](./resource/CCFast/GPM/PCenter/Img/Stations.png "屏幕截图.png") 
  `);i(this,"Docs5",`
  #### 帮助
  - 按选择的部门人员赋权。
  #### 配置图
   ![输入图片说明](./resource/CCFast/GPM/PCenter/Img/Dept.png "屏幕截图.png") 
  `);i(this,"Docs6",`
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
  `);this.ForEntityClassID="TS.GPM.PCenter",this.PageTitle="新建权限"}Init(){const e=this.RequestVal("CtrlObj");this.AddGroup("A","本组织权限"),e!="FlowORFrm"&&this.AddBlank(s.Anyone,"所有人(本组织)",this.Docs0),this.AddBlank(s.Adminer,"管理员",this.Docs1),this.AddBlank(s.AdminerAndAdmin2,"管理员、二级管理员",this.Docs2),this.SelectItemsByTreeEns(s.Emps,"按人员计算",this.Docs3,!0,n.srcDeptLazily,"0",n.srcEmpLazily,"",!0,n.srcEmpSearchKey,!0),this.SelectItemsByGroupList(s.Stations,"按角色计算",this.Docs4,!0,n.srcStationTypes,n.srcStations),this.SelectItemsByTree(s.Depts,"按部门计算",this.Docs5,!0,n.srcDeptLazily,"0",!0,"",!0),this.TextBox1_Name(s.SQL,"按SQL计算",this.Docs6,"查询SQL","SELECT Count(*) FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo' ","输入的SQL返回"),e!="MyView"&&e!="FlowORFrm"&&(this.AddGroup("B","高级权限"),this.AddBlank(s.AnyOrgs,"所有组织",this.HelpUn),this.SelectItemsByList(s.SpecOrgs,"指定组织所有人员",this.Docs4,!0,n.srcOrgs),this.SelectItemsByGroupList(s.SpecOrgStations,"指定组织的指定岗位",this.HelpTodo,!0,n.srcStationTypes,n.srcStations),this.SelectItemsByTree(s.SpecOrgDepts,"指定组织的指定部门",this.Docs5,!0,n.srcDeptLazily,"0",!0,"",!0))}GenerSorts(){return S(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,P,a,m,l){return S(this,null,function*(){const c=this.RefPKVal,t=new h;if(t.CtrlObj=this.RequestVal("CtrlObj"),t.CtrlPKVal=c,t.CtrlModel=e,t.CtrlModelT=this.GetPageName(e),t.IDs=a,t.IDsT=m,t.OrgNo=d.OrgNo,t.MyPK=G.GenerGUID(),(e===s.Anyone||e===s.Adminer||e===s.AdminerAndAdmin2||e===s.AnyOrgs||e===s.SpecOrgs)&&(t.IDs="无",t.IDNames="无",t.MyPK=t.CtrlPKVal+"_"+e,(yield t.IsExits())==!0)){C.info("已经存在这个模式");return}const p=new Map([[s.Emps,"TS.GPM.PCenterEmp"],[s.Depts,"TS.GPM.PCenterDept"],[s.Stations,"TS.GPM.PCenterStation"],[s.SQL,"TS.GPM.PCenterSQL"],[s.SpecOrgStations,"TS.GPM.SpecOrgStation"],[s.SpecOrgs,"TS.GPM.SpecOrg"]]);return t.SetPara("EnName",p.get(e)||"None"),yield t.Insert(),C.info("创建成功"),new A(y.CloseAndReload)})}}export{B as GPN_PCenter};
