import{Dl as e,Sj as t,aM as n,xj as r}from"./mobile-app-B7PGQM-Z.js";var i=class extends t{constructor(){super(`GPN_AIFlowCheck`),this.PageTitle=`AI流程检查`}async Init(){this.AddGroup(`A`,`AI流程检查`),this.AddBlank(`DeliveryWay`,`接受人规则`,this.DeliveryWay1),this.Table(`DeliveryWay.Nodes`,`内容输出`,this.DeliveryWay2,!0,this.GenerNodes)}async GenerNodes(){let t=new e(`BP.WF.HttpHandler.WF_Admin_AI`);t.AddPara(`FlowNo`,this.RequestVal(`FlowNo`));let n=await t.DoMethodReturnJson(`AiFlow_NodesDeliveryWayGener`);return JSON.stringify(n)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(t,i,a,o,s){if((t||``)===`DeliveryWay.Nodes`){let t=new e(`BP.WF.HttpHandler.WF_Admin_AI`);t.AddPara(`FlowNo`,this.RequestVal(`FlowNo`));let i=await t.DoMethodReturnString(`AiFlow_NodesDeliveryWaySave`);return new r(n.Message,i)}return new r(n.DoNothing,``)}DeliveryWay1=`
#### 接收人规则
- **功能说明**: 接收人规则用于定义“谁可以处理指定节点的工作”。
- **适用场景**:
  - 绑定接收人
  - 绑定部门
  - 绑定岗位
  - 其他 30+ 种规则组合
- **注意事项**: AI 仅给出建议，最终规则请结合业务权限校验。
`;DeliveryWay2=`
#### 内容输出
- **功能说明**: 展示 AI 生成的节点接收人规则建议结果。
- **操作步骤**:
  1. 点击“内容输出”生成建议。
  2. 确认后保存，系统将写入对应节点配置。
`};export{i as GPN_AIFlowCheck};