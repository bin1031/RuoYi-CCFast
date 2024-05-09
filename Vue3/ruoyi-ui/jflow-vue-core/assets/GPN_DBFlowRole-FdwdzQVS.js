var D=Object.defineProperty;var h=(r,i,t)=>i in r?D(r,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[i]=t;var m=(r,i,t)=>(h(r,typeof i!="symbol"?i+"":i,t),t);var n=(r,i,t)=>new Promise((a,p)=>{var B=o=>{try{s(t.next(o))}catch(e){p(e)}},d=o=>{try{s(t.throw(o))}catch(e){p(e)}},s=o=>o.done?a(o.value):Promise.resolve(o.value).then(B,d);s((t=t.apply(r,i)).next())});import{PageBaseGroupNew as c,GPNReturnObj as y,GPNReturnType as R}from"./PageBaseGroupNew-C1f2Dqas.js";import{DBRole as u}from"./DBRole-Bq4xzCTY.js";import{GloComm as S}from"./GloComm-DbmZApo7.js";import"./Group-D-E0jV6Y.js";import"./Page-BJaEdL3h.js";import"./EnumLab-mdeofZu2.js";import"./entry/index-BSHCvnYS-1715227668914.js";import"./vue-BELWaG5H.js";import"./antd-CNeq-Lum.js";import"./UAC-BLq0l7mQ.js";import"./Map-DaJJGl-W.js";import"./Attrs-B3EJItRE.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-5-n6SgZE.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-BCt6vpgE.js";import"./EnMapExt-DiN_7kQJ.js";import"./EntityMyPK-CjrjYcEL.js";import"./Entities-CcpKESzn.js";import"./EntityNoName-0NWMTgM7.js";import"./BSEntity-BjZ0MsOq.js";import"./Events-D9tOL1Ad.js";import"./FrmTrack-BN2ze9dg.js";import"./DBAccess-Doz6vvk5.js";class J extends c{constructor(){super("GPN_DBFlowRole");m(this,"DeptLeader",`
  #### 帮助
  - 部门负责人的数据存储在:  Port_Dept.Leader字段
`);m(this,"None",`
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
`);this.ForEntityClassID="TS.CCBill.DBRole",this.PageTitle="数据权限规则"}GenerSorts(){return n(this,null,function*(){return Promise.resolve([])})}Init(){return n(this,null,function*(){this.AddGroup("A","数据权限规则"),this.AddBlank("SelfOnly","只能查看自己创建的流程",this.None),this.AddIcon("SelfOnly","icon-user"),this.AddBlank("DeptOnly","本部门的人员可以查看本部门的流程",this.None),this.AddIcon("ByEmps","icon-user-follow"),this.AddBlank("DeptLeader","部门负责人可以查看本部门的里流程",this.DeptLeader),this.AddIcon("DeptLeader","icon-user-following"),this.AddBlank("ByStations","指定岗位下的人员可以查看全部流程",this.None),this.AddIcon("ByStations","icon-people"),this.AddBlank("ByDepts","指定部门下的人员可以查看编辑数据全部流程",this.None),this.AddIcon("ByDepts","icon-people"),this.AddBlank("ByEmps","指定人员可以查看编辑数据全部流程",this.None)})}Save_TextBox_X(t,a,p,B,d){return n(this,null,function*(){const s=this.RequestVal("RefPKVal");let o=this.RequestVal("DBRole");o&&(o="DBList");const e=new u;if(e.MyPK=s+"_"+t+"_"+o,alert(e.MyPK),(yield e.RetrieveFromDBSources())==1){alert("该选项已经存在,请点击修改.");return}e.FrmID=s,e.MarkID=t,e.DBRole="DBList",e.MarkName=this.GetPageName(t),e.Docs="无";let l="TS.CCBill.DBRole";return t=="ByStations"&&(l="TS.CCBill.DBRoleStation"),t=="ByDepts"&&(l="TS.CCBill.DBRoleDept"),t=="ByEmps"&&(l="TS.CCBill.DBRoleEmp"),e.SetPara("EnName",l),yield e.Insert(),new y(R.GoToUrl,S.UrlEn(l,e.MyPK))})}}export{J as GPN_DBFlowRole};
