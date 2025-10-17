var N=Object.defineProperty;var A=(s,e,o)=>e in s?N(s,e,{enumerable:!0,configurable:!0,writable:!0,value:o}):s[e]=o;var c=(s,e,o)=>A(s,typeof e!="symbol"?e+"":e,o);var F=(s,e,o)=>new Promise((n,r)=>{var m=t=>{try{i(o.next(t))}catch(a){r(a)}},d=t=>{try{i(o.throw(t))}catch(a){r(a)}},i=t=>t.done?n(t.value):Promise.resolve(t.value).then(m,d);i((o=o.apply(s,e)).next())});import{P as g,L as h,p as G,G as I,i as P}from"./entry/index-DH2PiaXz-1760670841976.js";import{SubFlow as v}from"./SubFlow-Du6RaQIM.js";import{Flow as y}from"./Flow-vIrFISvq.js";import{Node as b}from"./Node-_PSUfwuR.js";import{d as x,a4 as D,a1 as L,a7 as S}from"./vue-BLfRiYCM.js";import"./antd-C5ejuQXR.js";import"./EntityNodeID-utt_3zyG.js";const W={xmlns:"http://www.w3.org/2000/svg","xmlns:xlink":"http://www.w3.org/1999/xlink",viewBox:"0 0 32 32"},B=S("path",{d:"M16 30A14.016 14.016 0 0 1 2 16h2a12.002 12.002 0 0 0 18.46 10.114l1.08 1.684A13.951 13.951 0 0 1 16 30z",fill:"currentColor"},null,-1),T=S("path",{d:"M26 17l-1.414 1.414L26.172 20H15.816a2.987 2.987 0 0 0-.275-.576l4.481-5.601A2.968 2.968 0 0 0 21 14a3 3 0 1 0-2.816-4h-4.368a2.982 2.982 0 0 0-5.632 0H2v2h6.184a2.982 2.982 0 0 0 5.632 0h4.368a2.987 2.987 0 0 0 .274.576l-4.48 5.601A2.968 2.968 0 0 0 13 18a3 3 0 1 0 2.816 4h10.356l-1.586 1.586L26 25l4-4zm-5-7a1 1 0 1 1-1 1a1 1 0 0 1 1-1zm-10 2a1 1 0 1 1 1-1a1 1 0 0 1-1 1zm2 10a1 1 0 1 1 1-1a1 1 0 0 1-1 1z",fill:"currentColor"},null,-1),R=S("path",{d:"M30 16h-2A12.002 12.002 0 0 0 9.54 5.886L8.46 4.202A14.002 14.002 0 0 1 30 16z",fill:"currentColor"},null,-1),E=[B,T,R],k=x({name:"Subflow",render:function(e,o){return L(),D("svg",W,E)}});class q extends g{constructor(){super("GPN_NewSubFlow");c(this,"Docs0",`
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
 
 `);this.ForEntityClassID="TS.WF.SFlow.SubFlow",this.PageTitle="新建子流程"}Init(){this.AddGroup("A","请选择子流程模式");const o=this.RequestVal("FlowNo"),n=h.srcFlowSorts,r=h.SQLOfSubFlowSrcList(o);this.SelectItemsByGroupList("0","手工启动子流程",this.Docs0,!1,n,r),this.SelectItemsByGroupList("1","自动启动子流程",this.Docs1,!1,n,r),this.SelectItemsByGroupList("2","延续子流程",this.Docs2,!1,n,r),this.SelectItemsByGroupList("3","发起导航创建子流程(对开始节点有效)",this.Docs3,!1,n,r)}GenerSorts(){return F(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(o,n,r,m,d){return F(this,null,function*(){const i=r;if(i===""){alert("请输入流程编号");return}const t=this.RequestVal("RefPKVal"),a=new y(i);yield a.Retrieve();const w=new b(t);yield w.Retrieve();const l=new v;if(l.MyPK=t+"_"+i+"_"+o,(yield l.IsExits())===!0){alert("子流程已经存在");return}l.FK_Flow=w.FK_Flow,l.FK_Node=t,l.SubFlowNo=a.No,l.SubFlowName=a.Name,l.SubFlowType=o;const p=new b;p.NodeID=t,yield p.Retrieve();let u="";if(o==="0"&&(u="TS.WF.SFlow.SubFlowHand"),o==="1"&&(u="TS.WF.SFlow.SubFlowAuto"),o==="2"&&(u="TS.WF.SFlow.SubFlowYanXu"),o==="3"&&(u="TS.WF.SFlow.SubFlowGuide"),l.SetPara("EnName",u),yield l.Insert(),o==="1"){const _=w.GetParaInt("SubFlowAutoNum",0);w.SetPara("SubFlowAutoNum",_+1),yield w.Update()}const f=G.UrlEn(u,k.MyPK);return new I(P.GoToUrl,f)})}}export{q as GPN_NewSubFlow};
