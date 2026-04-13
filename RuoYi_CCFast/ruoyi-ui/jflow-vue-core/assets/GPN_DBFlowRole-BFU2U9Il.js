import{Eg as e,GM as t,dP as n,fP as r,rF as i}from"./mobile-app-CtoiDAbU.js";var a=class extends r{constructor(){super(`GPN_DBFlowRole`),this.ForEntityClassID=`TS.CCBill.DBRole`,this.PageTitle=`数据权限规则`}async GenerSorts(){return Promise.resolve([])}async Init(){this.AddGroup(`A`,`数据权限规则`),this.AddBlank(`SelfOnly`,`只能查看自己创建的流程`,this.None),this.AddIcon(`icon-user`,`SelfOnly`),this.AddBlank(`DeptOnly`,`本部门的人员可以查看本部门的流程`,this.None),this.AddIcon(`icon-user-follow`,`DeptOnly`),this.AddBlank(`DeptLeader`,`部门负责人可以查看本部门的里流程`,this.DeptLeader),this.AddIcon(`icon-user-following`,`DeptLeader`),this.AddBlank(`ByStations`,`指定岗位下的人员可以查看全部流程`,this.None),this.AddIcon(`icon-people`,`ByStations`),this.AddBlank(`ByDepts`,`指定部门下的人员可以查看编辑数据全部流程`,this.None),this.AddIcon(`icon-people`,`ByDepts`),this.AddBlank(`ByEmps`,`指定人员可以查看编辑数据全部流程`,this.None)}async Save_TextBox_X(r,a,o,s,c){let l=r||``,u=this.RefPKVal,d=this.RequestVal(`DBRole`);d||=`DBList`;let f=new e;if(f.MyPK=u+`_`+l+`_`+d,await f.RetrieveFromDBSources()===1)return new n(i.Message,`该选项已经存在，请点击修改。`);f.FrmID=u,f.MarkID=l,f.DBRole=d,f.MarkName=this.GetPageName(l),f.Docs=`无`;let p=`TS.CCBill.DBRole`;return l===`ByStations`&&(p=`TS.CCBill.DBRoleStation`),l===`ByDepts`&&(p=`TS.CCBill.DBRoleDept`),l===`ByEmps`&&(p=`TS.CCBill.DBRoleEmp`),f.SetPara(`EnName`,p),await f.Insert(),new n(i.GoToUrl,t.UrlEn(p,f.MyPK))}DeptLeader=`
  #### 帮助
  - 部门负责人的数据存储在:  Port_Dept.Leader字段
`;None=`
  #### 帮助
  - 控制的内容为,列表查看权限控制.
  - 数据权限的控制方式有菜单栏里几种.
  #### 控制解析规则.
  1. 首先判断当前登录人员是否有查看全局的权限?
  1. 其次判断按部门权限.
  1. 最后判断人员权限.
  #### 可以查看全部数据的权限规则
  1. 控制权限数据为 0 条记录.
  1. 按照岗位，部门判断有任何一个条件成立.
`};export{a as GPN_DBFlowRole};