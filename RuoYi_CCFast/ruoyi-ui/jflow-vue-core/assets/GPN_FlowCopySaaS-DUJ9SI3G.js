import{Ik as e,Sj as t,_A as n,aM as r,nM as i,nR as a,xj as o}from"./mobile-app-B7PGQM-Z.js";var s=class extends t{constructor(){super(`GPN_FlowCopySaaS`),this.PageTitle=`流程复制`}async Init(){this.AddGroup(`A`,`流程复制`),this.SelectItemsByList(`SelectFlowSort`,`${this.params.BtnLab||``} - 选择租户`,this.FlowSortHelp,!1,i.srcSelectOrgs)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(t,i,s,c,l){let u=(this.params.FlowNos||``).toString().trim();if(!u)return new o(r.Error,`请选择要复制的流程。`);let d=(s||``).trim();if(!d)return new o(r.Error,`请选择目标租户。`);let f=u.split(`,`).map(e=>e.trim()).filter(Boolean),p=[];for(let t of f){let n=new e(`BP.WF.HttpHandler.WF_Admin_CCBPMDesigner`);n.AddPara(`FlowNo`,t),n.AddPara(`FlowSort`,d);let i=await n.DoMethodReturnString(`FlowCopy`);if(!i)return new o(r.Error,`流程[${t}]复制失败：未返回新流程编号。`);p.push(i)}let m=p.join(`,`);if(a.info(`流程[${u}]复制成功，新的流程编号：${m}`),f.length>1)return new o(r.CloseAndReload,`复制成功`);{let e=n.UrlFlowD(m);return new o(r.OpenUrlByNewWindow,e)}}FlowSortHelp=`
#### 选择租户
- **功能说明**: 选择目标租户，系统将把选中的流程复制到该租户下。
- **操作步骤**:
  1. 选择租户名称。
  2. 点击下一步执行复制。
- **注意事项**:
  - 当一次复制多个流程时，完成后会自动关闭并刷新列表。
`};export{s as GPN_FlowCopySaaS};