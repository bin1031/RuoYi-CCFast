import{CM as e,Fk as t,Sj as n,ZA as r,_A as i,aM as a,fA as o,nM as s,nR as c,tA as l,xj as u}from"./mobile-app-B7PGQM-Z.js";var d=class extends n{constructor(){super(`GPN_Emp`),this.PageTitle=`新建人员`}async Init(){if(t.IsAdmin==0){c.error(`err@您好:`+t.Name+`,非管理员用户不能查看.`);return}this.AddGroup(`A`,`选择方式`),this.TextBox2_NameNo(`Emp`,`新建人员`,this.Emp_Help,``,`登录账号`,`人员名称`,``),this.SelectItemsByGroupList(`Emp.Station`,`分配角色`,``,!0,s.srcStationTypes,s.srcStations),this.SelectItemsByTreeEns(`Imp`,`导入其他部门人员`,this.Imp,!0,s.srcDeptLazily,`0`,s.srcEmpLazily,`@No=账号@Name=名称@Tel=电话`,!0,s.srcEmpSearchKey,!0),this.AddGroup(`B`,`批量导入`)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(n,s,c,d,f){let p=this.RequestVal(`DeptNo`);if(p==``)return new u(a.Error,`未获取到部门编号，请选择部门后重试.`);let m=new o(p);if(await m.RetrieveFromDBSources()==0)return new u(a.Error,`部门编号[`+p+`]错误或不存在.`);if(n===`Emp`){let n=d,i=c,o=new l(n);if(t.CCBPMRunModel==e.SAAS&&(o.UserID=n,o.OrgNo=m.OrgNo,o.No=m.OrgNo+`_`+n),t.CCBPMRunModel==e.GroupInc&&(o.OrgNo=m.OrgNo),await o.IsExits()==1)return new u(a.Error,`人员编号[`+n+`],已经存在.`);o.FK_Dept=p,o.Name=i,await o.Insert();let s=new r;s.MyPK=m.No+`_`+o.No,await s.RetrieveFromDBSources()==0&&(s.FK_Dept=p,s.FK_Emp=n,s.OrgNo=m.OrgNo,s.StationNo=c,s.StationNoT=d,await s.Insert())}if(n===`Emp.Station`){let e=this.RequestVal(`tb2`,`Emp`);if(!c)return new u(a.Error,`分配的角色不能为空.`);let t=new r;return t.MyPK=m.No+`_`+e,await t.RetrieveFromDBSources(),t.StationNo=c,t.StationNoT=d,await t.Update(),new u(a.GoToUrl,i.UrlEn(`TS.Port.Emp`,e))}if(n===`Imp`){let e=this.RequestVal(`DeptNo`);c.split(`,`).forEach(async t=>{let n=new r(e+`_`+t);await n.RetrieveFromDBSources()==0&&(n.FK_Dept=e,n.FK_Emp=t,await n.Insert())})}}Imp=`
  #### 帮助
   - 从其他部门的人员里导入人员，放入本部门中.
   - 一个人拥有多个部门.
  `;ImpExcel=`
  #### 帮助
   - 从excel导入数据.
   - 按照ccbpm的excel格式要求.
   - 格式文件位于 . 完善测试该方法.

  `;Emp_Help=`
#### 新建人员
- **功能说明**: 创建新的人员账号
- **权限要求**: 仅管理员可以执行此操作
- **操作步骤**:
  1. 输入登录账号（人员编号）
  2. 输入人员名称
  3. 选择分配角色（可选）
  4. 系统会自动创建人员账号并分配到指定部门
- **注意事项**: 
  - 人员账号必须唯一
  - 需要先选择部门
  - 创建成功后会自动跳转到人员管理页面
  - 可以为人员分配多个角色
`};export{d as GPN_Emp};