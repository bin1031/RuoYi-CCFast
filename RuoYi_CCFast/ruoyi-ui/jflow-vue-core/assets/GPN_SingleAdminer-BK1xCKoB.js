import{$N as e,ZP as t,dP as n,fP as r,mj as i,rF as a}from"./mobile-app-CtoiDAbU.js";var o=class extends r{constructor(){super(`GPN_SingleAdminer`),this.PageTitle=`设置二级管理员`,this.ForEntityClassID=`TS.Port.OrgAdminer`}Init(){this.AddGroup(`A`,`设置二级管理员`),this.SelectItemsByTreeEns(`Emp`,`选择管理员`,this.HelpEmpText,!1,t.srcDeptLazily,`0`,t.srcEmpLazily,``,!0,t.srcEmpSearchKey),this.SelectItemsByTree(`Emp.Flow`,`选择流程目录`,this.HelpFlowSortText,!0,t.srcFlowSorts,`0`),this.SelectItemsByTree(`Emp.Flow.Frm`,`选择表单目录`,this.HelpFrmTreeText,!0,t.srcFrmTree,`0`)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(t,r,o,s,c){if(t==`Emp`){let t=o;if(!o)return new n(a.Error,`请选择人员`);let r=s,c=new e;return c.MyPK=i.DeptNo+`_`+t,await c.RetrieveFromDBSources()==1?new n(a.Error,r+`已经是管理员不需要设计`):void 0}if(t==`Emp.Flow`)return o?void 0:new n(a.Error,`请选择流程目录`);if(t==`Emp.Flow.Frm`){if(!o)return new n(a.Error,`请选择表单目录`);let t=this.RequestVal(`tb1`,`Emp`),r=this.RequestVal(`tb2`,`Emp`),c=new e;return c.MyPK=i.DeptNo+`_`+t,await c.RetrieveFromDBSources()==1?new n(a.Close,r+`已经是管理员不需要设计`):(c.OrgNo=i.DeptNo,c.FK_Emp=t,c.EmpName=r,c.FlowSorts=this.RequestVal(`tb1`,`Emp.Flow`),c.FlowSortsT=this.RequestVal(`tb2`,`Emp.Flow`),c.FrmTrees=o,c.FrmTreesT=s,await c.Insert(),new n(a.CloseAndReload,`二级管理已经配置完成`))}}HelpEmpText=`
#### 操作说明
- 本页面选择管理员，请在左侧组织机构树中逐级展开部门，找到并勾选人员作为二级管理员。
- 勾选人员后点击“下一步”，继续配置可管理的流程目录与表单目录。

#### 注意事项
- 已设置过的管理员不能重复设置。
- 二级管理员的权限范围以你后续选择的“流程目录/表单目录”为准。
`;HelpFlowSortText=`
#### 操作说明
- 请在左侧流程目录树中勾选要授权给该二级管理员的**流程目录**。
- 你勾选的目录将作为权限范围，二级管理员仅可管理这些目录下的流程。

#### 注意事项
- 请选择流程目录节点，配置完成后点击“下一步”继续。
`;HelpFrmTreeText=`
#### 操作说明
- 请在左侧表单目录树中勾选要授权给该二级管理员的**表单目录**。
- 勾选完成后点击“下一步/完成”保存配置。

#### 注意事项
- 二级管理员的表单管理范围以此处勾选的目录为准。
`};export{o as GPN_SingleAdminer};