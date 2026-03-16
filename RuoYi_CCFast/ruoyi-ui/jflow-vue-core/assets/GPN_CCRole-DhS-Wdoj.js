import{Mi as e,Sj as t,_A as n,aM as r,nM as i,xj as a}from"./mobile-app-B7PGQM-Z.js";var o=class extends t{constructor(){super(`GPN_CCRole`),this.ForEntityClassID=`TS.AttrNode.CCRole`,this.PageTitle=`新建抄送规则`}Init(){this.AddGroup(`A`,`请选择规则`),this.SelectItemsByTreeEns(`1`,`按人员计算`,this.Docs1,!0,i.srcDeptLazily,i.srcDeptRoot,i.srcEmpLazily,``,!0),this.SelectItemsByGroupList(`2`,`按角色计算`,this.Docs1,!0,i.srcStationTypes,i.srcStations),this.SelectItemsByTree(`3`,`按部门计算`,this.Docs1,!0,i.srcDepts,i.srcDeptRoot),this.TextSQL(`4`,`按SQL计算`,this.BySQL,`查询SQL`,`SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo' `,`输入的SQL返回人员集合具有No,Name两个列.`),this.TextBox1_Name(`0`,`按表单字段计算`,this.ByField,`表单字段`,``,`请输入节点表单的字段名.`),this.AddBlank(`5`,`按接受人规则计算`,this.Desc5),this.SelectItemsByTree(`6`,`抄送给指定部门负责人`,this.Docs1,!0,i.srcDepts,i.srcDeptRoot)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(t,i,o,s,c){let l=this.RefPKVal,u=new e;u.NodeID=l,u.CCRoleExcType=t,u.EnIDs=o,u.Tag2=s,u.EnIDsT=s,u.FlowNo=this.RequestVal(`FlowNo`);let d=``;if(t===`0`&&(d=`TS.AttrNode.CCRoleByField`),t===`1`&&(d=`TS.MapExt.CCRoleByEmp`),t===`2`&&(d=`TS.AttrNode.CCRoleByStation`),t===`3`&&(d=`TS.AttrNode.CCRoleByDept`),t===`6`&&(d=`TS.AttrNode.CCRoleByDept`),t===`4`&&(d=`TS.AttrNode.CCRoleBySQL`,u.DBSrc=o,u.Tag1=s),t===`5`)return d=`TS.AttrNode.CCRoleByDeliveryWay`,u.MyPK=this.RefPKVal,u.Tag1=`设置接受人规则.`,await u.IsExits()==1?new a(r.Message,`err@该规则已经存在,只允许有一个规则.`):(u.SetPara(`EnName`,d),await u.Insert(),new a(r.GoToUrl,n.UrlEn(d,u.MyPK)));u.SetPara(`EnName`,d),await u.Insert();let f=n.UrlEn(d,u.MyPK);return new a(r.GoToUrl,f)}ByField=`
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