var p=Object.defineProperty;var R=(i,r,t)=>r in i?p(i,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[r]=t;var S=(i,r,t)=>R(i,typeof r!="symbol"?r+"":r,t);var c=(i,r,t)=>new Promise((m,a)=>{var l=e=>{try{n(t.next(e))}catch(s){a(s)}},C=e=>{try{n(t.throw(e))}catch(s){a(s)}},n=e=>e.done?m(e.value):Promise.resolve(e.value).then(l,C);n((t=t.apply(i,r)).next())});import{aY as E,ay as o,aq as y,ar as D}from"./entry/index-Q52-NmJg-1720170390331.js";import{CCRole as N}from"./CCRole-D_1xRIDI.js";import{GloComm as h}from"./GloComm-Cfu0YY5Z.js";import"./vue-C-gSZsqJ.js";import"./antd-ByTyTWuI.js";import"./DBAccess-B2AubMmQ.js";import"./FrmTrack-CY3ABRJM.js";class G extends E{constructor(){super("GPN_CCRole");S(this,"ByField",`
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
  
`);this.ForEntityClassID="TS.AttrNode.CCRole",this.PageTitle="新建抄送规则"}Init(){this.AddGroup("A","请选择规则"),this.SelectItemsByTreeEns("1","按人员计算",this.Docs1,!0,o.srcDeptLazily,o.srcDeptRoot,o.srcEmpLazily,"@No=账号@Name=名称@Tel=电话"),this.SelectItemsByGroupList("2","按角色计算",this.Docs1,!0,o.srcStationTypes,o.srcStations),this.SelectItemsByTree("3","按部门计算",this.Docs1,!0,o.srcDepts,o.srcDeptRoot),this.TextSQL("4","按SQL计算",this.BySQL,"查询SQL","SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo' ","输入的SQL返回人员集合具有No,Name两个列."),this.TextBox1_Name("0","按表单字段计算",this.ByField,"表单字段","","请输入节点表单的字段名."),this.AddBlank("5","按接受人规则计算",this.Desc5),this.SelectItemsByTree("6","抄送给指定部门负责人",this.Docs1,!0,o.srcDepts,o.srcDeptRoot)}GenerSorts(){return c(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,m,a,l,C){return c(this,null,function*(){const n=this.RefPKVal,e=new N;e.NodeID=n,e.CCRoleExcType=t,e.EnIDs=a,e.Tag2=l,e.EnIDsT=l;let s="";if(t==="0"&&(s="TS.AttrNode.CCRoleByField"),t==="1"&&(s="TS.AttrNode.CCRoleByEmp"),t==="2"&&(s="TS.AttrNode.CCRoleByStation"),t==="3"&&(s="TS.AttrNode.CCRoleByDept"),t==="6"&&(s="TS.AttrNode.CCRoleByDept"),t==="4"&&(s="TS.AttrNode.CCRoleBySQL",e.DBSrc=a,e.Tag1=l),t==="5"){if(s="TS.AttrNode.CCRoleByDeliveryWay",e.MyPK=this.RefPKVal,e.Tag1="设置接受人规则.",(yield e.IsExits())==!0)return new y(D.Message,"err@该规则已经存在,只允许有一个规则.");e.SetPara("EnName",s),yield e.Insert();return}e.SetPara("EnName",s),yield e.Insert();const T=h.UrlEn(s,e.MyPK);return new y(D.GoToUrl,T)})}}export{G as GPN_CCRole};
