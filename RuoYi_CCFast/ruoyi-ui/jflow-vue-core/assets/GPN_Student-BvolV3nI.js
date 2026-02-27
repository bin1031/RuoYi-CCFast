var S=Object.defineProperty;var D=(n,s,t)=>s in n?S(n,s,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[s]=t;var i=(n,s,t)=>D(n,typeof s!="symbol"?s+"":s,t);var N=(n,s,t)=>new Promise((l,r)=>{var c=a=>{try{o(t.next(a))}catch(e){r(e)}},_=a=>{try{o(t.throw(a))}catch(e){r(e)}},o=a=>a.done?l(a.value):Promise.resolve(a.value).then(c,_);o((t=t.apply(n,s)).next())});import{X as d,G as u,k as B,p as x,W as m,r as y,av as E}from"./entry/index-D1KiW6Ye-1772173619516.js";import{Student as h}from"./Student-DoEByTbb.js";import f from"./Dev2InterfaceCCBill-B4JzTwQZ.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./BanJi-Db0D7G0g.js";import"./FrmAttachmentDB-CcyLrv4v.js";import"./KeMu-BKRSpZ-I.js";class P extends d{constructor(){super("GPN_Student");i(this,"Daily",`
  #### 帮助
   - 有科目作为明细，记账人员都可以记账，有项目组人员范围。
   - 没有时限要求，每个人的工作按照时间段记账，可以按照科目汇总项目成本，比如研发类项目，日常持续的投入。
  `);i(this,"Section",`
  #### 帮助
   - 有先后顺序，不同工种协作完成，有一定的时限要求。
   - 比如开发类项目、技术支持类项目，有一定的明确的目标，类似于project项目管理。 
  `);i(this,"Nondeterminacy",`
  #### 帮助 
  - 有目标，没有时限，多人协作，有项目里程碑、完成度。
  - 比如：客户跟踪类型项目，项目组有明确的人员分工，但是没有顺序，没有时限。不同的角色协助完成一个客户的跟踪，有完成度、概率，有阶段。
  `);i(this,"Task",`
  #### 帮助
  - 也称为简单项目或者不确定性项目，没有模式的临时性任务。
  - 比如：申报知识产权，找几个人协作完成，可以有固定时限，每个子任务分给不同的人，处理完毕后需要汇报、认可、确认，可以树形结构的分发收回，子任务数不确定。
  `);i(this,"NoName_BanJi_Help",`
#### 选择班级
- **功能说明**: 从班级列表中选择学生所属的班级
- **操作说明**: 
  - 系统会显示所有可用的班级
  - 选择一个班级后，学生会被分配到该班级
- **注意事项**: 
  - 只能选择已存在的班级
  - 选择班级后可以继续选择性别和政治面貌
`);i(this,"NoName_BanJi_XB_Help",`
#### 性别
- **功能说明**: 选择学生的性别
- **选项**: 
  - 男
  - 女
  - 未知
- **注意事项**: 
  - 性别信息会保存到学生记录中
  - 可以选择"未知"如果性别信息不明确
`);i(this,"NoName_BanJi_XB_ZZMM_Help",`
#### 政治面貌
- **功能说明**: 选择学生的政治面貌
- **选项**: 
  - 团员
  - 党员
- **注意事项**: 
  - 政治面貌信息会保存到学生记录中
  - 如果学生不是团员或党员，可以不选择
`);i(this,"ImpExcel_Help",`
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
`);this.PageTitle="新建学生",this.ForEntityClassID="TS.Demo.Student"}getZZMM(){return N(this,null,function*(){return JSON.stringify([{No:"0",Name:"团员"},{No:"1",Name:"党员"}])})}Init(){return N(this,null,function*(){this.AddGroup("A","选择方式"),this.TextBox2_NameNo("NoName","输入账号模式新建",this.Daily,"","学生编号","学生名称",""),this.SelectItemsByList("NoName.BanJi","选择班级",this.NoName_BanJi_Help,!1,"DemoStudent_Student_BanJi");const t=[{No:"0",Name:"男"},{No:"1",Name:"女"},{No:"2",Name:"未知"}];this.SelectItemsByList("NoName.BanJi.XB","性别",this.NoName_BanJi_XB_Help,!1,JSON.stringify(t)),this.SelectItemsByList("NoName.BanJi.XB.ZZMM","政治面貌",this.NoName_BanJi_XB_ZZMM_Help,!1,this.getZZMM),this.AddGroup("B","批量导入"),this.FileUpload("ImpExcel","导入Excel","请上传符合格式的Excel文件.",this.ImpExcel_Help)})}GenerSorts(){return N(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,l,r,c,_){return N(this,null,function*(){if(t==="NoName"){const o=c;if((yield new h(o).IsExits())==!0)return new u(B.Error,"学生人员编号["+o+"],已经存在.")}if(t==="NoName.BanJi"){const o=this.RequestVal("tb2","NoName"),a=this.RequestVal("tb1","NoName"),e=new h(o);return e.BanJiNo=r,e.BanJiNoT=c,e.Name=a,e.No=o,e.RDT=x.CurrentDateTime,e.RecNo=m.No,e.RecName=m.Name,e.RecDeptNo=m.DeptNo,e.RecDeptName=m.DeptName,e.OrgNo=m.OrgNo,yield e.DirectInsert(),yield f.WriteTrack("Demo_Student",e.No,"创建记录."),new u(B.GoToUrl,y.UrlEn("TS.Demo.Student",o))}if(t==="Imp"){const o=this.RequestVal("DeptNo");r.split(",").forEach(e=>N(this,null,function*(){const p=new E(o+"_"+e);(yield p.RetrieveFromDBSources())==0&&(p.FK_Dept=o,p.FK_Emp=e,yield p.Insert())}))}})}}export{P as GPN_Student};
