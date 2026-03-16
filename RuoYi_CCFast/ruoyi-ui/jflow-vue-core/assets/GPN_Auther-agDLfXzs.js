import{Fk as e,Sj as t,aM as n,nM as r,nR as i,rg as a,tM as o,xj as s}from"./mobile-app-B7PGQM-Z.js";var c=class extends t{constructor(){super(`GPN_Auther`),this.PageTitle=`新增授权人`,this.ForEntityClassID=`TS.User.Auth`}Init(){this.AddGroup(`A`,`请选择规则`),this.SelectItemsByTreeEns(`1`,`选择授权人`,this.Docs1,!1,r.srcDeptLazily,r.srcDeptRoot,r.srcEmpLazily,`@No=账号@Name=名称@Tel=电话`,!0)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(t,r,c,l,u){let d=``;d=this.RequestVal(`RefPKVal`);let f=new a;if(f.MyPK=e.No+`_`+c,await f.IsExits()==1)return i.warning(`人员[`+l+`]已经被选择。`),new s(n.DoNothing);f.Auther=d,f.AuthType=0,f.AutherToEmpNo=c,f.AutherToEmpName=l,f.RDT=o.CurrentDate,await f.Insert();let p=``;return p=`/@/WF/Comm/EnOnly.vue?EnName=TS.User.Auth&PKVal=`+f.MyPK,new s(n.GoToUrl,p)}Docs0=`
  #### 帮助
  - 按照节点表单的字段作为抄送人.
  - 通常是在节点表单上加一个字段,这个字段存储的是人员账号，多个人员使用逗号分开.
  #### 运行图例
  - @liang.

`;Docs1=`
  #### 帮助
  - 自动抄送给要绑定的人员.
`;Docs2=`
  #### 帮助
  - 按照绑定的部角色下的人员集合作为抄送人.
  - 有一个规则
  
`};export{c as GPN_Auther};