import{FN as e,GM as t,YP as n,dP as r,fP as i,mj as a,nb as o,rF as s}from"./mobile-app-CtoiDAbU.js";import{l as c}from"./app-core-BSm7nhsV.js";var l=class extends i{constructor(){super(`GPN_Student`),this.PageTitle=`新建学生`,this.ForEntityClassID=`TS.Demo.Student`}async getZZMM(){return JSON.stringify([{No:`0`,Name:`团员`},{No:`1`,Name:`党员`}])}async Init(){this.AddGroup(`A`,`选择方式`),this.TextBox2_NameNo(`NoName`,`输入账号模式新建`,this.Daily,``,`学生编号`,`学生名称`,``),this.SelectItemsByList(`NoName.BanJi`,`选择班级`,this.NoName_BanJi_Help,!1,`DemoStudent_Student_BanJi`),this.SelectItemsByList(`NoName.BanJi.XB`,`性别`,this.NoName_BanJi_XB_Help,!1,JSON.stringify([{No:`0`,Name:`男`},{No:`1`,Name:`女`},{No:`2`,Name:`未知`}])),this.SelectItemsByList(`NoName.BanJi.XB.ZZMM`,`政治面貌`,this.NoName_BanJi_XB_ZZMM_Help,!1,this.getZZMM),this.AddGroup(`B`,`批量导入`),this.FileUpload(`ImpExcel`,`导入Excel`,`请上传符合格式的Excel文件.`,this.ImpExcel_Help)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(i,l,u,d,f){if(i===`NoName`){let e=d;if(await new c(e).IsExits()==1)return new r(s.Error,`学生人员编号[`+e+`],已经存在.`)}if(i===`NoName.BanJi`){let e=this.RequestVal(`tb2`,`NoName`),i=this.RequestVal(`tb1`,`NoName`),l=new c(e);return l.BanJiNo=u,l.BanJiNoT=d,l.Name=i,l.No=e,l.RDT=n.CurrentDateTime,l.RecNo=a.No,l.RecName=a.Name,l.RecDeptNo=a.DeptNo,l.RecDeptName=a.DeptName,l.OrgNo=a.OrgNo,await l.DirectInsert(),await o.WriteTrack(`Demo_Student`,l.No,`创建记录.`),new r(s.GoToUrl,t.UrlEn(`TS.Demo.Student`,e))}if(i===`Imp`){let t=this.RequestVal(`DeptNo`);u.split(`,`).forEach(async n=>{let r=new e(t+`_`+n);await r.RetrieveFromDBSources()==0&&(r.FK_Dept=t,r.FK_Emp=n,await r.Insert())})}}Daily=`
  #### 帮助
   - 有科目作为明细，记账人员都可以记账，有项目组人员范围。
   - 没有时限要求，每个人的工作按照时间段记账，可以按照科目汇总项目成本，比如研发类项目，日常持续的投入。
  `;Section=`
  #### 帮助
   - 有先后顺序，不同工种协作完成，有一定的时限要求。
   - 比如开发类项目、技术支持类项目，有一定的明确的目标，类似于project项目管理。 
  `;Nondeterminacy=`
  #### 帮助 
  - 有目标，没有时限，多人协作，有项目里程碑、完成度。
  - 比如：客户跟踪类型项目，项目组有明确的人员分工，但是没有顺序，没有时限。不同的角色协助完成一个客户的跟踪，有完成度、概率，有阶段。
  `;Task=`
  #### 帮助
  - 也称为简单项目或者不确定性项目，没有模式的临时性任务。
  - 比如：申报知识产权，找几个人协作完成，可以有固定时限，每个子任务分给不同的人，处理完毕后需要汇报、认可、确认，可以树形结构的分发收回，子任务数不确定。
  `;NoName_BanJi_Help=`
#### 选择班级
- **功能说明**: 从班级列表中选择学生所属的班级
- **操作说明**: 
  - 系统会显示所有可用的班级
  - 选择一个班级后，学生会被分配到该班级
- **注意事项**: 
  - 只能选择已存在的班级
  - 选择班级后可以继续选择性别和政治面貌
`;NoName_BanJi_XB_Help=`
#### 性别
- **功能说明**: 选择学生的性别
- **选项**: 
  - 男
  - 女
  - 未知
- **注意事项**: 
  - 性别信息会保存到学生记录中
  - 可以选择"未知"如果性别信息不明确
`;NoName_BanJi_XB_ZZMM_Help=`
#### 政治面貌
- **功能说明**: 选择学生的政治面貌
- **选项**: 
  - 团员
  - 党员
- **注意事项**: 
  - 政治面貌信息会保存到学生记录中
  - 如果学生不是团员或党员，可以不选择
`;ImpExcel_Help=`
#### 导入Excel
- **功能说明**: 通过Excel文件批量导入学生数据
- **操作步骤**:
  1. 准备符合格式要求的Excel文件
  2. 点击上传按钮选择文件
  3. 系统会自动解析并导入学生数据
- **注意事项**: 
  - Excel文件格式必须符合系统要求
  - 第一行必须是字段名
  - 数据行从第二行开始
  - 字段名必须与学生实体字段对应
`};export{l as GPN_Student};