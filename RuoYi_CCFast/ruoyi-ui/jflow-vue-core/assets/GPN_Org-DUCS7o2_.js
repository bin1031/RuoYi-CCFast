import{CM as e,Dl as t,Fk as n,Sj as r,_A as i,aM as a,nR as o,xj as s}from"./mobile-app-B7PGQM-Z.js";var c=class extends r{constructor(){super(`GPN_Org`),this.PageTitle=`新建组织`}async Init(){if(console.log({WebUser:n}),n.No!=`admin`){o.error(`err@您好:`+n.Name+`,非管理员用户不能执行.`);return}this.AddGroup(`A`,`组织`),this.TextBox2_NameNo(`Emp`,`新建组织`,this.Emp_Help,``,`组织账号`,`组织名称`,``)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(r,o,c,l,u){if(RegExp(`[一-龥]+`).test(l))return new s(a.Error,`组织账号不允许包含中文字符，请输入半角字母/数字/下划线。`);if(l==null||l==null)return new s(a.Error,`组织账号不能为空。`);let d=new t(`BP.Cloud.HttpHandler.Admin`);d.AddPara(`SortNo`,o),d.AddPara(`OrgNo`,l),d.AddPara(`OrgName`,c);let f=await d.DoMethodReturnString(`Organization_CreateOrg`);return f.includes(`err@`)==1?new s(a.Message,f):n.CCBPMRunModel==e.SAAS?new s(a.GoToUrl,i.UrlEn(`TS.SaaS.OrgAdmin`,l)):new s(a.GoToUrl,i.UrlEn(`TS.Port.AdminGroup.Org`,l))}Emp_Help=`
#### 新建组织
- **功能说明**: 创建新的组织架构
- **权限要求**: 仅管理员可以执行此操作
- **操作步骤**:
  1. 输入组织账号（必须是半角字母、数字或下划线，不能包含中文字符）
  2. 输入组织名称
  3. 系统会自动创建组织
- **注意事项**: 
  - 组织账号不能包含中文字符
  - 组织账号必须唯一
  - 创建成功后会自动跳转到组织管理页面
`};export{c as GPN_Org};