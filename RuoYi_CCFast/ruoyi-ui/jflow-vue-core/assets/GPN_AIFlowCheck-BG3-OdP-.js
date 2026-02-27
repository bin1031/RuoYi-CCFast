var w=Object.defineProperty;var c=(o,t,e)=>t in o?w(o,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[t]=e;var d=(o,t,e)=>c(o,typeof t!="symbol"?t+"":t,e);var s=(o,t,e)=>new Promise((n,l)=>{var y=r=>{try{i(e.next(r))}catch(a){l(a)}},N=r=>{try{i(e.throw(r))}catch(a){l(a)}},i=r=>r.done?n(r.value):Promise.resolve(r.value).then(y,N);i((e=e.apply(o,t)).next())});import{X as p,G as A,k as h}from"./entry/index-D1KiW6Ye-1772173619516.js";import u from"./HttpHandler-BXXYgg3R.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";class G extends p{constructor(){super("GPN_AIFlowCheck");d(this,"DeliveryWay1",`
#### 接收人规则
- **功能说明**: 接收人规则用于定义“谁可以处理指定节点的工作”。
- **适用场景**:
  - 绑定接收人
  - 绑定部门
  - 绑定岗位
  - 其他 30+ 种规则组合
- **注意事项**: AI 仅给出建议，最终规则请结合业务权限校验。
`);d(this,"DeliveryWay2",`
#### 内容输出
- **功能说明**: 展示 AI 生成的节点接收人规则建议结果。
- **操作步骤**:
  1. 点击“内容输出”生成建议。
  2. 确认后保存，系统将写入对应节点配置。
`);this.PageTitle="AI流程检查"}Init(){return s(this,null,function*(){this.AddGroup("A","AI流程检查"),this.AddBlank("DeliveryWay","接受人规则",this.DeliveryWay1),this.Table("DeliveryWay.Nodes","内容输出",this.DeliveryWay2,!0,this.GenerNodes)})}GenerNodes(){return s(this,null,function*(){const e=new u("BP.WF.HttpHandler.WF_Admin_AI");e.AddPara("FlowNo",this.RequestVal("FlowNo"));const n=yield e.DoMethodReturnJson("AiFlow_NodesDeliveryWayGener");return JSON.stringify(n)})}GenerSorts(){return s(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,n,l,y,N){return s(this,null,function*(){if((e||"")==="DeliveryWay.Nodes"){const r=new u("BP.WF.HttpHandler.WF_Admin_AI");r.AddPara("FlowNo",this.RequestVal("FlowNo"));const a=yield r.DoMethodReturnString("AiFlow_NodesDeliveryWaySave");return new A(h.Message,a)}return new A(h.DoNothing,"")})}}export{G as GPN_AIFlowCheck};
