import{GM as e,ZP as t,dP as n,fP as r,gj as i,oB as a,rF as o}from"./mobile-app-CtoiDAbU.js";var s=class extends r{constructor(){super(`GPN_FlowCopySaaS`),this.PageTitle=`流程复制`}async Init(){this.AddGroup(`A`,`流程复制`),this.SelectItemsByList(`SelectFlowSort`,`${this.params.BtnLab||``} - 选择租户`,this.FlowSortHelp,!1,t.srcSelectOrgs)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(t,r,s,c,l){let u=(this.params.FlowNos||``).toString().trim();if(!u)return new n(o.Error,`请选择要复制的流程。`);let d=(s||``).trim();if(!d)return new n(o.Error,`请选择目标租户。`);let f=u.split(`,`).map(e=>e.trim()).filter(Boolean),p=[];for(let e of f){let t=new i(`BP.WF.HttpHandler.WF_Admin_CCBPMDesigner`);t.AddPara(`FlowNo`,e),t.AddPara(`FlowSort`,d);let r=await t.DoMethodReturnString(`FlowCopy`);if(!r)return new n(o.Error,`流程[${e}]复制失败：未返回新流程编号。`);p.push(r)}let m=p.join(`,`);if(a.info(`流程[${u}]复制成功，新的流程编号：${m}`),f.length>1)return new n(o.CloseAndReload,`复制成功`);{let t=e.UrlFlowD(m);return new n(o.OpenUrlByNewWindow,t)}}FlowSortHelp=`
#### 选择租户
- **功能说明**: 选择目标租户，系统将把选中的流程复制到该租户下。
- **操作步骤**:
  1. 选择租户名称。
  2. 点击下一步执行复制。
- **注意事项**:
  - 当一次复制多个流程时，完成后会自动关闭并刷新列表。
`};export{s as GPN_FlowCopySaaS};