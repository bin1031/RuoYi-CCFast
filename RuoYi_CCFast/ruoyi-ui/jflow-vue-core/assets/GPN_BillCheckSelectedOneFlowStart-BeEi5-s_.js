var h=Object.defineProperty;var I=(l,o,t)=>o in l?h(l,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):l[o]=t;var c=(l,o,t)=>I(l,typeof o!="symbol"?o+"":o,t);var B=(l,o,t)=>new Promise((m,a)=>{var p=e=>{try{r(t.next(e))}catch(i){a(i)}},n=e=>{try{r(t.throw(e))}catch(i){a(i)}},r=e=>e.done?m(e.value):Promise.resolve(e.value).then(p,n);r((t=t.apply(l,o)).next())});import{X as u,y as w,H as P,r as f,G as y,k as F}from"./entry/index-D1KiW6Ye-1772173619516.js";import{a as S}from"./FrmBill-BD0T12Rn.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./FrmAdm-6C8WX9pQ.js";import"./MapData-LaKCjg3t.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-BQ5C-aip.js";import"./Collection-BKD-UG82.js";import"./PG_Group2Method-Bx6IvZix.js";import"./PageBasePanelGroup-D8t1ppBa.js";import"./GroupMethod-B6JlDYW7.js";import"./PCenter-lBIa8GRF.js";import"./PowerCenter-BpNmIED5.js";import"./Method-Cy8oGRVC.js";import"./SearchFKEnum-kTnKDoVS.js";import"./GPE_ActiveDDL-qKS63HqT.js";import"./PageBaseGroupEdit-XA5NiGIs.js";import"./Help-D0bDMZWg.js";import"./MapExt-BqYiDMSK.js";import"./GPEActiveDDLSelfSetting2025-BOprWPrV.js";import"./GPE_AutoFullDLL-BFk2t7lw.js";import"./GPEAutoFullDLL-tG_HBYiE.js";import"./GPEAutoFullDDLSFTable-C00b6aW8.js";import"./DBRole-B6JKZcY7.js";import"./GPE_FrmType-BDpeQFC4.js";import"./Flow-TIiSVH0F.js";import"./SelfCheck-CqPmv70J.js";import"./ByEmpNo-BG9Idr9q.js";import"./MapExtSearchCol-BBg9rUmM.js";class ot extends u{constructor(){super("GPN_BillCheckSelectedOneFlowStart");c(this,"Imp",`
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
#### 选择要启动的流程
- **功能说明**: 从单据关联的流程列表中选择要启动的流程
- **操作步骤**:
  1. 从流程列表中选择一个流程
  2. 系统会自动创建流程实例并关联到当前单据
  3. 自动跳转到流程处理页面
- **适用场景**: 
  - 需要从单据启动流程
  - 需要将单据数据传递给流程
- **注意事项**: 
  - 只能选择单据已关联的流程
  - 流程启动后会创建新的流程实例
  - 流程实例会关联到当前单据
`);this.PageTitle="启动流程"}Init(){return B(this,null,function*(){this.AddGroup("A","启动流程");const t=this.RequestVal("FrmID"),m=new S;m.No=t,yield m.Retrieve();const a=m.BillCheckTag.toString().split(","),p=m.BillCheckTagT.toString().split(",");let n="";for(let s=0;s<a.length;s++){const N=a[s],d=p[s];n+="@"+N+"="+d}const r=w.AtParaStringToJson(n),e=Object.keys(r),i=[];for(const s of e)i.push({No:s,Name:r[s]});this.SelectItemsByList("Imp","选择要启动的流程",this.Imp_Help,!1,JSON.stringify(i))})}GenerSorts(){return B(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,m,a,p,n){return B(this,null,function*(){const r=new P("BP.CCBill.WF_CCBill");r.AddPara("FlowNo",a),r.AddPara("FrmID",this.RequestVal("FrmID"));const i=(yield r.DoMethodReturnString("MyBill_CreateBlankBillID")).split("@"),s=i[1],N=i[0],d=f.UrlMyFlow(s,"&WorkID="+N+"&FrmID="+this.RequestVal("FrmID"));return new y(F.GoToUrl,d)})}}export{ot as GPN_BillCheckSelectedOneFlowStart};
