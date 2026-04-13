import{HD as e,UD as t,db as n}from"./mobile-app-CtoiDAbU.js";var r=class extends n{constructor(){super(`GPE_CancelRole`),this.PageTitle=`撤销规则`}Init(){this.entity=new e,this.KeyOfEn=t.CancelRole,this.AddGroup(`A`,`+撤销规则`),this.Blank(`0`,`上一步可以撤销`,this.Desc0),this.Blank(`1`,`不能撤销`,this.Desc0),this.Blank(`2`,`上一步与开始节点可以撤销`,this.Desc0),this.Blank(`3`,`指定的节点可以撤销`,this.Desc0)}AfterSave(e,t){}BtnClick(e,t,n){}Desc0=`
  #### 撤销规则说明
  - **上一步可以撤销**：只有上一个节点的处理人可以撤销当前节点的工作，撤销后流程退回到上一个节点
  - **不能撤销**：任何节点都不能撤销当前节点的工作，流程不能退回
  - **上一步与开始节点可以撤销**：上一个节点和开始节点（发起人）可以撤销当前节点的工作
  - **指定的节点可以撤销**：只有指定的节点可以撤销当前节点的工作，需要配置指定节点列表
  - **注意事项**：撤销操作会将流程退回到指定节点，需要谨慎使用
`};export{r as GPE_CancelRole};