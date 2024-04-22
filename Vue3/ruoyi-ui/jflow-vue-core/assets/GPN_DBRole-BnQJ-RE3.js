var D=Object.defineProperty;var h=(r,i,t)=>i in r?D(r,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[i]=t;var m=(r,i,t)=>(h(r,typeof i!="symbol"?i+"":i,t),t);var l=(r,i,t)=>new Promise((a,p)=>{var B=o=>{try{s(t.next(o))}catch(e){p(e)}},d=o=>{try{s(t.throw(o))}catch(e){p(e)}},s=o=>o.done?a(o.value):Promise.resolve(o.value).then(B,d);s((t=t.apply(r,i)).next())});import{DBRole as c}from"./DBRole-B919pXsE.js";import{PageBaseGroupNew as y,GPNReturnObj as R,GPNReturnType as u}from"./PageBaseGroupNew-C98cbsB7.js";import{GloComm as S}from"./GloComm-DQKIee4q.js";import"./UAC-Bf0Kp6Qe.js";import"./entry/index-Cd3mirsX-1713775451301.js";import"./vue-D_JyjWda.js";import"./antd-C_yzycpo.js";import"./Map-DTegMGFL.js";import"./Attrs-DIeNkkQx.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-DaPlIJbU.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D18E1nqa.js";import"./EnMapExt-BqT6MgMp.js";import"./EntityMyPK-CpIVflHZ.js";import"./Entities-CpXplQzw.js";import"./EntityNoName-VgCDnIhS.js";import"./BSEntity-CuNDulLz.js";import"./Events-D9tOL1Ad.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";import"./FrmTrack-Dgf7qntE.js";import"./DBAccess-DA3mfcIE.js";class J extends y{constructor(){super("GPN_DBRole");m(this,"DeptLeader",`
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
`);this.ForEntityClassID="TS.CCBill.DBRole",this.PageTitle="数据权限规则"}GenerSorts(){return l(this,null,function*(){return Promise.resolve([])})}Init(){return l(this,null,function*(){this.AddGroup("A","数据权限规则"),this.AddBlank("SelfOnly","只能查看自己创建的数据",this.None),this.AddBlank("DeptOnly","本部门的人员可以查看本部门的数据",this.None),this.AddBlank("DeptLeader","部门负责人可以查看本部门的数据",this.DeptLeader),this.AddBlank("ByStations","指定岗位下的人员可以查看全部数据",this.None),this.AddBlank("ByDepts","指定部门下的人员可以查看编辑数据全部数据",this.None),this.AddBlank("ByEmps","指定人员可以查看编辑数据全部数据",this.None),this.AddIcon("SelfOnly","icon-user"),this.AddIcon("ByEmps","icon-user-follow"),this.AddIcon("ByDepts","icon-people"),this.AddIcon("ByStations","icon-people"),this.AddIcon("DeptLeader","icon-user-following")})}Save_TextBox_X(t,a,p,B,d){return l(this,null,function*(){const s=this.RequestVal("RefPKVal");let o=this.RequestVal("DBRole");o&&(o="DBList");const e=new c;if(e.MyPK=s+"_"+t+"_"+o,(yield e.RetrieveFromDBSources())==1){alert("该选项【"+e.MyPK+"】已经存在,请点击修改.");return}e.FrmID=s,e.MarkID=t,e.DBRole="DBList",e.MarkName=this.GetPageName(t),e.Docs="无";let n="TS.CCBill.DBRole";return t=="ByStations"&&(n="TS.CCBill.DBRoleStation"),t=="ByDepts"&&(n="TS.CCBill.DBRoleDept"),t=="ByEmps"&&(n="TS.CCBill.DBRoleEmp"),e.SetPara("EnName",n),yield e.Insert(),new R(u.GoToUrl,S.UrlEn(n,e.MyPK))})}}export{J as GPN_DBRole};
