import{FN as e,GM as t,RM as n,SF as r,TM as i,ZP as a,dP as o,fP as s,mj as c,oB as l,rF as u}from"./mobile-app-CtoiDAbU.js";var d=class extends s{constructor(){super(`GPN_Emp`),this.PageTitle=`新建人员`}async Init(){if(c.IsAdmin==0){l.error(`err@您好:`+c.Name+`,非管理员用户不能查看.`);return}this.AddGroup(`A`,`选择方式`),this.TextBox2_NameNo(`Emp`,`新建人员`,this.Emp_Help,``,`登录账号`,`人员名称`,``),this.SelectItemsByGroupList(`Emp.Station`,`分配角色`,``,!0,a.srcStationTypes,a.srcStations),this.SelectItemsByTreeEns(`Imp`,`导入其他部门人员`,this.Imp,!0,a.srcDeptLazily,`0`,a.srcEmpLazily,`@No=账号@Name=名称@Tel=电话`,!0,a.srcEmpSearchKey,!0),this.AddGroup(`B`,`批量导入`)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(a,s,l,d,f){let p=this.RequestVal(`DeptNo`);if(p==``)return new o(u.Error,`未获取到部门编号，请选择部门后重试.`);let m=new n(p);if(await m.RetrieveFromDBSources()==0)return new o(u.Error,`部门编号[`+p+`]错误或不存在.`);if(a===`Emp`){let t=d,n=l,a=new i(t);if(c.CCBPMRunModel==r.SAAS&&(a.UserID=t,a.OrgNo=m.OrgNo,a.No=m.OrgNo+`_`+t),c.CCBPMRunModel==r.GroupInc&&(a.OrgNo=m.OrgNo),await a.IsExits()==1)return new o(u.Error,`人员编号[`+t+`],已经存在.`);a.FK_Dept=p,a.Name=n,await a.Insert();let s=new e;s.MyPK=m.No+`_`+a.No,await s.RetrieveFromDBSources()==0&&(s.FK_Dept=p,s.FK_Emp=t,s.OrgNo=m.OrgNo,s.StationNo=l,s.StationNoT=d,await s.Insert())}if(a===`Emp.Station`){let n=this.RequestVal(`tb2`,`Emp`);if(!l)return new o(u.Error,`分配的角色不能为空.`);let i=new e;return c.CCBPMRunModel==r.SAAS?i.MyPK=m.No+`_`+m.OrgNo+`_`+n:i.MyPK=m.No+`_`+n,await i.RetrieveFromDBSources(),i.StationNo=l,i.StationNoT=d,await i.Update(),new o(u.GoToUrl,t.UrlEn(`TS.Port.Emp`,n,`&FK_Dept=`+p))}if(a===`Imp`){let t=this.RequestVal(`DeptNo`);l.split(`,`).forEach(async n=>{let r=new e(t+`_`+n);await r.RetrieveFromDBSources()==0&&(r.FK_Dept=t,r.FK_Emp=n,await r.Insert())})}}Imp=`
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