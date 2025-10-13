var P=Object.defineProperty;var h=(l,s,o)=>s in l?P(l,s,{enumerable:!0,configurable:!0,writable:!0,value:o}):l[s]=o;var c=(l,s,o)=>h(l,typeof s!="symbol"?s+"":s,o);var m=(l,s,o)=>new Promise((u,i)=>{var b=e=>{try{n(o.next(e))}catch(F){i(F)}},d=e=>{try{n(o.throw(e))}catch(F){i(F)}},n=e=>e.done?u(e.value):Promise.resolve(e.value).then(b,d);n((o=o.apply(l,s)).next())});import{P as y,K as p}from"./entry/index-LSLZDryC-1760315960165.js";import{SubFlow as A}from"./SubFlow-DeEyRdPm.js";import{Flow as I}from"./Flow-BjShIOBZ.js";import{Node as f}from"./Node-LeffwKtY.js";import"./vue-DTi-L95t.js";import"./antd-Dt_EHnxm.js";import"./EntityNodeID-Cf6aytZJ.js";class L extends y{constructor(){super("GPN_NewSubFlow");c(this,"Docs0",`
  #### 帮助
   - 手工启动的子流程，依附于子流程组件。
   - 绑使用子流程组件，可以启用一个或者多个子流程。
  #### 效果图
  ![输入图片说明](./resource/WF/Admin/AttrNode/SubFlow/Img/SubFlowHand1.png "屏幕截图.png")
   
`);c(this,"Docs1",`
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
  
`);c(this,"Docs2",`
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


`);c(this,"Docs3",`
  #### 帮助
   - 在流程属性的前置导航中，有几个选项需要在开始节点选择子流程。
   - 请参考流程属性的前置导航功能.
  #### 应用场景
   - 我们做一个费用报销单，需要选择一个或多个采购申请单.
   - 当前流程就是父流程，要选择的单笔或者多笔数据就是子流程.
   - 这个现象是先出现子流程，等其完成后出现父流程.
 
 `);this.ForEntityClassID="TS.WF.SFlow.SubFlow",this.PageTitle="新建子流程"}Init(){this.AddGroup("A","请选择子流程模式");const o=this.RequestVal("FlowNo"),u=p.srcFlowSorts,i=p.SQLOfSubFlowSrcList(o);this.SelectItemsByGroupList("0","手工启动子流程",this.Docs0,!1,u,i),this.SelectItemsByGroupList("1","自动启动子流程",this.Docs1,!1,u,i),this.SelectItemsByGroupList("2","延续子流程",this.Docs2,!1,u,i),this.SelectItemsByGroupList("3","发起导航创建子流程(对开始节点有效)",this.Docs3,!1,u,i)}GenerSorts(){return m(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(o,u,i,b,d){return m(this,null,function*(){const n=i;if(n===""){alert("请输入流程编号");return}const e=this.RequestVal("RefPKVal"),F=new I(n);yield F.Retrieve();const w=new f(e);yield w.Retrieve();const t=new A;if(t.MyPK=e+"_"+n+"_"+o,(yield t.IsExits())===!0){alert("子流程已经存在");return}t.FK_Flow=w.FK_Flow,t.FK_Node=e,t.SubFlowNo=F.No,t.SubFlowName=F.Name,t.SubFlowType=o;const S=new f;S.NodeID=e,yield S.Retrieve();let r="";if(S.NodeType===3?r="TS.WF.SFlow.SubFlowNode":(o==="0"&&(r="TS.WF.SFlow.SubFlowHand"),o==="1"&&(r="TS.WF.SFlow.SubFlowAuto"),o==="2"&&(r="TS.WF.SFlow.SubFlowYanXu"),o==="3"&&(r="TS.WF.SFlow.SubFlowGuide")),t.SetPara("EnName",r),yield t.Insert(),o==="1"){const N=w.GetParaInt("SubFlowAutoNum",0);w.SetPara("SubFlowAutoNum",N+1),yield w.Update()}let a="";return o==="0"&&(a="/src/WF/Comm/En.vue?EnName="+r+"&PKVal="+t.MyPK),o==="1"&&(a="/src/WF/Comm/En.vue?EnName="+r+"&PKVal="+t.MyPK),o==="2"&&(a="/src/WF/Comm/En.vue?EnName="+r+"&PKVal="+t.MyPK),o==="3"&&(a="/src/WF/Comm/En.vue?EnName="+r+"&PKVal="+t.MyPK),"url@"+a})}}export{L as GPN_NewSubFlow};
