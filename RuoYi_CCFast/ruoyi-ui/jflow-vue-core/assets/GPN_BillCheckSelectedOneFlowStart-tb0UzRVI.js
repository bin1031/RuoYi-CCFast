import{GM as e,Oc as t,ZP as n,dP as r,fP as i,gj as a,rF as o}from"./mobile-app-CtoiDAbU.js";var s=class extends i{constructor(){super(`GPN_BillCheckSelectedOneFlowStart`),this.PageTitle=`启动流程`}async Init(){this.AddGroup(`A`,`启动流程`);let e=this.RequestVal(`FrmID`),r=new t;r.No=e,await r.Retrieve();let i=r.BillCheckTag.toString().split(`,`),a=r.BillCheckTagT.toString().split(`,`),o=``;for(let e=0;e<i.length;e++){let t=i[e],n=a[e];o+=`@`+t+`=`+n}let s=n.AtParaStringToJson(o),c=Object.keys(s),l=[];for(let e of c)l.push({No:e,Name:s[e]});this.SelectItemsByList(`Imp`,`选择要启动的流程`,this.Imp_Help,!1,JSON.stringify(l))}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(t,n,i,s,c){let l=new a(`BP.CCBill.WF_CCBill`);l.AddPara(`FlowNo`,i),l.AddPara(`FrmID`,this.RequestVal(`FrmID`));let u=(await l.DoMethodReturnString(`MyBill_CreateBlankBillID`)).split(`@`),d=u[1],f=u[0],p=e.UrlMyFlow(d,`&WorkID=`+f+`&FrmID=`+this.RequestVal(`FrmID`));return new r(o.GoToUrl,p)}Imp=`
  #### 帮助
   - 上传模板、选择模式进行导入流程操作.
  ##### 选择模式说明
   - 作为新流程导入1：由ccbpm自动生成新的流程编号
   - 作为新流程导入2：使用流程模版里面的流程编号，如果该编号已经存在系统则会提示错误
   - 作为新流程导入3：使用流程模版里面的流程编号，如果该编号已经存在系统则会覆盖此流程
  `;BPMN2=`
  #### 帮助
  - 导入符合bpmn2.0格式的文件.
  `;Imp_Help=`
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
`};export{s as GPN_BillCheckSelectedOneFlowStart};