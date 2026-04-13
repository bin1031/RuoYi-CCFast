import{CF as e,GF as t,RM as n,SF as r,ZP as i,fP as a,oB as o}from"./mobile-app-CtoiDAbU.js";var s=class extends a{constructor(){let{t:e}=t();super(`GPN_ChangeParentNo`),this.PageTitle=`修改上级部门`}async Init(){let{t:e}=t();this.AddGroup(`ChangeParent`,`修改上级部门`),this.SelectItemsByTree(`ChangeParent`,`选择部门`,this.ChangeParent_Help,!1,i.srcDeptLazily,i.srcDeptRoot,!0,``,!0)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(t,i,a,s,c){if(t===`ChangeParent`){let t=new n(this.PKVal);if(await t.Retrieve(),t.ParentNo==a)return;if(t.ParentNo=a,await t.Update(),e.CCBPMRunModel!=r.Single){let e=new n(a);if(await e.Retrieve(),e.OrgNo!=t.OrgNo){o.error(`调整部门上级的时候,所属组织发生变化,不能切换`);return}}o.success(`设置成功`)}}ChangeParent_Help=`
#### 选择部门
- **功能说明**: 选择新的上级部门
- **操作步骤**:
  1. 从部门树中选择一个部门作为新的上级部门
  2. 系统会自动更新部门的上级关系
- **注意事项**: 
  - 不能选择自己作为上级部门
  - 不能选择自己的子部门作为上级部门
  - 修改上级部门会影响部门的层级关系
  - 如果新上级部门属于不同组织，系统会提示错误
`};export{s as GPN_ChangeParentNo};