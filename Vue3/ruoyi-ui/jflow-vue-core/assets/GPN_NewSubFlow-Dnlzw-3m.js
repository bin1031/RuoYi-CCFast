var b=Object.defineProperty;var d=(i,e,o)=>e in i?b(i,e,{enumerable:!0,configurable:!0,writable:!0,value:o}):i[e]=o;var n=(i,e,o)=>(d(i,typeof e!="symbol"?e+"":e,o),o);var a=(i,e,o)=>new Promise((s,w)=>{var S=r=>{try{F(o.next(r))}catch(m){w(m)}},p=r=>{try{F(o.throw(r))}catch(m){w(m)}},F=r=>r.done?s(r.value):Promise.resolve(r.value).then(S,p);F((o=o.apply(i,e)).next())});import{SubFlow as N}from"./SubFlow-l5isVPNR.js";import{PageBaseGroupNew as f}from"./PageBaseGroupNew-CKe3hy1Y.js";import{Flow as E}from"./Flow-BepmKY5u.js";import{Node as P}from"./Node-BbSvYiAh.js";import"./UAC-CJnUDkUl.js";import"./entry/index-BPOj_xeY-1710129341684.js";import"./vue-B0MSvQD-.js";import"./antd-VpienqVS.js";import"./Map-CLwG4W0y.js";import"./Attrs-dcm49MEw.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-C5GXGwio.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-8n-EjYlj.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-pupUsr-v.js";import"./RefMethod-CMdZNb9i.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-CR_tcwpR.js";import"./EnMapExt-MUEw1q_z.js";import"./EntityMyPK-BnqUziEV.js";import"./Entities-DavnJT3l.js";import"./Group-D-E0jV6Y.js";import"./Page-VNcEBa-D.js";import"./EnumLab-mdeofZu2.js";import"./EntityNoName-EBlid65I.js";import"./BSEntity-BTZV6UXd.js";import"./EntityNodeID-GiW54_hL.js";class oo extends f{constructor(){super("GPN_NewSubFlow");n(this,"Docs0",`
  #### 帮助
   - 手工启动的子流程，依附于子流程组件。
   - 绑使用子流程组件，可以启用一个或者多个子流程。
  #### 效果图
  ![输入图片说明](/resource/WF/Admin/AttrNode/SubFlow/Img/SubFlowHand1.png "屏幕截图.png")
   
`);n(this,"Docs1",`
  #### 帮助
   - 自动触发子流程，在指定的事件，指定的条件满足的时候，就自动启动子流。
   - 指定的事件： 发送时， 工作到达时。
   - 指定的条件：按照表单字段，按照参数（类似于配置方向条件）。
   - 其他的条件与属性概念与手工启动子流程相同。
  #### 帮助文档
   - <a  href="https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3982374&doc_id=31094"> 更多内容，详见说明 </a>
  #### 图例1
  ![输入图片说明](/resource/WF/Admin/AttrNode/SubFlow/Img/SubFlow2.png "屏幕截图.png")

  #### 图例2
  ![输入图片说明](/resource/WF/Admin/AttrNode/SubFlow/Img/SubFlow3.png "屏幕截图.png")
  
`);n(this,"Docs2",`
  #### 帮助
   - 延续子流程是一个特殊的下级子流程.
   - 主流程的特定节点，只能发起一个延续子流程，启动后该节点的活动就被冻结了，需要等待延续流程运行后，根据配置主流程自动运行或者自动结束。
   - 子流程的开始节点也可以退回到父流程上去。
  #### 帮助文档
  - <a  href="https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3982375&doc_id=31094"> 更多内容，详见说明 </a>
  #### 运行图例
  ![输入图片说明](/resource/WF/Admin/AttrNode/SubFlow/Img/SubFlowYanXu1.png "屏幕截图.png")
  #### 流程图
  ![输入图片说明](/resource/WF/Admin/AttrNode/SubFlow/Img/SubFlowYanXu2.png "屏幕截图.png")


`);n(this,"Docs3",`
  #### 帮助
   - 在流程属性的前置导航中，有几个选项需要在开始节点选择子流程。
   - 请参考流程属性的前置导航功能.
  #### 应用场景
   - 我们做一个费用报销单，需要选择一个或多个采购申请单.
   - 当前流程就是父流程，要选择的单笔或者多笔数据就是子流程.
   - 这个现象是先出现子流程，等其完成后出现父流程.
 
 `);this.ForEntityClassID="TS.WF.SFlow.SubFlow",this.PageTitle="新建子流程"}Init(){this.AddGroup("A","请选择子流程模式");const o="SELECT No,Name FROM WF_FlowSort ORDER BY Idx",s="SELECT No,Name,FK_FlowSort as GroupNo FROM WF_Flow ORDER BY Idx";this.SelectItemsByGroupList("0","手工启动子流程",this.Docs0,!1,o,s),this.SelectItemsByGroupList("1","自动启动子流程",this.Docs1,!1,o,s),this.SelectItemsByGroupList("2","延续子流程",this.Docs2,!1,o,s),this.SelectItemsByGroupList("3","发起导航创建子流程(对开始节点有效)",this.Docs3,!1,o,s)}GenerSorts(){return a(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(o,s,w,S,p){return a(this,null,function*(){const F=w;if(F===""){alert("请输入流程编号");return}const r=this.RequestVal("RefPKVal"),m=new E(F);yield m.Retrieve();const l=new P(r);yield l.Retrieve();const t=new N;if(t.MyPK=r+"_"+F+"_"+o,(yield t.IsExits())===!0){alert("子流程已经存在");return}if(t.FK_Flow=l.FK_Flow,t.FK_Node=r,t.SubFlowNo=m.No,t.SubFlowName=m.Name,t.SubFlowType=o,o==="0"&&t.SetPara("EnName","TS.WF.SFlow.SubFlowHand"),o==="1"&&t.SetPara("EnName","TS.WF.SFlow.SubFlowAuto"),o==="2"&&t.SetPara("EnName","TS.WF.SFlow.SubFlowYanXu"),o==="3"&&t.SetPara("EnName","TS.WF.SFlow.SubFlowGuide"),yield t.Insert(),o==="1"){const c=l.GetParaInt("SubFlowAutoNum",0);l.SetPara("SubFlowAutoNum",c+1),yield l.Update()}let u="";return o==="0"&&(u="/src/WF/Comm/En.vue?EnName=TS.WF.SFlow.SubFlowHand&PKVal="+t.MyPK),o==="1"&&(u="/src/WF/Comm/En.vue?EnName=TS.WF.SFlow.SubFlowAuto&PKVal="+t.MyPK),o==="2"&&(u="/src/WF/Comm/En.vue?EnName=TS.WF.SFlow.SubFlowYanXu&PKVal="+t.MyPK),o==="3"&&(u="/src/WF/Comm/En.vue?EnName=TS.WF.SFlow.SubFlowGuide&PKVal="+t.MyPK),"url@"+u})}}export{oo as GPN_NewSubFlow};
