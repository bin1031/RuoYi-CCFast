import{Bi as e,GM as t,ZP as n,dP as r,fP as i,rF as a}from"./mobile-app-CtoiDAbU.js";var o=class extends i{constructor(){super(`GPN_CCRole`),this.ForEntityClassID=`TS.AttrNode.CCRole`,this.PageTitle=`新建抄送规则`}Init(){this.AddGroup(`A`,`请选择规则`),this.SelectItemsByTreeEns(`1`,`按人员计算`,this.Docs1,!0,n.srcDeptLazily,n.srcDeptRoot,n.srcEmpLazily,``,!0),this.SelectItemsByGroupList(`2`,`按角色计算`,this.Docs1,!0,n.srcStationTypes,n.srcStations),this.SelectItemsByTree(`3`,`按部门计算`,this.Docs1,!0,n.srcDepts,n.srcDeptRoot),this.TextSQL(`4`,`按SQL计算`,this.BySQL,`查询SQL`,`SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo' `,`输入的SQL返回人员集合具有No,Name两个列.`),this.TextBox1_Name(`0`,`按表单字段计算`,this.ByField,`表单字段`,``,`请输入节点表单的字段名.`),this.AddBlank(`5`,`按接受人规则计算`,this.Desc5),this.SelectItemsByTree(`6`,`抄送给指定部门负责人`,this.Docs1,!0,n.srcDepts,n.srcDeptRoot)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(n,i,o,s,c){let l=this.RefPKVal,u=new e;u.NodeID=l,u.CCRoleExcType=n,u.EnIDs=o,u.Tag2=s,u.EnIDsT=s,u.FlowNo=this.RequestVal(`FlowNo`);let d=``;if(n===`0`&&(d=`TS.AttrNode.CCRoleByField`),n===`1`&&(d=`TS.AttrNode.CCRoleByEmp`),n===`2`&&(d=`TS.AttrNode.CCRoleByStation`),n===`3`&&(d=`TS.AttrNode.CCRoleByDept`),n===`6`&&(d=`TS.AttrNode.CCRoleByDept`),n===`4`&&(d=`TS.AttrNode.CCRoleBySQL`,u.DBSrc=o,u.Tag1=s),n===`5`)return d=`TS.AttrNode.CCRoleByDeliveryWay`,u.MyPK=this.RefPKVal,u.Tag1=`设置接受人规则.`,await u.IsExits()==1?new r(a.Message,`err@该规则已经存在,只允许有一个规则.`):(u.SetPara(`EnName`,d),await u.Insert(),new r(a.GoToUrl,t.UrlEn(d,u.MyPK)));u.SetPara(`EnName`,d),await u.Insert();let f=t.UrlEn(d,u.MyPK);return new r(a.GoToUrl,f)}ByField=`
  #### 帮助
  - 按照节点表单的字段作为抄送人.
  - 通常是在节点表单上加一个字段,这个字段存储的是人员账号，多个人员使用逗号分开.
  #### 实例
  - 填写表单的字段ID ：ChaoSong
`;Docs1=`
  #### 帮助
  - 自动抄送给要绑定的人员.
`;Desc5=`
  #### 帮助
  - 绑定节点的接收人规则.
  - 请点击设置接受人规则.
`;BySQL=`
  #### 帮助
  - 按SQL计算抄送人员.
  - 有一个规则
  #### DEMO
  - 抄送本部门的人员.
  - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo';
  
`};export{o as GPN_CCRole};