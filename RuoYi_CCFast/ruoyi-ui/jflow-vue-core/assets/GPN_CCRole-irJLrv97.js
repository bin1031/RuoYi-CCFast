var R=Object.defineProperty;var p=(i,o,t)=>o in i?R(i,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[o]=t;var S=(i,o,t)=>p(i,typeof o!="symbol"?o+"":o,t);var c=(i,o,t)=>new Promise((C,a)=>{var l=e=>{try{n(t.next(e))}catch(s){a(s)}},D=e=>{try{n(t.throw(e))}catch(s){a(s)}},n=e=>e.done?C(e.value):Promise.resolve(e.value).then(l,D);n((t=t.apply(i,o)).next())});import{P as E,J as r,G as y,k as T,p as N}from"./entry/index-UGeOqSxJ-1753747838344.js";import{CCRole as h}from"./CCRole-FtkYMwmg.js";import"./vue-Csu46N3s.js";import"./antd-BDYKjsnJ.js";class L extends E{constructor(){super("GPN_CCRole");S(this,"ByField",`
  #### 帮助
  - 按照节点表单的字段作为抄送人.
  - 通常是在节点表单上加一个字段,这个字段存储的是人员账号，多个人员使用逗号分开.
  #### 实例
  - 填写表单的字段ID ：ChaoSong
`);S(this,"Docs1",`
  #### 帮助
  - 自动抄送给要绑定的人员.
`);S(this,"Desc5",`
  #### 帮助
  - 绑定节点的接收人规则.
  - 请点击设置接受人规则.
`);S(this,"BySQL",`
  #### 帮助
  - 按SQL计算抄送人员.
  - 有一个规则
  #### DEMO
  - 抄送本部门的人员.
  - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo';
  
`);this.ForEntityClassID="TS.AttrNode.CCRole",this.PageTitle="新建抄送规则"}Init(){this.AddGroup("A","请选择规则"),this.SelectItemsByTreeEns("1","按人员计算",this.Docs1,!0,r.srcDeptLazily,r.srcDeptRoot,r.srcEmpLazily,"",!0),this.SelectItemsByGroupList("2","按角色计算",this.Docs1,!0,r.srcStationTypes,r.srcStations),this.SelectItemsByTree("3","按部门计算",this.Docs1,!0,r.srcDepts,r.srcDeptRoot),this.TextSQL("4","按SQL计算",this.BySQL,"查询SQL","SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo' ","输入的SQL返回人员集合具有No,Name两个列."),this.TextBox1_Name("0","按表单字段计算",this.ByField,"表单字段","","请输入节点表单的字段名."),this.AddBlank("5","按接受人规则计算",this.Desc5),this.SelectItemsByTree("6","抄送给指定部门负责人",this.Docs1,!0,r.srcDepts,r.srcDeptRoot)}GenerSorts(){return c(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,C,a,l,D){return c(this,null,function*(){const n=this.RefPKVal,e=new h;e.NodeID=n,e.CCRoleExcType=t,e.EnIDs=a,e.Tag2=l,e.EnIDsT=l,e.FlowNo=this.RequestVal("FlowNo");let s="";if(t==="0"&&(s="TS.AttrNode.CCRoleByField"),t==="1"&&(s="TS.AttrNode.CCRoleByEmp"),t==="2"&&(s="TS.AttrNode.CCRoleByStation"),t==="3"&&(s="TS.AttrNode.CCRoleByDept"),t==="6"&&(s="TS.AttrNode.CCRoleByDept"),t==="4"&&(s="TS.AttrNode.CCRoleBySQL",e.DBSrc=a,e.Tag1=l),t==="5"){if(s="TS.AttrNode.CCRoleByDeliveryWay",e.MyPK=this.RefPKVal,e.Tag1="设置接受人规则.",(yield e.IsExits())==!0)return new y(T.Message,"err@该规则已经存在,只允许有一个规则.");e.SetPara("EnName",s),yield e.Insert();return}e.SetPara("EnName",s),yield e.Insert();const m=N.UrlEn(s,e.MyPK);return new y(T.GoToUrl,m)})}}export{L as GPN_CCRole};
