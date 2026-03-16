import{Rl as e,Sj as t,Wc as n,_A as r,aM as i,nM as a,qu as o,xj as s}from"./mobile-app-B7PGQM-Z.js";var c=class extends t{constructor(){super(`GPN_NewSubFlow`),this.ForEntityClassID=`TS.WF.SFlow.SubFlow`,this.PageTitle=`新建子流程`}Init(){this.AddGroup(`A`,`请选择子流程模式`);let e=this.RequestVal(`FlowNo`),t=a.srcFlowSorts,n=a.SQLOfSubFlowSrcList(e);this.SelectItemsByGroupList(`0`,`手工启动子流程`,this.Docs0,!1,t,n),this.SelectItemsByGroupList(`1`,`自动启动子流程`,this.Docs1,!1,t,n),this.SelectItemsByGroupList(`2`,`延续子流程`,this.Docs2,!1,t,n),this.SelectItemsByGroupList(`3`,`发起导航创建子流程(对开始节点有效)`,this.Docs3,!1,t,n)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(t,a,c,l,u){let d=c;if(d===``)return new s(i.Error,`请输入流程编号`);let f=this.RequestVal(`RefPKVal`),p=new e(d);await p.Retrieve();let m=new o(f);await m.Retrieve();let h=new n;if(h.MyPK=f+`_`+d+`_`+t,await h.IsExits()===!0)return new s(i.Message,`子流程已经存在`);h.FK_Flow=m.FK_Flow,h.FK_Node=f,h.SubFlowNo=p.No,h.SubFlowName=p.Name,h.SubFlowType=t;let g=new o;g.NodeID=f,await g.Retrieve();let _=``;if(t===`0`&&(_=`TS.WF.SFlow.SubFlowHand`),t===`1`&&(_=`TS.WF.SFlow.SubFlowAuto`),t===`2`&&(_=`TS.WF.SFlow.SubFlowYanXu`),t===`3`&&(_=`TS.WF.SFlow.SubFlowGuide`),h.SetPara(`EnName`,_),await h.Insert(),t===`1`){let e=m.GetParaInt(`SubFlowAutoNum`,0);m.SetPara(`SubFlowAutoNum`,e+1),await m.Update()}let v=r.UrlEn(_,h.MyPK);return new s(i.GoToUrl,v)}Docs0=`
  #### 帮助
   - 手工启动的子流程，依附于子流程组件。
   - 绑使用子流程组件，可以启用一个或者多个子流程。
  #### 效果图
  ![输入图片说明](./resource/WF/Admin/AttrNode/SubFlow/Img/SubFlowHand1.png "屏幕截图.png")
   
`;Docs1=`
  #### 帮助
   - 自动触发子流程，在指定的事件，指定的条件满足的时候，就自动启动子流。
   - 指定的事件： 发送时， 工作到达时。
   - 指定的条件：按照表单字段，按照参数（类似于配置方向条件）。
   - 其他的条件与属性概念与手工启动子流程相同。
  #### 帮助文档
   - <a  href="https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3982374&doc_id=31094"> 更多内容，详见说明 </a>
  #### 图例1
  ![输入图片说明](./resource/WF/Admin/AttrNode/SubFlow/Img/SubFlow2.png "屏幕截图.png")

  #### 图例2
  ![输入图片说明](./resource/WF/Admin/AttrNode/SubFlow/Img/SubFlow3.png "屏幕截图.png")
  
`;Docs2=`
  #### 帮助
   - 延续子流程是一个特殊的下级子流程.
   - 主流程的特定节点，只能发起一个延续子流程，启动后该节点的活动就被冻结了，需要等待延续流程运行后，根据配置主流程自动运行或者自动结束。
   - 子流程的开始节点也可以退回到父流程上去。
  #### 帮助文档
  - <a  href="https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3982375&doc_id=31094"> 更多内容，详见说明 </a>
  #### 运行图例
  ![输入图片说明](./resource/WF/Admin/AttrNode/SubFlow/Img/SubFlowYanXu1.png "屏幕截图.png")
  #### 流程图
  ![输入图片说明](./resource/WF/Admin/AttrNode/SubFlow/Img/SubFlowYanXu2.png "屏幕截图.png")


`;Docs3=`
  #### 帮助
   - 在流程属性的前置导航中，有几个选项需要在开始节点选择子流程。
   - 请参考流程属性的前置导航功能.
  #### 应用场景
   - 我们做一个费用报销单，需要选择一个或多个采购申请单.
   - 当前流程就是父流程，要选择的单笔或者多笔数据就是子流程.
   - 这个现象是先出现子流程，等其完成后出现父流程.
 
 `};export{c as GPN_NewSubFlow};