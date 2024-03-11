var d=Object.defineProperty;var D=(r,e,o)=>e in r?d(r,e,{enumerable:!0,configurable:!0,writable:!0,value:o}):r[e]=o;var p=(r,e,o)=>(D(r,typeof e!="symbol"?e+"":e,o),o);var n=(r,e,o)=>new Promise((m,l)=>{var a=t=>{try{s(o.next(t))}catch(i){l(i)}},B=t=>{try{s(o.throw(t))}catch(i){l(i)}},s=t=>t.done?m(t.value):Promise.resolve(t.value).then(a,B);s((o=o.apply(r,e)).next())});import{PageBaseGroupNew as h,GPNReturnObj as c,GPNReturnType as y}from"./PageBaseGroupNew-CKe3hy1Y.js";import{DBRole as S}from"./DBRole-DE-rJXRR.js";import{GloComm as u}from"./GloComm-DfQApfOM.js";import"./Group-D-E0jV6Y.js";import"./Page-VNcEBa-D.js";import"./EnumLab-mdeofZu2.js";import"./entry/index-BPOj_xeY-1710129341684.js";import"./vue-B0MSvQD-.js";import"./antd-VpienqVS.js";import"./UAC-CJnUDkUl.js";import"./Map-CLwG4W0y.js";import"./Attrs-dcm49MEw.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-C5GXGwio.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-8n-EjYlj.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-pupUsr-v.js";import"./RefMethod-CMdZNb9i.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-CR_tcwpR.js";import"./EnMapExt-MUEw1q_z.js";import"./EntityMyPK-BnqUziEV.js";import"./Entities-DavnJT3l.js";import"./FrmTrack-Dr9CQKlX.js";import"./DBAccess--t_dwML8.js";class Q extends h{constructor(){super("GPN_DBFlowRole");p(this,"DeptLeader",`
  #### 帮助
  - 部门负责人的数据存储在:  Port_Dept.Leader字段
`);p(this,"None",`
  #### 帮助
  - 控制的内容为,列表查看权限控制.
  - 数据权限的控制方式有菜单栏里几种.
  #### 控制解析规则.
  1. 首先判断当前登陆人员是否有查看全局的权限?
  1. 其次判断按部门权限.
  1. 最后判断人员权限.
  #### 可以查看全部数据的权限规则
  1. 控制权限数据为 0 条记录.
  1. 按照岗位，部门判断有任何一个条件成立.
`);this.ForEntityClassID="TS.CCBill.DBRole",this.PageTitle="数据权限规则"}GenerSorts(){return n(this,null,function*(){return Promise.resolve([])})}Init(){return n(this,null,function*(){this.AddGroup("A","数据权限规则"),this.AddBlank("SelfOnly","只能查看自己创建的流程",this.None),this.AddIcon("SelfOnly","icon-user"),this.AddBlank("DeptOnly","本部门的人员可以查看本部门的流程",this.None),this.AddIcon("ByEmps","icon-user-follow"),this.AddBlank("DeptLeader","部门负责人可以查看本部门的里流程",this.DeptLeader),this.AddIcon("DeptLeader","icon-user-following"),this.AddBlank("ByStations","指定岗位下的人员可以查看全部流程",this.None),this.AddIcon("ByStations","icon-people"),this.AddBlank("ByDepts","指定部门下的人员可以查看编辑数据全部流程",this.None),this.AddIcon("ByDepts","icon-people"),this.AddBlank("ByEmps","指定人员可以查看编辑数据全部流程",this.None)})}Save_TextBox_X(o,m,l,a,B){return n(this,null,function*(){const s=this.RequestVal("RefPKVal"),t=new S;if(t.MyPK=s+"_"+o+"_DBList",(yield t.RetrieveFromDBSources())==1){alert("该选项已经存在,请点击修改.");return}t.FrmID=s,t.MarkID=o,t.DBRole="DBList",t.MarkName=this.GetPageName(o),t.Docs="无";let i="TS.CCBill.DBRole";return o=="ByStations"&&(i="TS.CCBill.DBRoleStation"),o=="ByDepts"&&(i="TS.CCBill.DBRoleDept"),o=="ByEmps"&&(i="TS.CCBill.DBRoleEmp"),t.SetPara("EnName",i),yield t.Insert(),new c(y.GoToUrl,u.UrlEn(i,t.MyPK))})}}export{Q as GPN_DBFlowRole};
