var u=Object.defineProperty;var w=(i,o,t)=>o in i?u(i,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[o]=t;var c=(i,o,t)=>w(i,typeof o!="symbol"?o+"":o,t);var N=(i,o,t)=>new Promise((s,m)=>{var a=r=>{try{e(t.next(r))}catch(n){m(n)}},l=r=>{try{e(t.throw(r))}catch(n){m(n)}},e=r=>r.done?s(r.value):Promise.resolve(r.value).then(a,l);e((t=t.apply(i,o)).next())});import{X as y,y as B,r as g,G,k as P}from"./entry/index-D1KiW6Ye-1772173619516.js";import{a as I}from"./FrmBill-BD0T12Rn.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./FrmAdm-6C8WX9pQ.js";import"./MapData-LaKCjg3t.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-BQ5C-aip.js";import"./Collection-BKD-UG82.js";import"./PG_Group2Method-Bx6IvZix.js";import"./PageBasePanelGroup-D8t1ppBa.js";import"./GroupMethod-B6JlDYW7.js";import"./PCenter-lBIa8GRF.js";import"./PowerCenter-BpNmIED5.js";import"./Method-Cy8oGRVC.js";import"./SearchFKEnum-kTnKDoVS.js";import"./GPE_ActiveDDL-qKS63HqT.js";import"./PageBaseGroupEdit-XA5NiGIs.js";import"./Help-D0bDMZWg.js";import"./MapExt-BqYiDMSK.js";import"./GPEActiveDDLSelfSetting2025-BOprWPrV.js";import"./GPE_AutoFullDLL-BFk2t7lw.js";import"./GPEAutoFullDLL-tG_HBYiE.js";import"./GPEAutoFullDDLSFTable-C00b6aW8.js";import"./DBRole-B6JKZcY7.js";import"./GPE_FrmType-BDpeQFC4.js";import"./Flow-TIiSVH0F.js";import"./SelfCheck-CqPmv70J.js";import"./ByEmpNo-BG9Idr9q.js";import"./MapExtSearchCol-BBg9rUmM.js";class tt extends y{constructor(){super("GPN_BillCheckEditFlow");c(this,"Imp",`
  #### 帮助
   - 上传模板、选择模式进行导入流程操作.
  ##### 选择模式说明
   - 作为新流程导入1：由ccbpm自动生成新的流程编号
   - 作为新流程导入2：使用流程模版里面的流程编号，如果该编号已经存在系统则会提示错误
   - 作为新流程导入3：使用流程模版里面的流程编号，如果该编号已经存在系统则会覆盖此流程
  `);c(this,"BPMN2",`
  #### 帮助
  - 导入符合bpmn2.0格式的文件.
  `);c(this,"Imp_Help",`
#### 请选择要编辑的流程
- **功能说明**: 从单据关联的流程列表中选择要编辑的流程
- **操作步骤**:
  1. 从流程列表中选择一个流程
  2. 系统会自动打开流程设计器
  3. 可以在流程设计器中编辑流程配置
- **适用场景**: 
  - 需要编辑单据关联的流程
  - 需要修改流程配置
- **注意事项**: 
  - 只能选择单据已关联的流程
  - 流程编辑会在新窗口中打开
  - 编辑后需要保存才能生效
`);this.PageTitle="编辑流程"}Init(){return N(this,null,function*(){this.AddGroup("A","编辑流程");const t=this.RequestVal("FrmID"),s=new I;s.No=t,yield s.Retrieve();const m=s.BillCheckTag.toString().split(","),a=s.BillCheckTagT.toString().split(",");let l="";for(let p=0;p<m.length;p++){const f=m[p],h=a[p];l+="@"+f+"="+h}const e=B.AtParaStringToJson(l),r=Object.keys(e),n=[];for(const p of r)n.push({No:p,Name:e[p]});this.SelectItemsByList("Imp","请选择要编辑的流程",this.Imp_Help,!1,JSON.stringify(n))})}GenerSorts(){return N(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,s,m,a,l){return N(this,null,function*(){const e=g.UrlFlowD(m);return new G(P.OpenUrlByNewWindow,e)})}}export{tt as GPN_BillCheckEditFlow};
