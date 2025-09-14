var p=Object.defineProperty;var c=(i,o,e)=>o in i?p(i,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[o]=e;var B=(i,o,e)=>c(i,typeof o!="symbol"?o+"":o,e);var r=(i,o,e)=>new Promise((d,a)=>{var D=s=>{try{l(e.next(s))}catch(t){a(t)}},h=s=>{try{l(e.throw(s))}catch(t){a(t)}},l=s=>s.done?d(s.value):Promise.resolve(s.value).then(D,h);l((e=e.apply(i,o)).next())});import{P as m,G as y,k as R,q as u}from"./entry/index-D6-ypoeZ-1757859415989.js";import{DBRole as P}from"./DBRole-BSJ24WzH.js";import"./vue-Csu46N3s.js";import"./antd-Bb2oDYpU.js";class I extends m{constructor(){super("GPN_DBFlowRole");B(this,"DeptLeader",`
  #### 帮助
  - 部门负责人的数据存储在:  Port_Dept.Leader字段
`);B(this,"None",`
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
`);this.ForEntityClassID="TS.CCBill.DBRole",this.PageTitle="数据权限规则"}GenerSorts(){return r(this,null,function*(){return Promise.resolve([])})}Init(){return r(this,null,function*(){this.AddGroup("A","数据权限规则"),this.AddBlank("SelfOnly","只能查看自己创建的流程",this.None),this.AddIcon("SelfOnly","icon-user"),this.AddBlank("DeptOnly","本部门的人员可以查看本部门的流程",this.None),this.AddIcon("ByEmps","icon-user-follow"),this.AddBlank("DeptLeader","部门负责人可以查看本部门的里流程",this.DeptLeader),this.AddIcon("DeptLeader","icon-user-following"),this.AddBlank("ByStations","指定岗位下的人员可以查看全部流程",this.None),this.AddIcon("ByStations","icon-people"),this.AddBlank("ByDepts","指定部门下的人员可以查看编辑数据全部流程",this.None),this.AddIcon("ByDepts","icon-people"),this.AddBlank("ByEmps","指定人员可以查看编辑数据全部流程",this.None)})}Save_TextBox_X(e,d,a,D,h){return r(this,null,function*(){const l=this.RequestVal("RefPKVal");let s=this.RequestVal("DBRole");s&&(s="DBList");const t=new P;if(t.MyPK=l+"_"+e+"_"+s,alert(t.MyPK),(yield t.RetrieveFromDBSources())==1){alert("该选项已经存在,请点击修改.");return}t.FrmID=l,t.MarkID=e,t.DBRole="DBList",t.MarkName=this.GetPageName(e),t.Docs="无";let n="TS.CCBill.DBRole";return e=="ByStations"&&(n="TS.CCBill.DBRoleStation"),e=="ByDepts"&&(n="TS.CCBill.DBRoleDept"),e=="ByEmps"&&(n="TS.CCBill.DBRoleEmp"),t.SetPara("EnName",n),yield t.Insert(),new y(R.GoToUrl,u.UrlEn(n,t.MyPK))})}}export{I as GPN_DBFlowRole};
