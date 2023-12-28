var N=Object.defineProperty;var D=(o,r,t)=>r in o?N(o,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[r]=t;var l=(o,r,t)=>(D(o,typeof r!="symbol"?r+"":r,t),t);var C=(o,r,t)=>new Promise((c,i)=>{var a=e=>{try{n(t.next(e))}catch(s){i(s)}},y=e=>{try{n(t.throw(e))}catch(s){i(s)}},n=e=>e.done?c(e.value):Promise.resolve(e.value).then(a,y);n((t=t.apply(o,r)).next())});import{fc as R,eX as S,eZ as T,ad as m}from"./index-68beeb37.js";import{CCRole as d}from"./CCRole-67dff94d.js";class P extends R{constructor(){super("GPN_CCRole");l(this,"ByField",`
  #### 帮助
  - 按照节点表单的字段作为抄送人.
  - 通常是在节点表单上加一个字段,这个字段存储的是人员账号，多个人员使用逗号分开.
  #### 实例
  - @liang
`);l(this,"Docs1",`
  #### 帮助
  - 自动抄送给要绑定的人员.
`);l(this,"Desc5",`
  #### 帮助
  - 绑定节点的接收人规则.
  - 请点击设置接受人规则.
`);l(this,"BySQL",`
  #### 帮助
  - 按SQL计算抄送人员.
  - 有一个规则
  #### DEMO
  - 抄送本部门的人员.
  - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo';
  
`);this.ForEntityClassID="TS.AttrNode.CCRole",this.PageTitle="新建抄送规则"}Init(){this.AddGroup("A","请选择规则"),this.SelectItemsByTreeEns("1","按人员计算",this.Docs1,!0,S.srcDeptLazily,"0",S.srcEmpLazily,"@No=账号@Name=名称@Tel=电话"),this.SelectItemsByGroupList("2","按角色计算",this.Docs1,!0,S.srcStationTypes,S.srcStations),this.SelectItemsByTree("3","按部门计算",this.Docs1,!0,S.srcDepts,"0"),this.TextSQL("4","按SQL计算",this.BySQL,"查询SQL","SELECT No,Name FROM Port_Emp WHERE FK_Dept=@WebUser.DeptNo ","输入的SQL返回人员集合具有No,Name两个列."),this.TextBox1_Name("0","按表单字段计算",this.ByField,"表单字段","","请输入节点表单的字段名."),this.AddBlank("5","按接受人规则计算",this.Desc5)}GenerSorts(){return C(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,c,i,a,y){return C(this,null,function*(){const n=this.RefPKVal,e=new d;e.NodeID=n,e.CCRoleExcType=t,e.EnIDs=i,e.Tag2=a,e.EnIDsT=a;let s="";if(t==="0"&&(s="TS.AttrNode.CCRoleByField"),t==="1"&&(s="TS.AttrNode.CCRoleByEmp"),t==="2"&&(s="TS.AttrNode.CCRoleByStation"),t==="3"&&(s="TS.AttrNode.CCRoleByDept"),t==="4"&&(s="TS.AttrNode.CCRoleBySQL",e.DBSrc=i,e.Tag1=a),t==="5"){if(s="TS.AttrNode.CCRoleByDeliveryWay",e.MyPK=this.RefPKVal,e.Tag1="设置接受人规则.",(yield e.IsExits())==!0)return new T(m.Message,"err@该规则已经存在,只允许有一个规则.");e.SetPara("EnName",s),yield e.Insert();return}e.SetPara("EnName",s),yield e.Insert();const E="/@/WF/Comm/En.vue?EnName="+s+"&PKVal="+e.MyPK;return new T(m.GoToUrl,E)})}}export{P as GPN_CCRole};
