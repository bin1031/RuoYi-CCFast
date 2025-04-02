var n=(w,s,e)=>new Promise((l,a)=>{var p=o=>{try{r(e.next(o))}catch(t){a(t)}},i=o=>{try{r(e.throw(o))}catch(t){a(t)}},r=o=>o.done?l(o.value):Promise.resolve(o.value).then(p,i);r((e=e.apply(w,s)).next())});import{P as N,H as P,G as u,l as F}from"./entry/index-DdcqAyfM-1743557192760.js";import{b as d}from"./antd-sjPPzB7V.js";import"./vue-B6GVRDGm.js";class y extends N{constructor(){super("GPN_FlowCopy"),this.PageTitle="流程复制"}Init(){return n(this,null,function*(){this.AddGroup("A","流程复制");const s=`
#### 流程复制帮助指南
- 请从列表中选择目标流程目录，点击下一步。
`;this.RefPKVal,this.SelectItemsByList("SelectFlowSort","选择流程目录",s,!1,`
    SELECT No,Name FROM wf_flowsort 
     `)})}GenerSorts(){return n(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(s,e,l,a,p){return n(this,null,function*(){const i=this.RefPKVal,r=l,o=new P("BP.WF.HttpHandler.WF_Admin_CCBPMDesigner");o.AddPara("FlowNo",i),o.AddPara("FlowSort",r);const t=yield o.DoMethodReturnString("FlowCopy");if(t==null||t==null)return d.info("创建失败:"+t),null;d.info("流程创建成功,模板编号:"+t);const c="/#/WF/Designer/EditFlow?FlowNo="+t;return new u(F.OpenUrlByNewWindow,c)})}}export{y as GPN_FlowCopy};
