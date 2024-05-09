var T=Object.defineProperty;var R=(i,o,e)=>o in i?T(i,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[o]=e;var n=(i,o,e)=>(R(i,typeof o!="symbol"?o+"":o,e),e);var a=(i,o,e)=>new Promise((c,m)=>{var p=t=>{try{l(e.next(t))}catch(r){m(r)}},S=t=>{try{l(e.throw(t))}catch(r){m(r)}},l=t=>t.done?c(t.value):Promise.resolve(t.value).then(p,S);l((e=e.apply(i,o)).next())});import{G as s}from"./entry/index-BSHCvnYS-1715227668914.js";import{CCRole as E}from"./CCRole-ChSqQO9l.js";import{GloComm as N}from"./GloComm-DbmZApo7.js";import{PageBaseGroupNew as B,GPNReturnObj as C,GPNReturnType as y}from"./PageBaseGroupNew-C1f2Dqas.js";import"./vue-BELWaG5H.js";import"./antd-CNeq-Lum.js";import"./UAC-BLq0l7mQ.js";import"./Map-DaJJGl-W.js";import"./Attrs-B3EJItRE.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-5-n6SgZE.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-BCt6vpgE.js";import"./EnMapExt-DiN_7kQJ.js";import"./EntityMyPK-CjrjYcEL.js";import"./Entities-CcpKESzn.js";import"./EntityNoName-0NWMTgM7.js";import"./BSEntity-BjZ0MsOq.js";import"./Events-D9tOL1Ad.js";import"./DBAccess-Doz6vvk5.js";import"./FrmTrack-BN2ze9dg.js";import"./Group-D-E0jV6Y.js";import"./Page-BJaEdL3h.js";import"./EnumLab-mdeofZu2.js";class g extends B{constructor(){super("GPN_CCRole");n(this,"ByField",`
  #### 帮助
  - 按照节点表单的字段作为抄送人.
  - 通常是在节点表单上加一个字段,这个字段存储的是人员账号，多个人员使用逗号分开.
  #### 实例
  - @liang
`);n(this,"Docs1",`
  #### 帮助
  - 自动抄送给要绑定的人员.
`);n(this,"Desc5",`
  #### 帮助
  - 绑定节点的接收人规则.
  - 请点击设置接受人规则.
`);n(this,"BySQL",`
  #### 帮助
  - 按SQL计算抄送人员.
  - 有一个规则
  #### DEMO
  - 抄送本部门的人员.
  - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo';
  
`);this.ForEntityClassID="TS.AttrNode.CCRole",this.PageTitle="新建抄送规则"}Init(){this.AddGroup("A","请选择规则"),this.SelectItemsByTreeEns("1","按人员计算",this.Docs1,!0,s.srcDeptLazily,s.srcDeptRoot,s.srcEmpLazily,"@No=账号@Name=名称@Tel=电话"),this.SelectItemsByGroupList("2","按角色计算",this.Docs1,!0,s.srcStationTypes,s.srcStations),this.SelectItemsByTree("3","按部门计算",this.Docs1,!0,s.srcDepts,s.srcDeptRoot),this.TextSQL("4","按SQL计算",this.BySQL,"查询SQL","SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo' ","输入的SQL返回人员集合具有No,Name两个列."),this.TextBox1_Name("0","按表单字段计算",this.ByField,"表单字段","","请输入节点表单的字段名."),this.AddBlank("5","按接受人规则计算",this.Desc5),this.SelectItemsByTree("6","抄送给指定部门负责人",this.Docs1,!0,s.srcDepts,s.srcDeptRoot)}GenerSorts(){return a(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,c,m,p,S){return a(this,null,function*(){const l=this.RefPKVal,t=new E;t.NodeID=l,t.CCRoleExcType=e,t.EnIDs=m,t.Tag2=p,t.EnIDsT=p;let r="";if(e==="0"&&(r="TS.AttrNode.CCRoleByField"),e==="1"&&(r="TS.AttrNode.CCRoleByEmp"),e==="2"&&(r="TS.AttrNode.CCRoleByStation"),e==="3"&&(r="TS.AttrNode.CCRoleByDept"),e==="6"&&(r="TS.AttrNode.CCRoleByDept"),e==="4"&&(r="TS.AttrNode.CCRoleBySQL",t.DBSrc=m,t.Tag1=p),e==="5"){if(r="TS.AttrNode.CCRoleByDeliveryWay",t.MyPK=this.RefPKVal,t.Tag1="设置接受人规则.",(yield t.IsExits())==!0)return new C(y.Message,"err@该规则已经存在,只允许有一个规则.");t.SetPara("EnName",r),yield t.Insert();return}t.SetPara("EnName",r),yield t.Insert();const D=N.UrlEn(r,t.MyPK);return new C(y.GoToUrl,D)})}}export{g as GPN_CCRole};
