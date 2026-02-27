var p=Object.defineProperty;var S=(o,n,t)=>n in o?p(o,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[n]=t;var l=(o,n,t)=>S(o,typeof n!="symbol"?n+"":n,t);var N=(o,n,t)=>new Promise((r,d)=>{var A=s=>{try{h(t.next(s))}catch(B){d(B)}},m=s=>{try{h(t.throw(s))}catch(B){d(B)}},h=s=>s.done?r(s.value):Promise.resolve(s.value).then(A,m);h((t=t.apply(o,n)).next())});import{DBRole as f}from"./DBRole-B6JKZcY7.js";import{X as E,y as R,G as D,k,aC as c,r as L}from"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";class G extends E{constructor(){super("GPN_DBRole");l(this,"ByFormDepts",`
  #### 帮助
  - 使用该规则需要先同步Port_Dept中NoOfPath的路径.
  - 同步的位置 admin登录位置-点击系统设置-工具箱-修复部门全路径数据
  - ![输入图片说明](./resource/CCBill/DBRole/ByFrmDept.png "屏幕截图.png")
  `);l(this,"DeleteByFlag",`
  #### 帮助
  - 默认为物理删除.
  - 逻辑删除: 删除Frm_GenerBill, Frm_GenerWorker, 并且把单据的表Bill_XXXX 的BillState 设置为-1
  - 逻辑删除不删除真实的数据.
`);l(this,"DeptLeader",`
  #### 帮助
  - 部门负责人的数据存储在:  Port_Dept.Leader字段
`);l(this,"NOrg",`
#### 帮助
- 直线上级组织的人员可以看到.
- 基于当前登录人员的帐号所在组织确定他有多少直线组织集合,如下SQL表达式.
- SELECT No FROM Port_Org WHERE TreeNos LIKE '%,@WebUser.Org,%'
- 如果数据列表有错误，请检查单据表的OrgNo字段数据是否正确,完整, 可以带入如下sql验证:
- SELECT * FROM BillTable WHERE OrgNo IN (SELECT No FROM Port_Org WHERE TreeNos LIKE '%,@WebUser.Org,%')
#### 其他
- 该表达式与其他表达式形成互斥关系.
`);l(this,"None",`
  #### 帮助
  - 控制的内容为,列表查看权限控制.
  - 数据权限的控制方式有菜单栏里几种.
  #### 控制解析规则.
  1. 首先判断当前登录人员是否有查看全局的权限?
  1. 其次判断按部门权限.
  1. 最后判断人员权限.
  #### 可以查看全部数据的权限规则
  1. 控制权限数据为 0 条记录.
  1. 按照岗位，部门判断有任何一个条件成立.
`);l(this,"DBListByExp",`
#### 帮助说明

- **作用**：用于对列表数据进行**过滤**，只显示符合条件的记录。  
- **写法**：在此处填写一段**SQL 条件表达式**（不包含 WHERE 关键字），系统将在查询列表数据时自动追加。

---

#### 可用变量（当前登录人员信息）

在表达式中，可以使用以下变量占位符，系统会在运行时替换为当前登录人员的实际信息：

- \`@WebUser.No\`：当前登录人员编号
- \`@WebUser.Name\`：当前登录人员名称
- \`@WebUser.DeptNo\`：当前登录人员部门编号
- \`@WebUser.OrgNo\`：当前登录人员组织编号
- \`@WebUser.StationNos\`：当前登录人员岗位编号集合  
  - 多个岗位用英文逗号分隔，例如：\`01,02,03\`
- \`@WebUser.StationNames\`：当前登录人员岗位名称集合  
  - 多个岗位名称用英文逗号分隔，例如：\`岗位1,岗位2\`
- \`@WebUser.FK_DeptName\`：当前登录人员部门名称
- \`@WebUser.FK_OrgName\`：当前登录人员组织名称

---

#### 常见示例

- **按组织及其下级组织过滤：**

  \`OrgNo IN (SELECT No FROM Port_Org WHERE TreeNos LIKE '%,@WebUser.OrgNo,%')\`  
  说明：可以查看“本组织及其所有下级组织”的数据。

- **按枚举字段（状态）过滤：**

  \`Status = 1 OR Status = 2\`  
  说明：可以查看状态为 1 和 2 的数据。

- **按日期字段过滤：**

  \`RDT > '2023-01-01'\`  
  说明：可以查看 2023-01-01 之后的数据。

- **按字符串字段模糊查询：**

  \`Title LIKE '%重要%'\`  
  说明：可以查看标题中包含“重要”的数据。

---

#### 使用注意事项

- **语法正确性**：请确保表达式符合数据库 SQL 语法，否则可能导致查询失败或结果异常。
- **字段名称**：请使用实际数据表中的字段名（区分大小写时，请与数据库保持一致）。
- **安全性**：请勿直接拼接用户输入，避免产生 SQL 注入风险。
- **测试建议**：建议先在数据库中手动执行相同条件（加上 \`WHERE\`）进行测试，确认返回结果符合预期后再配置到此处。
`);this.ForEntityClassID="TS.CCBill.DBRole",this.PageTitle="数据权限规则"}GenerSorts(){return N(this,null,function*(){return Promise.resolve([])})}Init(){return N(this,null,function*(){const t=this.RequestVal("DBRole"),r=this.RequestVal("Frm")||"";if(t=="FlowRptDBList"&&(this.AddGroup("A","通用控制"),this.AddBlank("None","查询所有(默认)",this.None),this.AddBlank("SelfOnly","只能查看自己发起的流程",this.None),this.AddBlank("DeptOnly","本部门的人员可以查看本部门发起的流程",this.None),this.AddBlank("DeptLeader","部门负责人可以查看本部门发起的流程",this.DeptLeader),this.AddBlank("ByStations","指定岗位下的人员可以查看全部流程",this.None),this.AddBlank("ByDepts","指定部门下的人员可以查看数据全部流程",this.None),this.AddBlank("ByEmps","指定人员可以查看数据全部流程",this.None),this.TextArea("ByExp","按表达式计算",this.None,"输入表达式:","","根据帮助信息填写表达式"),this.AddIcon("icon-feed","ByExp"),this.AddBlank("Adminer","管理员admin可以查看数据全部流程",this.None),this.AddGroup("B","集团组织模式"),this.AddBlank("OrgOnly","本组织的人员可以查看本组织流程(默认)",this.None),this.AddBlank("Admin2","二级管理员可以查看本组织的全部流程",this.None),this.AddBlank("POrg","可以查看本组织以及下1级组织流程",this.None),this.AddBlank("NOrg","可以被直线父级组织所看到",this.NOrg)),t=="DBList"){this.AddGroup("A","通用控制"),this.AddBlank("None","不控制(默认)",this.None),r!="SearchBillView"&&(this.AddBlank("SelfOnly","只能查看自己创建的数据",this.None),this.AddBlank("DeptOnly","本部门的人员可以查看本部门的数据",this.None),this.AddBlank("DeptLeader","部门负责人可以查看本部门的数据",this.DeptLeader)),this.AddBlank("ByStations","指定岗位下的人员可以查看全部数据",this.None),this.AddBlank("ByDepts","指定部门下的人员可以查看数据全部数据",this.None),this.AddBlank("ByEmps","指定人员可以查看数据全部数据",this.None),this.TextArea("ByExp","按表达式计算",this.DBListByExp,"输入表达式:","","根据帮助信息填写表达式"),this.AddIcon("icon-feed","ByExp"),this.AddBlank("Adminer","管理员admin可以查看数据全部数据",this.None),this.AddGroup("C","表单字段");const d=R.SQLOfArrtOfNode(this.RequestVal("RefPKVal"));this.SelectItemsByList("ByFormEmpsField","主表字段是人员编号","",!1,d),this.SelectItemsByList("ByFormDepts","主表字段是部门编号","",!1,d);const A=[{No:0,Name:"不计算子级部门"},{No:1,Name:"计算子级部门"}];this.SelectItemsByList("ByFormDepts.SubLevel","是否包含子级部门",this.ByFormDepts,!1,JSON.stringify(A)),this.AddGroup("B","集团组织模式"),this.AddBlank("OrgOnly","本组织的人员可以查看本组织数据(默认)",this.None),this.AddBlank("Admin2","二级管理员可以查看本组织的全部数据",this.None),this.AddBlank("POrg","可以查看本组织以及下1级组织数据",this.None),this.AddBlank("NOrg","可以被直线父级组织所看到",this.NOrg)}t=="RecNew"&&(this.AddGroup("A","新建规则"),this.AddBlank("None","不控制(任何人都可以新建)",this.None),this.AddBlank("ByStations","指定的岗位可以新建",this.None),this.AddBlank("ByDepts","指定的部门可以新建",this.None),this.AddBlank("ByEmps"," 指定的人员可以新建",this.None),this.AddBlank("Adminer","管理员可以新建",this.None),this.AddBlank("Admin2","二级管理员可以新建",this.None),this.TextArea("ByExp","按照SQL表达式计算",this.None,"输入表达式:","","根据帮助信息填写表达式")),t=="RecDelete"&&(this.AddGroup("A","删除规则"),this.AddBlank("None","不控制(任何人都可以删除)",this.None),this.AddBlank("SelfOnly","只能删除自己创建的",this.None),this.AddBlank("DeptLeader","部门负责人可以删除本部门的数据",this.DeptLeader),this.AddBlank("ByStations","指定岗位的人员可以删除所有数据",this.None),this.AddBlank("ByDepts","指定部门的人员可以删除所有数据.",this.None),this.AddBlank("ByEmps"," 指定人员可以删除所有数据.",this.None),this.AddBlank("Adminer","管理员可以删除",this.None),this.AddBlank("Admin2","二级管理员可以删除",this.None),this.AddBlank("DeleteByFlag","启用逻辑删除",this.DeleteByFlag),this.TextArea("ByExp","按照SQL表达式计算",this.None,"输入表达式:","","根据帮助信息填写表达式")),t=="SubmitCheck"&&(this.AddGroup("A","提交审核"),this.AddBlank("None","不控制(任何人都可以提交)",this.None),this.AddBlank("SelfOnly","只能提交自己创建的(默认)",this.None),this.AddBlank("DeptLeader","部门负责人可以提交本部门的数据",this.DeptLeader),this.AddBlank("ByStations","指定岗位的人员可以提交所有数据",this.None),this.AddBlank("ByDepts","指定部门的人员可以提交所有数据.",this.None),this.AddBlank("ByEmps"," 指定人员可以提交所有数据.",this.None),this.AddBlank("Adminer","管理员可以提交",this.None),this.AddBlank("Admin2","二级管理员可以提交",this.None),this.TextArea("ByExp","按照SQL表达式计算",this.None,"输入表达式:","","根据帮助信息填写表达式")),t=="RecSave"&&(this.AddGroup("A","保存权限"),this.AddBlank("None","不控制(任何人都可以保存)",this.None),this.AddBlank("SelfOnly","只能保存自己创建的",this.None),this.AddBlank("DeptLeader","部门负责人可以保存本部门的数据",this.DeptLeader),this.AddBlank("ByStations","指定岗位的人员可以保存所有数据",this.None),this.AddBlank("ByDepts","指定部门的人员可以保存所有数据.",this.None),this.AddBlank("ByEmps"," 指定人员可以保存所有数据.",this.None),this.AddBlank("Adminer","管理员可以保存",this.None),this.AddBlank("Admin2","二级管理员可以保存",this.None),(this.RequestVal("Frm")||"")==="Entity"&&this.TextArea("ByExp","按照SQL表达式计算",this.None,"输入表达式:","","根据帮助信息填写表达式")),t=="RecFiling"&&(this.AddGroup("A","归档规则"),this.AddBlank("None","不控制(任何人都可以归档)",this.None),this.AddBlank("SelfOnly","自己创建的可以归档",this.None),this.AddBlank("DeptLeader","部门负责人可以归档本部门的数据",this.DeptLeader),this.AddBlank("ByStations","指定岗位的人员可以归档所有数据",this.None),this.AddBlank("ByDepts","指定部门的人员可以归档所有数据.",this.None),this.AddBlank("ByEmps"," 指定人员可以归档所有数据.",this.None),this.AddBlank("Adminer","管理员可以归档",this.None),this.AddBlank("Admin2","二级管理员可以归档",this.None)),t=="ImpExcel"&&(this.AddGroup("A","导入权限"),this.AddBlank("None","不控制(任何人都可以导入)",this.None),this.AddBlank("DeptLeader","部门负责人可以导入",this.DeptLeader),this.AddBlank("ByStations","指定岗位的人员可以导入",this.None),this.AddBlank("ByDepts","指定部门的人员可以导入.",this.None),this.AddBlank("ByEmps"," 指定人员可以导入",this.None),this.AddBlank("Adminer","管理员可以导入",this.None),this.AddBlank("Admin2","二级管理员可以导入",this.None),this.AddBlank("DisMobile","移动端禁用导入",this.None)),t=="ExpExcel"&&(this.AddGroup("A","导出权限"),this.AddBlank("None","不控制(任何人都可以导出)",this.None),this.AddBlank("DeptLeader","部门负责人可以导出",this.DeptLeader),this.AddBlank("ByStations","指定岗位的人员可以导出",this.None),this.AddBlank("ByDepts","指定部门的人员可以导出.",this.None),this.AddBlank("ByEmps"," 指定人员可以导出",this.None),this.AddBlank("Adminer","管理员可以出",this.None),this.AddBlank("Admin2","二级管理员可以出",this.None),this.AddBlank("DisMobile","移动端禁用导出",this.None)),t=="Print"&&(this.AddGroup("A","打印权限"),this.AddBlank("None","不控制(任何人都可以打印)",this.None),this.AddBlank("DeptLeader","部门负责人可以打印",this.DeptLeader),this.AddBlank("ByStations","指定岗位的人员可以打印",this.None),this.AddBlank("ByDepts","指定部门的人员可以打印.",this.None),this.AddBlank("ByEmps"," 指定人员可以打印",this.None),this.AddBlank("Adminer","管理员可以打印",this.None),this.AddBlank("Admin2","二级管理员可以打印",this.None),this.AddBlank("DisMobile","移动端禁用打印",this.None)),t=="RecJuggle"&&(this.AddGroup("A","篡改规则"),this.AddBlank("None","不控制(任何人都可以篡改数据)",this.None),this.AddBlank("SelfOnly","自己创建的可以篡改",this.None),this.AddBlank("DeptLeader","部门负责人可以篡改本部门的数据",this.DeptLeader),this.AddBlank("ByStations","指定岗位的人员可以篡改所有数据",this.None),this.AddBlank("ByDepts","指定部门的人员可以篡改所有数据.",this.None),this.AddBlank("ByEmps"," 指定人员可以篡改所有数据.",this.None),this.AddBlank("Adminer","管理员可以篡改数据",this.None),this.AddBlank("Admin2","二级管理员可以篡改数据",this.None)),(t=="ShowAttrs"||t=="ShowMethod")&&(this.AddGroup("A","字段显示规则"),this.AddBlank("None","不控制(显示全部)",this.None),this.AddBlank("ByStations","按岗位控制",this.None),this.AddBlank("ByDepts","按部门控制.",this.None),this.AddBlank("ByEmps"," 按人员控制.",this.None),this.AddBlank("Adminer","Admin可以查看全部",this.None),this.AddBlank("Admin2","按二级管理员控制",this.None)),t!="ShowAttrs"&&(this.AddIcon("icon-drop","None"),this.AddIcon("icon-user","SelfOnly"),this.AddIcon("icon-user-follow","ByEmps"),this.AddIcon("icon-people","ByDepts"),this.AddIcon("icon-people","ByStations"),this.AddIcon("icon-user-following","DeptLeader"))})}Save_TextBox_X(t,r,d,A,m){return N(this,null,function*(){const h=this.RequestVal("RefPKVal"),s=this.RequestVal("DBRole"),B=this.RequestVal("Frm")||"";if(t=="ByFormDepts")return new D(k.DoNothing);if(B==="Entity"&&(s==="RecDelete"||s==="RecSave")){const y=(yield c.GetEn(h))._enMap.attrs;if(t==="SelfOnly"&&y.filter(a=>a.Key==="RecNo"||a.Key==="Starter"||a.Key==="FlowStarter").length===0)return"不存在创建人员的系统字段,不能配置该规则";if(t==="DeptLeader"&&y.filter(a=>a.Key==="DeptNo").length===0)return"不存在部门系统字段,不能配置该规则"}const e=new f;if(e.MyPK=h+"_"+t+"_"+s,(yield e.RetrieveFromDBSources())==1)return new D(k.Message,"该选项【"+e.MyPK+"】已经存在,请点击修改。");e.FrmID=h,e.MarkID=t,e.DBRole=s,e.MarkName=this.GetPageName(t),e.Docs="";let i="TS.CCBill.DBRole";return t=="ByStations"&&(i="TS.CCBill.DBRoleStation"),t=="ByDepts"&&(i="TS.CCBill.DBRoleDept"),t=="ByEmps"&&(i="TS.CCBill.DBRoleEmp"),t=="ByExp"&&(i="TS.CCBill.DBRoleExp",e.Docs=d),(t=="ByFormEmpsField"||t=="ByFormStations")&&(e.Docs=d),t=="ByFormDepts.SubLevel"&&(e.MarkID="ByFormDepts",e.Docs=this.RequestVal("tb1","ByFormDepts"),e.DocsT=this.RequestVal("tb2","ByFormDepts"),e.MarkName="主表字段是部门编号",i="TS.CCBill.DBRoleFormDept",e.SetPara("IsSubLevel",d)),s=="ShowAttrs"&&(t=="ByStations"&&(i="TS.CCBill.DBRoleShowAttrsStation"),t=="ByDepts"&&(i="TS.CCBill.DBRoleShowAttrsDept"),t=="ByEmps"&&(i="TS.CCBill.DBRoleShowAttrsEmp"),t=="Adminer"&&(i="TS.CCBill.DBRoleShowAttrsAdmin"),t=="Admin2"&&(i="TS.CCBill.DBRoleShowAttrsAdmin2")),s=="ShowMethod"&&(t=="ByStations"&&(i="TS.CCBill.DBRoleShowMethodsStation"),t=="ByDepts"&&(i="TS.CCBill.DBRoleShowMethodsDept"),t=="ByEmps"&&(i="TS.CCBill.DBRoleShowMethodsEmp"),t=="Admin2"&&(i="TS.CCBill.DBRoleShowMethodsAdmin2"),t=="Adminer"&&(i="TS.CCBill.DBRoleShowAttrsAdmin")),e.SetPara("EnName",i),yield e.Insert(),new D(k.GoToUrl,L.UrlEn(i,e.MyPK))})}}export{G as GPN_DBRole};
