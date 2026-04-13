import{dP as e,fP as t,nb as n,rF as r}from"./mobile-app-CtoiDAbU.js";import{n as i}from"./GenerWorker-Ddzv6-kK.js";var a=class extends t{constructor(){super(`GPN_BillReturn`),this.PageTitle=`退回`,this.SortNameLabel=`退回到`}Init(){this.TextArea(`Info`,`退回信息`,this.Info_Help,`退回原因`,`不同意，请重新修改`,`请输入退回原因，不能为空`)}async GenerSorts(){let e=new i;await e.Retrieve(`WorkID`,this.RequestVal(`WorkID`),`PassSta`,2,`Idx`);for(let t=0;t<e.length;t++){let n=e[t];n.No=n.Idx,n.Name=n.EmpNo+`,`+n.EmpName}return e}async Save_TextBox_X(t,i,a,o,s){if(t==`Info`)try{let t=this.RequestVal(`WorkID`),o=await n.ReturnWork(Number.parseInt(t),Number.parseInt(i),a);return new e(r.Message,o)}catch(t){return new e(r.Error,t)}}Imp=`
  #### 帮助
   - 上传模板、选择模式进行导入流程操作.
  ##### 选择模式说明
   - 作为新流程导入1：由ccbpm自动生成新的流程编号
   - 作为新流程导入2：使用流程模版里面的流程编号，如果该编号已经存在系统则会提示错误
   - 作为新流程导入3：使用流程模版里面的流程编号，如果该编号已经存在系统则会覆盖此流程
  `;BPMN2=`
  #### 帮助
  - 导入符合bpmn2.0格式的文件.
  `;Info_Help=`
#### 退回信息
- **功能说明**: 输入退回原因，说明为什么要退回单据
- **操作步骤**:
  1. 选择要退回到的节点
  2. 输入退回原因
  3. 确认退回操作
- **注意事项**: 
  - 退回原因不能为空
  - 退回原因会记录到流程日志中
  - 退回后，单据会返回到指定的节点
  - 退回操作不可撤销，请谨慎操作
`};export{a as GPN_BillReturn};