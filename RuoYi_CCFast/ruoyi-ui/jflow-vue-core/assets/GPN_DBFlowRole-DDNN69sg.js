var y=Object.defineProperty;var N=(n,t,e)=>t in n?y(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var d=(n,t,e)=>N(n,typeof t!="symbol"?t+"":t,e);var a=(n,t,e)=>new Promise((D,B)=>{var p=s=>{try{o(e.next(s))}catch(l){B(l)}},h=s=>{try{o(e.throw(s))}catch(l){B(l)}},o=s=>s.done?D(s.value):Promise.resolve(s.value).then(p,h);o((e=e.apply(n,t)).next())});import{X as R,G as c,k as m,r as S}from"./entry/index-D1KiW6Ye-1772173619516.js";import{DBRole as u}from"./DBRole-B6JKZcY7.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";class G extends R{constructor(){super("GPN_DBFlowRole");d(this,"DeptLeader",`
  #### 帮助
  - 部门负责人的数据存储在:  Port_Dept.Leader字段
`);d(this,"None",`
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
`);this.ForEntityClassID="TS.CCBill.DBRole",this.PageTitle="数据权限规则"}GenerSorts(){return a(this,null,function*(){return Promise.resolve([])})}Init(){return a(this,null,function*(){this.AddGroup("A","数据权限规则"),this.AddBlank("SelfOnly","只能查看自己创建的流程",this.None),this.AddIcon("icon-user","SelfOnly"),this.AddBlank("DeptOnly","本部门的人员可以查看本部门的流程",this.None),this.AddIcon("icon-user-follow","DeptOnly"),this.AddBlank("DeptLeader","部门负责人可以查看本部门的里流程",this.DeptLeader),this.AddIcon("icon-user-following","DeptLeader"),this.AddBlank("ByStations","指定岗位下的人员可以查看全部流程",this.None),this.AddIcon("icon-people","ByStations"),this.AddBlank("ByDepts","指定部门下的人员可以查看编辑数据全部流程",this.None),this.AddIcon("icon-people","ByDepts"),this.AddBlank("ByEmps","指定人员可以查看编辑数据全部流程",this.None)})}Save_TextBox_X(e,D,B,p,h){return a(this,null,function*(){const o=e||"",s=this.RefPKVal;let l=this.RequestVal("DBRole");l||(l="DBList");const i=new u;if(i.MyPK=s+"_"+o+"_"+l,(yield i.RetrieveFromDBSources())===1)return new c(m.Message,"该选项已经存在，请点击修改。");i.FrmID=s,i.MarkID=o,i.DBRole=l,i.MarkName=this.GetPageName(o),i.Docs="无";let r="TS.CCBill.DBRole";return o==="ByStations"&&(r="TS.CCBill.DBRoleStation"),o==="ByDepts"&&(r="TS.CCBill.DBRoleDept"),o==="ByEmps"&&(r="TS.CCBill.DBRoleEmp"),i.SetPara("EnName",r),yield i.Insert(),new c(m.GoToUrl,S.UrlEn(r,i.MyPK))})}}export{G as GPN_DBFlowRole};
