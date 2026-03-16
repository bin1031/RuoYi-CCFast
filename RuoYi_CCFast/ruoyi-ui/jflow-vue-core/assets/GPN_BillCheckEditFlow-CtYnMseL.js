import{Rs as e,Sj as t,_A as n,aM as r,nM as i,xj as a}from"./mobile-app-B7PGQM-Z.js";var o=class extends t{constructor(){super(`GPN_BillCheckEditFlow`),this.PageTitle=`编辑流程`}async Init(){this.AddGroup(`A`,`编辑流程`);let t=this.RequestVal(`FrmID`),n=new e;n.No=t,await n.Retrieve();let r=n.BillCheckTag.toString().split(`,`),a=n.BillCheckTagT.toString().split(`,`),o=``;for(let e=0;e<r.length;e++){let t=r[e],n=a[e];o+=`@`+t+`=`+n}let s=i.AtParaStringToJson(o),c=Object.keys(s),l=[];for(let e of c)l.push({No:e,Name:s[e]});this.SelectItemsByList(`Imp`,`请选择要编辑的流程`,this.Imp_Help,!1,JSON.stringify(l))}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(e,t,i,o,s){let c=n.UrlFlowD(i);return new a(r.OpenUrlByNewWindow,c)}Imp=`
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
`};export{o as GPN_BillCheckEditFlow};