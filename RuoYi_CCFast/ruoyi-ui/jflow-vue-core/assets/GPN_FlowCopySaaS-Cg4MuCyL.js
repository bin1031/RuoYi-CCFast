var y=Object.defineProperty;var P=(e,o,r)=>o in e?y(e,o,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[o]=r;var F=(e,o,r)=>P(e,typeof o!="symbol"?o+"":o,r);var p=(e,o,r)=>new Promise((d,w)=>{var m=t=>{try{s(r.next(t))}catch(n){w(n)}},N=t=>{try{s(r.throw(t))}catch(n){w(n)}},s=t=>t.done?d(t.value):Promise.resolve(t.value).then(m,N);s((r=r.apply(e,o)).next())});import{X as h,y as G,G as l,k as i,H as _,r as g}from"./entry/index-D1KiW6Ye-1772173619516.js";import{b as A}from"./antd-CUTIsBG-.js";import"./vue-B_nnECRD.js";class x extends h{constructor(){super("GPN_FlowCopySaaS");F(this,"FlowSortHelp",`
#### 选择租户
- **功能说明**: 选择目标租户，系统将把选中的流程复制到该租户下。
- **操作步骤**:
  1. 选择租户名称。
  2. 点击下一步执行复制。
- **注意事项**:
  - 当一次复制多个流程时，完成后会自动关闭并刷新列表。
`);this.PageTitle="流程复制"}Init(){return p(this,null,function*(){this.AddGroup("A","流程复制"),this.SelectItemsByList("SelectFlowSort",`${this.params.BtnLab||""} - 选择租户`,this.FlowSortHelp,!1,G.srcSelectOrgs)})}GenerSorts(){return p(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(r,d,w,m,N){return p(this,null,function*(){const s=(this.params.FlowNos||"").toString().trim();if(!s)return new l(i.Error,"请选择要复制的流程。");const t=(w||"").trim();if(!t)return new l(i.Error,"请选择目标租户。");const n=s.split(",").map(a=>a.trim()).filter(Boolean),S=[];for(const a of n){const c=new _("BP.WF.HttpHandler.WF_Admin_CCBPMDesigner");c.AddPara("FlowNo",a),c.AddPara("FlowSort",t);const u=yield c.DoMethodReturnString("FlowCopy");if(!u)return new l(i.Error,`流程[${a}]复制失败：未返回新流程编号。`);S.push(u)}const f=S.join(",");if(A.info(`流程[${s}]复制成功，新的流程编号：${f}`),n.length>1)return new l(i.CloseAndReload,"复制成功");{const a=g.UrlFlowD(f);return new l(i.OpenUrlByNewWindow,a)}})}}export{x as GPN_FlowCopySaaS};
