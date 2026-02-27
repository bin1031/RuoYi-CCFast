var N=Object.defineProperty;var _=(n,t,e)=>t in n?N(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var l=(n,t,e)=>_(n,typeof t!="symbol"?t+"":t,e);var o=(n,t,e)=>new Promise((c,s)=>{var p=r=>{try{a(e.next(r))}catch(i){s(i)}},P=r=>{try{a(e.throw(r))}catch(i){s(i)}},a=r=>r.done?c(r.value):Promise.resolve(r.value).then(p,P);a((e=e.apply(n,t)).next())});import{X as d,x as g,y as u,cK as h,cd as f,l as m}from"./entry/index-D1KiW6Ye-1772173619516.js";import{b as C}from"./antd-CUTIsBG-.js";import"./vue-B_nnECRD.js";class B extends d{constructor(){const{t:e}=g();super("GPN_ChangeParentNo");l(this,"ChangeParent_Help",`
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
`);this.PageTitle="修改上级部门"}Init(){return o(this,null,function*(){const{t:e}=g();this.AddGroup("ChangeParent","修改上级部门"),this.SelectItemsByTree("ChangeParent","选择部门",this.ChangeParent_Help,!1,u.srcDeptLazily,u.srcDeptRoot,!0,"",!0)})}GenerSorts(){return o(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,c,s,p,P){return o(this,null,function*(){if(e==="ChangeParent"){const a=new h(this.PKVal);if(yield a.Retrieve(),a.ParentNo==s)return;if(a.ParentNo=s,yield a.Update(),f.CCBPMRunModel!=m.Single){const r=new h(s);if(yield r.Retrieve(),r.OrgNo!=a.OrgNo){C.error("调整部门上级的时候,所属组织发生变化,不能切换");return}}C.success("设置成功")}})}}export{B as GPN_ChangeParentNo};
