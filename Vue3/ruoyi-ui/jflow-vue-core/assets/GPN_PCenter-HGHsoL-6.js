var S=Object.defineProperty;var A=(n,r,e)=>r in n?S(n,r,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[r]=e;var o=(n,r,e)=>(A(n,typeof r!="symbol"?r+"":r,e),e);var P=(n,r,e)=>new Promise((C,c)=>{var p=t=>{try{a(e.next(t))}catch(m){c(m)}},D=t=>{try{a(e.throw(t))}catch(m){c(m)}},a=t=>t.done?C(t.value):Promise.resolve(t.value).then(p,D);a((e=e.apply(n,r)).next())});import{PCenter as G}from"./PCenter-BJkYP7wC.js";import{aX as d,ay as i,aq as h,ar as g}from"./entry/index-BMprQAxk-1716860382361.js";import I from"./DBAccess-CX4JAwUY.js";import{AuthType as s}from"./AuthType-BH7489sx.js";import{f as l}from"./antd-Bp9C0Vyj.js";import"./PowerCenter-D085IZe2.js";import"./vue-BELWaG5H.js";class f extends d{constructor(){super("GPN_PCenter");o(this,"Docs0",`
  #### 帮助
  - 所有人都可以有权限。
  #### 配置图
   ![输入图片说明](/src/CCFast/GPM/PCenter/Img/Anyone.png "屏幕截图.png") 

`);o(this,"Docs1",`
  #### 帮助
  - 只有管理员有权限。
  #### 配置图
  ![输入图片说明](/src/CCFast/GPM/PCenter/Img/Admin.png "屏幕截图.png") 

  `);o(this,"Docs2",`
  #### 帮助
  - 管理员和二级管理员有权限。
  #### 配置图
  ![输入图片说明](/src/CCFast/GPM/PCenter/Img/AdminerAndAmin2.png "屏幕截图.png") 

  
  `);o(this,"Docs3",`
  #### 帮助
  - 按选择的人员赋权。
  #### 配置图
  - ![输入图片说明](/src/CCFast/GPM/PCenter/Img/Emp.png "屏幕截图.png") 
  `);o(this,"Docs4",`
  #### 帮助
  - 按选择的角色人员赋权。
  #### 配置图
   ![输入图片说明](/src/CCFast/GPM/PCenter/Img/Stations.png "屏幕截图.png") 
  `);o(this,"Docs5",`
  #### 帮助
  - 按选择的部门人员赋权。
  #### 配置图
   ![输入图片说明](/src/CCFast/GPM/PCenter/Img/Dept.png "屏幕截图.png") 
  `);o(this,"Docs6",`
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
   ![输入图片说明](/src/CCFast/GPM/PCenter/Img/Sql.png "屏幕截图.png") 
  `);this.ForEntityClassID="TS.GPM.PCenter",this.PageTitle="新建权限"}Init(){this.AddGroup("A","新建权限"),this.AddBlank(s.Anyone,"所有人",this.Docs0),this.AddBlank(s.Adminer,"管理员",this.Docs1),this.AddBlank(s.AdminerAndAmin2,"管理员、二级管理员",this.Docs2),this.SelectItemsByTreeEns(s.Emps,"按人员计算",this.Docs3,!0,i.srcDeptLazily,"0",i.srcEmpLazily,"@No=账号@Name=名称@Tel=电话"),this.SelectItemsByGroupList(s.Stations,"按角色计算",this.Docs4,!0,i.srcStationTypes,i.srcStations),this.SelectItemsByTree(s.Depts,"按部门计算",this.Docs5,!0,i.srcDepts,i.srcDeptRoot),this.TextBox1_Name(s.SQL,"按SQL计算",this.Docs6,"查询SQL","SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo' ","输入的SQL返回")}GenerSorts(){return P(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,C,c,p,D){return P(this,null,function*(){const a=this.RefPKVal,t=new G;if(t.CtrlObj=this.RequestVal("CtrlObj"),t.CtrlPKVal=a,t.CtrlModel=e,t.CtrlModelT=this.GetPageName(e),t.IDs=c,t.IDNames=p,t.MyPK=I.GenerGUID(),(e===s.Anyone||e===s.Adminer||e===s.AdminerAndAmin2)&&(t.IDs="无",t.IDNames="无",t.MyPK=t.CtrlPKVal+"_"+e,(yield t.IsExits())==!0)){l.info("已经存在这个模式");return}const m=new Map([[s.Emps,"TS.GPM.PCenterEmp"],[s.Depts,"TS.GPM.PCenterDept"],[s.Stations,"TS.GPM.PCenterStation"],[s.SQL,"TS.GPM.PCenterSQL"]]);return t.SetPara("EnName",m.get(e)||"None"),yield t.Insert(),l.info("创建成功"),new h(g.CloseAndReload)})}}export{f as GPN_PCenter};
