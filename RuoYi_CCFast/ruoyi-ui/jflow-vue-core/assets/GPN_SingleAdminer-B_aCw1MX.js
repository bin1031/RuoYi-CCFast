var S=Object.defineProperty;var h=(o,s,r)=>s in o?S(o,s,{enumerable:!0,configurable:!0,writable:!0,value:r}):o[s]=r;var u=(o,s,r)=>h(o,typeof s!="symbol"?s+"":s,r);var w=(o,s,r)=>new Promise((c,m)=>{var a=t=>{try{i(r.next(t))}catch(e){m(e)}},E=t=>{try{i(r.throw(t))}catch(e){m(e)}},i=t=>t.done?c(t.value):Promise.resolve(t.value).then(a,E);i((r=r.apply(o,s)).next())});import{X as y,y as p,G as n,k as l,at as T,W as F}from"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";class P extends y{constructor(){super("GPN_SingleAdminer");u(this,"HelpEmpText",`
#### 操作说明
- 本页面选择管理员，请在左侧组织机构树中逐级展开部门，找到并勾选人员作为二级管理员。
- 勾选人员后点击“下一步”，继续配置可管理的流程目录与表单目录。

#### 注意事项
- 已设置过的管理员不能重复设置。
- 二级管理员的权限范围以你后续选择的“流程目录/表单目录”为准。
`);u(this,"HelpFlowSortText",`
#### 操作说明
- 请在左侧流程目录树中勾选要授权给该二级管理员的**流程目录**。
- 你勾选的目录将作为权限范围，二级管理员仅可管理这些目录下的流程。

#### 注意事项
- 请选择流程目录节点，配置完成后点击“下一步”继续。
`);u(this,"HelpFrmTreeText",`
#### 操作说明
- 请在左侧表单目录树中勾选要授权给该二级管理员的**表单目录**。
- 勾选完成后点击“下一步/完成”保存配置。

#### 注意事项
- 二级管理员的表单管理范围以此处勾选的目录为准。
`);this.PageTitle="设置二级管理员",this.ForEntityClassID="TS.Port.OrgAdminer"}Init(){this.AddGroup("A","设置二级管理员"),this.SelectItemsByTreeEns("Emp","选择管理员",this.HelpEmpText,!1,p.srcDeptLazily,"0",p.srcEmpLazily,"",!0,p.srcEmpSearchKey),this.SelectItemsByTree("Emp.Flow","选择流程目录",this.HelpFlowSortText,!0,p.srcFlowSorts,"0"),this.SelectItemsByTree("Emp.Flow.Frm","选择表单目录",this.HelpFrmTreeText,!0,p.srcFrmTree,"0")}GenerSorts(){return w(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(r,c,m,a,E){return w(this,null,function*(){if(r=="Emp"){const i=m;if(!m)return new n(l.Error,"请选择人员");const t=a,e=new T;return e.MyPK=F.DeptNo+"_"+i,(yield e.RetrieveFromDBSources())==1?new n(l.Error,t+"已经是管理员不需要设计"):void 0}if(r=="Emp.Flow")return m?void 0:new n(l.Error,"请选择流程目录");if(r=="Emp.Flow.Frm"){if(!m)return new n(l.Error,"请选择表单目录");const i=this.RequestVal("tb1","Emp"),t=this.RequestVal("tb2","Emp"),e=new T;return e.MyPK=F.DeptNo+"_"+i,(yield e.RetrieveFromDBSources())==1?new n(l.Close,t+"已经是管理员不需要设计"):(e.OrgNo=F.DeptNo,e.FK_Emp=i,e.EmpName=t,e.FlowSorts=this.RequestVal("tb1","Emp.Flow"),e.FlowSortsT=this.RequestVal("tb2","Emp.Flow"),e.FrmTrees=m,e.FrmTreesT=a,yield e.Insert(),new n(l.CloseAndReload,"二级管理已经配置完成"))}})}}export{P as GPN_SingleAdminer};
