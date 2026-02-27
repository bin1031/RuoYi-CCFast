var N=Object.defineProperty;var S=(e,o,r)=>o in e?N(e,o,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[o]=r;var u=(e,o,r)=>S(e,typeof o!="symbol"?o+"":o,r);var l=(e,o,r)=>new Promise((c,a)=>{var d=t=>{try{n(r.next(t))}catch(s){a(s)}},F=t=>{try{n(r.throw(t))}catch(s){a(s)}},n=t=>t.done?c(t.value):Promise.resolve(t.value).then(d,F);n((r=r.apply(e,o)).next())});import{X as m,y,G as w,k as p,H as G,r as _}from"./entry/index-D1KiW6Ye-1772173619516.js";import{b as f}from"./antd-CUTIsBG-.js";import"./vue-B_nnECRD.js";class g extends m{constructor(){super("GPN_FlowCopy");u(this,"FlowSortHelp",`
#### 选择流程目录
- **功能说明**: 选择新流程要放入的流程目录（分类）。
- **操作步骤**:
  1. 在列表中选择目标流程目录。
  2. 点击下一步，系统将复制流程并打开新流程设计器。
- **注意事项**:
  - 复制后会生成新的流程编号。
`);this.PageTitle="流程复制"}Init(){return l(this,null,function*(){this.AddGroup("A","流程复制"),this.SelectItemsByList("SelectFlowSort","选择流程目录",this.FlowSortHelp,!1,y.srcFlowSorts)})}GenerSorts(){return l(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(r,c,a,d,F){return l(this,null,function*(){const n=this.RefPKVal,t=a||"";if(!t)return new w(p.Error,"请选择目标流程目录。");const s=new G("BP.WF.HttpHandler.WF_Admin_CCBPMDesigner");s.AddPara("FlowNo",n),s.AddPara("FlowSort",t);const i=yield s.DoMethodReturnString("FlowCopy");if(!i)return new w(p.Error,"创建失败：未返回新流程编号。");f.info("流程创建成功，模板编号："+i);const P=_.UrlFlowD(i);return new w(p.OpenUrlByNewWindow,P)})}}export{g as GPN_FlowCopy};
