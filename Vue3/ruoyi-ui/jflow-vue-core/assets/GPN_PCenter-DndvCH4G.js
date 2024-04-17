var S=Object.defineProperty;var G=(o,s,e)=>s in o?S(o,s,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[s]=e;var n=(o,s,e)=>(G(o,typeof s!="symbol"?s+"":s,e),e);var P=(o,s,e)=>new Promise((C,a)=>{var c=t=>{try{m(e.next(t))}catch(p){a(p)}},D=t=>{try{m(e.throw(t))}catch(p){a(p)}},m=t=>t.done?C(t.value):Promise.resolve(t.value).then(c,D);m((e=e.apply(o,s)).next())});import{PCenter as A}from"./PCenter-sYbdjLOq.js";import{PageBaseGroupNew as d,GPNReturnObj as h,GPNReturnType as g}from"./PageBaseGroupNew-DfUdnV5x.js";import I from"./DBAccess-BDE-304E.js";import{G as i}from"./DataType-D4WUbkqR.js";import{AuthType as r}from"./AuthType-BH7489sx.js";import{f as l}from"./antd-CCCkxUT9.js";import"./UAC-CDxo8lnT.js";import"./entry/index-CQmH7rRW-1713343369009.js";import"./vue-D_JyjWda.js";import"./Map-R7LKWN_C.js";import"./Attrs-BfoAXiGu.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-BHMeXQ49.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-Dz9IKQHU.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-CewCwZkY.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-5S60Bf7R.js";import"./EnMapExt-CUbHpOJ7.js";import"./EntityMyPK-DhpZMrPv.js";import"./Entities-Dh922teF.js";import"./EntityNoName-Dlr8WPKc.js";import"./BSEntity-BP3vbkx3.js";import"./Events-D9tOL1Ad.js";import"./PowerCenter-BPO2buRi.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";class et extends d{constructor(){super("GPN_PCenter");n(this,"Docs0",`
  #### 帮助
  - 所有人都可以有权限。
  #### 配置图
   ![输入图片说明](/src/CCFast/GPM/PCenter/Img/Anyone.png "屏幕截图.png") 

`);n(this,"Docs1",`
  #### 帮助
  - 只有管理员有权限。
  #### 配置图
  ![输入图片说明](/src/CCFast/GPM/PCenter/Img/Admin.png "屏幕截图.png") 

  `);n(this,"Docs2",`
  #### 帮助
  - 管理员和二级管理员有权限。
  #### 配置图
  ![输入图片说明](/src/CCFast/GPM/PCenter/Img/AdminerAndAmin2.png "屏幕截图.png") 

  
  `);n(this,"Docs3",`
  #### 帮助
  - 按选择的人员赋权。
  #### 配置图
  - ![输入图片说明](/src/CCFast/GPM/PCenter/Img/Emp.png "屏幕截图.png") 
  `);n(this,"Docs4",`
  #### 帮助
  - 按选择的角色人员赋权。
  #### 配置图
   ![输入图片说明](/src/CCFast/GPM/PCenter/Img/Stations.png "屏幕截图.png") 
  `);n(this,"Docs5",`
  #### 帮助
  - 按选择的部门人员赋权。
  #### 配置图
   ![输入图片说明](/src/CCFast/GPM/PCenter/Img/Dept.png "屏幕截图.png") 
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
   ![输入图片说明](/src/CCFast/GPM/PCenter/Img/Sql.png "屏幕截图.png") 
  `);this.ForEntityClassID="TS.GPM.PCenter",this.PageTitle="新建权限"}Init(){this.AddGroup("A","新建权限"),this.AddBlank(r.Anyone,"所有人",this.Docs0),this.AddBlank(r.Adminer,"管理员",this.Docs1),this.AddBlank(r.AdminerAndAmin2,"管理员、二级管理员",this.Docs2),this.SelectItemsByTreeEns(r.Emps,"按人员计算",this.Docs3,!0,i.srcDeptLazily,"0",i.srcEmpLazily,"@No=账号@Name=名称@Tel=电话"),this.SelectItemsByGroupList(r.Stations,"按角色计算",this.Docs4,!0,i.srcStationTypes,i.srcStations),this.SelectItemsByTree(r.Depts,"按部门计算",this.Docs5,!0,i.srcDepts,i.srcDeptRoot),this.TextBox1_Name(r.SQL,"按SQL计算",this.Docs6,"查询SQL","SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo' ","输入的SQL返回")}GenerSorts(){return P(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,C,a,c,D){return P(this,null,function*(){const m=this.RefPKVal,t=new A;if(t.CtrlObj=this.RequestVal("CtrlObj"),t.CtrlPKVal=m,t.CtrlModel=e,t.CtrlModelT=this.GetPageName(e),t.IDs=a,t.IDNames=c,t.MyPK=I.GenerGUID(),(e===r.Anyone||e===r.Adminer||e===r.AdminerAndAmin2)&&(t.IDs="无",t.IDNames="无",t.MyPK=t.CtrlPKVal+"_"+e,(yield t.IsExits())==!0)){l.info("已经存在这个模式");return}const p=new Map([[r.Emps,"TS.GPM.PCenterEmp"],[r.Depts,"TS.GPM.PCenterDept"],[r.Stations,"TS.GPM.PCenterStation"],[r.SQL,"TS.GPM.PCenterSQL"]]);return t.SetPara("EnName",p.get(e)||"None"),yield t.Insert(),l.info("创建成功"),new h(g.CloseAndReload)})}}export{et as GPN_PCenter};
