var g=Object.defineProperty;var A=(i,e,o)=>e in i?g(i,e,{enumerable:!0,configurable:!0,writable:!0,value:o}):i[e]=o;var a=(i,e,o)=>A(i,typeof e!="symbol"?e+"":e,o);var c=(i,e,o)=>new Promise((l,r)=>{var b=t=>{try{u(o.next(t))}catch(n){r(n)}},p=t=>{try{u(o.throw(t))}catch(n){r(n)}},u=t=>t.done?l(t.value):Promise.resolve(t.value).then(b,p);u((o=o.apply(i,e)).next())});import{X as I,y as N,G as S,k as m,r as y}from"./entry/index-D1KiW6Ye-1772173619516.js";import{SubFlow as P}from"./SubFlow-CnrSFXcP.js";import{Flow as _}from"./Flow-TIiSVH0F.js";import{N as f}from"./BtnLab-B_NsLuN3.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./EntityNodeID-BY6_fOZc.js";class x extends I{constructor(){super("GPN_NewSubFlow");a(this,"Docs0",`
  #### 帮助
   - 手工启动的子流程，依附于子流程组件。
   - 绑使用子流程组件，可以启用一个或者多个子流程。
  #### 效果图
  ![输入图片说明](./resource/WF/Admin/AttrNode/SubFlow/Img/SubFlowHand1.png "屏幕截图.png")
   
`);a(this,"Docs1",`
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
  
`);a(this,"Docs2",`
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


`);a(this,"Docs3",`
  #### 帮助
   - 在流程属性的前置导航中，有几个选项需要在开始节点选择子流程。
   - 请参考流程属性的前置导航功能.
  #### 应用场景
   - 我们做一个费用报销单，需要选择一个或多个采购申请单.
   - 当前流程就是父流程，要选择的单笔或者多笔数据就是子流程.
   - 这个现象是先出现子流程，等其完成后出现父流程.
 
 `);this.ForEntityClassID="TS.WF.SFlow.SubFlow",this.PageTitle="新建子流程"}Init(){this.AddGroup("A","请选择子流程模式");const o=this.RequestVal("FlowNo"),l=N.srcFlowSorts,r=N.SQLOfSubFlowSrcList(o);this.SelectItemsByGroupList("0","手工启动子流程",this.Docs0,!1,l,r),this.SelectItemsByGroupList("1","自动启动子流程",this.Docs1,!1,l,r),this.SelectItemsByGroupList("2","延续子流程",this.Docs2,!1,l,r),this.SelectItemsByGroupList("3","发起导航创建子流程(对开始节点有效)",this.Docs3,!1,l,r)}GenerSorts(){return c(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(o,l,r,b,p){return c(this,null,function*(){const u=r;if(u==="")return new S(m.Error,"请输入流程编号");const t=this.RequestVal("RefPKVal"),n=new _(u);yield n.Retrieve();const F=new f(t);yield F.Retrieve();const s=new P;if(s.MyPK=t+"_"+u+"_"+o,(yield s.IsExits())===!0)return new S(m.Message,"子流程已经存在");s.FK_Flow=F.FK_Flow,s.FK_Node=t,s.SubFlowNo=n.No,s.SubFlowName=n.Name,s.SubFlowType=o;const d=new f;d.NodeID=t,yield d.Retrieve();let w="";if(o==="0"&&(w="TS.WF.SFlow.SubFlowHand"),o==="1"&&(w="TS.WF.SFlow.SubFlowAuto"),o==="2"&&(w="TS.WF.SFlow.SubFlowYanXu"),o==="3"&&(w="TS.WF.SFlow.SubFlowGuide"),s.SetPara("EnName",w),yield s.Insert(),o==="1"){const h=F.GetParaInt("SubFlowAutoNum",0);F.SetPara("SubFlowAutoNum",h+1),yield F.Update()}const G=y.UrlEn(w,s.MyPK);return new S(m.GoToUrl,G)})}}export{x as GPN_NewSubFlow};
