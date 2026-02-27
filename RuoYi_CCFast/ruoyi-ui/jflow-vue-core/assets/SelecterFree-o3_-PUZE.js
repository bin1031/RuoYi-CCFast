var ye=Object.defineProperty;var Be=(d,e,o)=>e in d?ye(d,e,{enumerable:!0,configurable:!0,writable:!0,value:o}):d[e]=o;var r=(d,e,o)=>Be(d,typeof e!="symbol"?e+"":e,o);var F=(d,e,o)=>new Promise((n,t)=>{var i=h=>{try{c(o.next(h))}catch(D){t(D)}},p=h=>{try{c(o.throw(h))}catch(D){t(D)}},c=h=>h.done?n(h.value):Promise.resolve(h.value).then(i,p);c((o=o.apply(d,e)).next())});import{U as y,h as B,y as N,i as W,j as O,H as j,r as w,G as A,k as f,p as Ee,cd as we,B as Ie}from"./entry/index-D1KiW6Ye-1772173619516.js";import{EntityNodeID as E,EntitiesNodeID as _e}from"./EntityNodeID-BY6_fOZc.js";import{N as _,a as s,b as ge,B as L,c as Te}from"./BtnLab-B_NsLuN3.js";import{FormSlnType as I}from"./EnumLab-CLN2gIih.js";import{FrmNode as z,FrmNodes as re,FrmNodeAttr as Y}from"./FrmNode-dlyu7g5U.js";import{MapData as J}from"./MapData-LaKCjg3t.js";import{b as T}from"./antd-CUTIsBG-.js";import{PageBaseGroupEdit as M}from"./PageBaseGroupEdit-XA5NiGIs.js";import U from"./HttpHandler-BXXYgg3R.js";import{FoolTruckFrmNode as Pe}from"./FoolTruckFrmNode-3yEC_Tnt.js";import{Flow as Re}from"./Flow-TIiSVH0F.js";import{DeliveryWay as a}from"./DeliveryWay-BzbkZky6.js";import{AccepterRoleBindStation as x}from"./AccepterRoleBindStation-DbQ11FhG.js";import{AccepterRoleBindEmp as C}from"./AccepterRoleBindEmp-Bd9Q4atj.js";import{AccepterRoleBindDeptStation as k}from"./AccepterRoleBindDeptStation-BT3b3vCX.js";import{AccepterRoleBindDept as K}from"./AccepterRoleBindDept-DnPTf4PS.js";import{NodeEmps as oe,NodeEmp as se}from"./NodeEmp-DoKXbZtp.js";import{ARBindWebApi as Me}from"./ARBindWebApi-AV23uzx1.js";import{GPE_ShenFenModel as Ke}from"./GPE_ShenFenModel-COjynCMR.js";import{A as ve,G as Le}from"./ARBindStationSpecDept-95lPhIoD.js";import{A as be,G as We}from"./GPE_ARStaModel-C2GP017u.js";import{ARStation as G}from"./ARStation-BeGR9P83.js";import{AR501 as Z}from"./AR501-hxIow5pw.js";import{AccepterRoleMLeader as Oe}from"./AccepterRoleMLeader-DwY6KIUN.js";import{RouteAttr2Emp as Ue}from"./RouteAttr2Emp-C1YdLgV3.js";import{CCRole as Ge}from"./CCRole-C1cKolZk.js";import{NodeFormType as xe}from"./EnumLab-CsLi93T0.js";import{AccepterRoleMLeader2 as Ce}from"./AccepterRoleMLeader2-cNFHbes6.js";import{GPE_TurnTo as ke}from"./GPE_TurnTo-DFxzq5z8.js";import{GPE_TodolistModel as He}from"./GPE_TodolistModel-CY4MmnmA.js";import{NodeToolbars as Qe,NodeToolbarAttr as X}from"./NodeToolbar-j8p_1pUy.js";import{SubFlows as Ve,SubFlowAttr as je}from"./SubFlow-CnrSFXcP.js";import{GPE_OvertimeRole as ze}from"./GPE_OvertimeRole-CgfkgipC.js";import{FrmNodeExts as Je}from"./FrmNodeExt-C421G_dD.js";import{FrmNodeBatchs as $e}from"./FrmNodeBatch-CMSTrJ9P.js";import{GPE_FrmTransfer as qe}from"./GPE_FrmTransfer-8tpAbOUL.js";import{PushMsgs as Ye,PushMsgAttr as ee}from"./PushMsg-Dbg-92RJ.js";import{GPE_BlockModel as Ze}from"./GPE_BlockModel-DvixhAVD.js";import{GPE_CCWriteRole as Xe}from"./GPE_CCWriteRole-D8XfL1Uk.js";import{Conds as et}from"./Cond-fzVhKTWb.js";import{SysEvents as tt,SysEvent as te}from"./SysEvent-BQ5C-aip.js";import{PageBaseGenerList as rt}from"./PageBaseGenerList-BdgZ5cNc.js";import{GenerDBSrcs as ot}from"./GenerDBSrc-BZCNG-GA.js";import{GPE_NodeCheckStandard as st}from"./GPE_NodeCheckStandard-Cd3dpTcz.js";class ne extends E{constructor(e){super("TS.AttrNode.Sln11"),e&&(this.NodeID=e)}get HisUAC(){const e=new y;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new B("WF_Node","单表单(绑定独立表单)");e.AddTBIntPK("NodeID",0,"节点ID",!0),e.AddTBString(m.Name,null,"节点名称",!0,!0,0,50,200),e.AddTBString(m.FK_Flow,null,"FK_Flow",!1,!1,0,50,200),e.AddTBString(m.NodeFrmID,null,"表单ID",!0,!1,0,50,200),e.SetPopGroupList(m.NodeFrmID,N.srcFrmTree,N.srcBindFrmList,!1),e.AddGroupMethod("绑定单表单"),e.AddRM_UrlTabOpen("节点表单属性","/#/WF/Comm/En?EnName=TS.AttrNode.FrmNodeExt&PKVal=@NodeFrmID_@FrmID_@FK_Flow","icon-drop");const n=new W;return n.Title="设置所有节点都采用此方案",n.ClassMethod="DoSetIt",n.RefMethodType=O.Func,e.AddRefMethod(n),this._enMap=e,this._enMap}beforeUpdateInsertAction(){return F(this,null,function*(){try{const e=new z;e.MyPK=this.NodeFrmID+"_"+this.NodeID+"_"+this.FK_Flow;const o=yield e.RetrieveFromDBSources();if(e.FK_Node=this.NodeID,e.FK_Frm=this.NodeFrmID,e.FK_Flow=this.FK_Flow,e.SetPara("EnName","TS.AttrNode.FrmNodeExt"),o==0){const t=new J(this.NodeFrmID);yield t.RetrieveFromDBSources(),e.FrmNameShow=t.Name,yield e.Insert()}else yield e.Update();const n=new re;yield n.Retrieve("FK_Node",this.NodeID);for(const t of n)t.FK_Frm!=this.NodeFrmID&&(yield t.Delete());return!0}catch(e){return T.error(e),!1}})}DoFrmAttr(){return this.NodeFrmID==""||this.NodeFrmID==null?"err@错误,请先设置表单ID.":"url@/src/WF/Comm/En.vue?EnName=TS.AttrNode.FrmNodeExt&PKVal="+this.NodeFrmID+"_"+this.NodeFrmID+"_"+this.FK_Flow}DoSetIt(){return F(this,null,function*(){if(this.NodeFrmID==""||this.NodeFrmID==null)return"err@错误,请先设置表单ID.";const e=new j("BP.WF.HttpHandler.WF_Admin_AttrNode_FrmSln");return e.AddPara("FK_Node",this.NodeID),yield e.DoMethodReturnString("RefOneFrmTree_SetAllNodeFrmUseThisSln")})}}const Yt=Object.freeze(Object.defineProperty({__proto__:null,Sln11:ne},Symbol.toStringTag,{value:"Module"}));class H extends E{constructor(e){super("TS.WF.SelfFormEn","BP.WF.Template.NodeExt"),e&&(this.NodeID=e)}get HisUAC(){const e=new y;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new B("WF_Node","URL参数");return e.AddTBIntPK("NodeID",0,"节点ID",!0),e.AddTBString(m.Name,null,"名称",!1,!1,0,50,200),e.AddDDLSysEnum("SelfFormEnRoot",0,"文件根路径",!0,!0,"SelfFormEnRoot","@0=内部路由(无需http前缀)@1=全路径@2=子系统设置@3=全局配置文件(.env)@4=系统参数FrmUrl@5=内部vue文件"),e.SetHelperUrl("SelfFormEnRoot",`## 特别说明 
       - 内部路由需要在低代码配置菜单，通常是 /#/Form/Test?xx=yy模式 
 
       - 内部vue文件包含vue文件路径即可, 如: /views/Form/Test.vue?xx=yy, 需要在文件中通过 defineProps({params: Object}) 获取参数, 还需要通过defineExpose()暴露一个Save方法供外部调用`),e.AddTBString(m.FormUrl,null,"URL(PC端)",!0,!1,0,200,200,!0),e.AddTBString(m.FormUrlMobile,null,"URL(移动端)",!0,!1,0,200,200,!0),e.AddDDLSysEnum("SelfFrmShowType",0,"流程组件展示方式",!0,!0,"SelfFrmShowType","@0=顺序展示@1=Tab标签页"),e.SetHelperUrl("SelfFrmShowType","https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=13246873&doc_id=31094"),e.ParaFields=",SelfFormEnRoot,SelfFrmShowType,",e.AddTBAtParas(500),this._enMap=e,this._enMap}}const Zt=Object.freeze(Object.defineProperty({__proto__:null,SelfFormEn:H},Symbol.toStringTag,{value:"Module"}));class ae extends E{constructor(e){super("TS.WF.EntityTSForm","BP.WF.Template.NodeExt"),e&&(this.NodeID=e)}get HisUAC(){const e=new y;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new B("WF_Node","EntityTS高代码");return e.AddTBIntPK("NodeID",0,"节点ID",!0),e.AddTBString(m.FK_Flow,null,"FK_Flow",!1,!1,0,50,200),e.AddTBString(m.Name,null,"名称",!0,!0,0,50,200),e.AddTBString(m.FormUrl,null,"高代码",!0,!1,0,50,200,!0),e.AddTBAtParas(500),this._enMap=e,this._enMap}beforeUpdateInsertAction(){return F(this,null,function*(){try{const e=new z;e.MyPK=this.FormUrl+"_"+this.NodeID+"_"+this.FK_Flow;const o=yield e.RetrieveFromDBSources();if(e.FK_Node=this.NodeID,e.FK_Frm=this.NodeFrmID,e.FK_Flow=this.FK_Flow,e.SetPara("EnName","TS.AttrNode.FrmNodeExt"),o==0){const n=new J(this.NodeFrmID);return yield n.RetrieveFromDBSources(),e.FrmNameShow=n.Name,yield e.Insert(),!0}return yield e.Update(),!0}catch(e){return T.error(e),!1}})}}const Xt=Object.freeze(Object.defineProperty({__proto__:null,EntityTSForm:ae},Symbol.toStringTag,{value:"Module"}));class ie extends E{constructor(e){super("TS.AttrNode.Sln12"),e&&(this.NodeID=e)}get HisUAC(){const e=new y;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new B("WF_Node","单表单(绑定独立表单)");e.AddTBIntPK("NodeID",0,"节点ID",!0),e.AddTBString(m.Name,null,"节点名称",!0,!0,0,50,200),e.AddTBString(m.FK_Flow,null,"FK_Flow",!1,!1,0,50,200),e.AddTBString(m.NodeFrmID,null,"表单ID",!0,!0,0,50,200),e.AddGroupMethod("绑定单表单"),e.AddRM_UrlTabOpen("节点表单属性","/#/WF/Comm/En?EnName=TS.AttrNode.FrmNodeExt&PKVal=@NodeFrmID_@FrmID_@FK_Flow","icon-drop");const n=new W;return n.Title="设置所有节点都采用此方案",n.ClassMethod="DoSetIt",n.RefMethodType=O.Func,e.AddRefMethod(n),this._enMap=e,this._enMap}beforeUpdateInsertAction(){return F(this,null,function*(){try{const e=new z;e.MyPK=this.NodeFrmID+"_"+this.NodeID+"_"+this.FK_Flow;const o=yield e.RetrieveFromDBSources();if(e.FK_Node=this.NodeID,e.FK_Frm=this.NodeFrmID,e.FK_Flow=this.FK_Flow,e.SetPara("EnName","TS.AttrNode.FrmNodeExt"),o==0){const t=new J(this.NodeFrmID);yield t.RetrieveFromDBSources(),e.FrmNameShow=t.Name,yield e.Insert()}else yield e.Update();const n=new re;yield n.Retrieve("FK_Node",this.NodeID);for(const t of n)t.FK_Frm!=this.NodeFrmID&&(yield t.Delete());return!0}catch(e){return T.error(e),!1}})}DoFrmAttr(){return this.NodeFrmID==""||this.NodeFrmID==null?"err@错误,请先设置表单ID.":"url@/src/WF/Comm/En.vue?EnName=TS.AttrNode.FrmNodeExt&PKVal="+this.NodeFrmID+"_"+this.NodeFrmID+"_"+this.FK_Flow}DoSetIt(){return F(this,null,function*(){if(this.NodeFrmID==""||this.NodeFrmID==null)return"err@错误,请先设置表单ID.";const e=new j("BP.WF.HttpHandler.WF_Admin_AttrNode_FrmSln");return e.AddPara("FK_Node",this.NodeID),yield e.DoMethodReturnString("RefOneFrmTree_SetAllNodeFrmUseThisSln")})}}const er=Object.freeze(Object.defineProperty({__proto__:null,Sln12:ie},Symbol.toStringTag,{value:"Module"}));class le extends M{constructor(){super("GPE_FrmSln");r(this,"FoolForm",`

  #### 帮助
   - 视频教程: https://drive.weixin.qq.com/s?k=AOsAZQczAAY9NtLjEw
   - 设计方便，界面简洁清晰。
   - 字段的顺序可以通过拖拽实现移动,通过栅栏格来布局界面元素。
   - 可以通过定义文本属性来体现不同控件的展示要求（文本，单选，多选，定位，评分，多附件，地图，身份证识别等）满足表单要求。
 
  #### 图例1
  - ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/FoolFrmD.png "屏幕截图.png")
   
  #### 图例2
  - ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/FoolFrmD2.png "屏幕截图.png")
 
  #### 表单模式
  - ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/shagua1.png "屏幕截图.png")
   
  `);r(this,"Developer",`
  #### 帮助
   - 支持编写js,Html模式，使用富文本编辑器开发.
  #### 样式
  ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/kaifaze.png "屏幕截图.png")
  `);r(this,"RefNodeFrm",`
  #### 帮助
   - 可以引用其他节点的表单.
  #### 图例1
  ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/otherNode.png "屏幕截图.png")
  #### 图例2
  ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/Node1.png "屏幕截图.png")
  #### 图例3
  ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/Node2.png "屏幕截图.png")
  #### 图例4
  ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/Node3.png "屏幕截图.png")
  `);r(this,"FoolTruck",`
  #### 帮助
   - 该表单是以经典表单展示，也叫累加表单，也叫轨迹表单。
   - 每个节点上都有自己的一个字段集合, 当前节点的表单是以前表单按照走过的顺序累加（默认字段只读）加上当前节点表单拼接而成的。
   - 该表单设计简单，思路清晰，适用于在审核组件模式下不能解决的审核节点特殊字段数据的采集。
   - 该表单是审核组件模式表单的有益补充。
  `);r(this,"SelfForm",`
  #### 定义
 - 嵌入模式的表单，就是开发者自定义个一个表单，然后把表单的地址绑定到节点属性的一种做法。
 - 该模式下，系统在运行的过程中，头部使用工具栏，尾部使用审核组件。
 - 开发者自己定义的页面有一个Save() 的 function ，当用户点击框架外面的工具栏上的【保存】按钮或者【发送】按钮，就会触发这个函数。
 - 您需要在Save()的function里完成数据完整性效验与数据保存，或者调用ccbpm的接口把参数传入到流程引擎里面去.
 - 该方法: 如果保存成功就return true, 保存失败就return false. 用于校验数据填写的完整性. 比如:当用户执行发送的时候，首先执行保存，保存成功后在执行发送，保存失败后，就阻止发送。
 - 您输入的Url可以有参数，但是系统会把所有的参数附件到该url后面。
 - 例如:/SDKFlowDemo/QingJia/SDKQianRuFangShiForm.htm(也可能是vue的路由页面/src/App/Demo/VueSelfFrm/QingJia.vue.例如： http://localhost:3000/#/QingJia)
 - 比如:您配置的url为 http://xxxx:222:/abc.htm 系统实际的Url为 http://xxxx:222:/abc.htm?FK_Flow=xxx&FK_Node=xxx&WorkID=xxx&UserNo=xxx&Token=xxx
 - 系统会把当前流程环境中的变量与参数都传递到您的自定义页面上来，您可以根据这些参数来展示，保存数据，控制数据只读，可编辑。
 #### 工作示意图
 - 头部：工具栏, 尾部:审核组件, 中间部门自定义url.
 - 图：
 ![嵌入模式表单](./resource/WF/Admin/AttrNode/FrmSln/SelfFrm/SelfFrm.png "嵌入模式表单.")
 - 该模式充分利用ccbpm提供的toolbar功能, 启用禁用流程功能按钮，在节点属性里设置. 
 - 审核组件的禁用启用，在表单属性=》表单=》设置，或者在流程属性里批量设置。

 #### Url跟目录定义
 - 本机文件: 在ccbpm前端目录里开发的表单文件.
 - 全路径: 比如：http://xxx.ccbpm.cn/xx.htm
 - 子系统设置: 在流程模板目录上设置的路径,在流程目录上点属性设置路径.
 - 图：
 ![嵌入模式表单](./resource/WF/Admin/AttrNode/FrmSln/SelfFrm/systemSetting.png "路径设置.")
 - ccbpm 会读取第一个设置作为表单的根目录.
 - 全局配置文件(.env):  配置在.env 的http路径变量.  VITE_GLOB_API_URL
 - 系统参数(PC端FrmUrl,移动端:MobileFrmUrl) 启动或者运行流程的过程中通过调用api Node_SaveParas() 方法写入的参数的Url, ccbpm就获取这个参数作为url的路径.

 ##### 1)、操作步骤:
      (1). /WF/API/Port_Login (如果已经执行登录就忽略）
      (2). /WF/API/Node_CreateBlankWorkID (创建流程运行实例)
      (3). /WF/API/Node_SaveParas (设置FrmUrl)
 ![嵌入模式表单](./resource/WF/Admin/AttrNode/FrmSln/SelfFrm/SelfFrmUrl.png "嵌入模式表单.")

 #### 如何向流程引擎写入参数?
 - 在流程运行的过程中,需要向流程引擎写入参数,用于控制:流程方向转向、以及接受人等.
 - ccbpm提供两种方法:
 1. 在保存方法里调用API接口.
 2. 在保存方法里，返回指定的格式的json: 

 #### Url全路径配置
 - **嵌入式表单Url全路径配置**：查阅[操作手册](https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=8346570&doc_id=31094)
  `);r(this,"SDKFormSmart",`
  #### 帮助
  1. 如果要在您的业务表单上跑流程，仅仅要做的是把 SmartSDKFrm.js 放入到您的页面里面。
  1. 系统就会自动生成流程引擎的控制toolbar， toolbar 的按钮权限在节点属性里直接控制。
  1. 您可以充分利用ccbpm的很多组件功能，比如：定位、地图、拍照、附件、评论、写字板、超链接组件等等。
  `);r(this,"SDKForm",`

  #### 帮助
  1. SDK表单就是ccbpm把界面的展现完全交给了开发人员处理,开发人员只要设计一个表单,增加一个发送按钮,调用ccbpm的发送API就可以完成。
  1. 如果使用绝对路径可以使用ccbpm的全局变量@SDKFromServHost ，比如: @SDKFromServHost/MyFile.htm
  1. 例如:/SDKFlowDemo/QingJia/S1_TianxieShenqingDan.jsp , /SDKFlowDemo/QingJia/S1_TianxieShenqingDan.htm
  1. ccbpm团队为您提供了一个demo流程 流程树SDK流程 该目录下有很多SDK模式的流程供您参考。
  #### 样式
  ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/SDKFrm.png "屏幕截图.png")
  `);r(this,"RefOneFrmTree",`
  #### 帮助
   - 表单库里选择一个表单绑定到当前节点上,该模式我们也称为绑定独立表单.
   - 一个表单可以被多个流程模板绑定，这个表单模板就可以重用. 
   - 比如: 集团IT部门发布一个请假表单，一个公文格式表单，各个子公司都可以使用。
   - 我们可以在每个节点上通过节点与表单的关系设置，字段的可见，可用，只读等操作，满足不同的场景使用。
   - 该表单的工作方式与内置表单工作模式一致, 上面是工具栏下面是表单.

  #### 设置所有的节点都采用此表单
   - 驰骋工作流从理论上来说，没个节点都可以绑定不同的单个表单，但是实践的场景是一个流程模板，通常绑定一个表单。
   - 系统提供这个功能，方便设计人员，一次性就可以绑定表单.
   - 我们通过节点与表单的设计实现该表单工作场景，如下说明.
  #### 节点与表单的关系
   - 

  #### 工作样式
  ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/ziyou.png)
 
  `);r(this,"SheetTree",`

  #### 帮助
   - 当一个节点需要绑定多个表单的时候，我们把这样的节点称为多表单节点，或者表单树节点。
   - 比如: 项目申报流程，提报项目的时候（开始节点）需要提交，项目基本信息、项目环评信息、项目风险评估、项目实施计划书。

   #### 功能说明
   - 如果在每个节点上，绑定不同的表单，就要在每个节点上单独绑定. 比如: 开始节点绑定3个表单，第2个节点绑定10个表单。
   #### 表单节点关系
   - 一个表单可以绑定一个流程的不同节点上，每个节点与这个表单，都有一个设置关系，我们称为表单节点关系。

   #### 表单展现方式
   - 我们把一个节点需要绑定多个表单的节点称为多表单节点，它有两种展现方式，标签页与表单树。
   - 对应的流程demo：流程树表单解决方案树形表单与多表单。
  `);r(this,"EntityTS",`
  #### 帮助
   - 在我们的写的TS的Entity中选择其中一个绑定到当前节点上，该模式我们也称为绑定高表单。
   - 一个实体Entity可以被多个流程模板绑定。
  `);this.PageTitle="表单方案",this.Btns=[{pageNo:"2",list:["设置所有节点都采用此方案"]},{pageNo:"5",list:["设置多表单"]},{pageNo:"11",list:["表单权限","设置所有节点都采用此方案"]},{pageNo:"10",list:["表单权限","设置所有节点都采用此方案"]}]}Init(){return F(this,null,function*(){this.entity=new _,this.KeyOfEn=s.FormType;const o=this.GetRequestVal("FlowNo");if(o){const n=new Re;if(n.No=o,yield n.Retrieve(),n.FlowDevModel==1){this.AddGroup("C","绑定表单库里的表单"),this.AddEntity(I.RefOneFrmTree,"单表单(绑定独立表单)",new ie,this.RefOneFrmTree);return}}this.AddGroup("A","内置表单"),this.Blank(I.FoolForm,"节点表单(默认)",this.FoolForm),this.SelectItemsByList(I.RefNodeFrm,"引用其它节点表单",this.RefNodeFrm,!1,N.sqlNodeFrmList,s.NodeFrmID),this.Blank(I.FoolTruck,"累加表单",this.FoolForm),this.AddGroup("B","自定义表单"),this.AddEntity(I.SelfForm,"嵌入式表单",new H,this.SelfForm),this.AddEntity(I.SDKForm,"SDK表单",new H,this.SDKForm),this.AddGroup("C","绑定表单库里的表单"),this.AddEntity(I.RefOneFrmTree,"单表单(绑定独立表单)",new ne,this.RefOneFrmTree),this.Blank(I.SheetTree,"多表单",this.SheetTree),this.AddEntity(I.EntityTS,"绑定高代码TS",new ae,this.EntityTS)})}AfterSave(o,n){return F(this,null,function*(){if(o==I.FoolForm.toString()||n==I.Developer.toString()){const t=new _(this.RefPKVal);yield t.Retrieve(),t.NodeFrmID="",yield t.Update()}if(o==I.FoolTruck.toString()){const t=new _(this.RefPKVal);yield t.Retrieve(),t.NodeFrmID="ND"+this.RefPKVal,yield t.Update();const i=new ge;yield i.Retrieve("FK_Flow",t.FK_Flow,"Step");for(const p of i){if(p.NodeID===parseInt(this.RefPKVal)||p.NodeType!=0)continue;const c=new Pe;c.MyPK="ND"+p.NodeID+"_"+t.NodeID+"_"+t.FK_Flow,(yield c.RetrieveFromDBSources())==0&&(c.FK_Frm="ND"+p.NodeID,c.FK_Node=t.NodeID,c.FK_Flow=t.FK_Flow,c.FrmSln=1,yield c.Insert())}}})}BtnClick(o,n,t){return F(this,null,function*(){var i,p,c,h,D,P;if(o=="2"){if(window.confirm("您确定要执行吗？请仔细阅读执行说明。")==!1)return"";const u=new U("BP.WF.HttpHandler.WF_Admin_AttrNode_FrmSln");return u.AddPara("FK_Node",(i=this.entity)==null?void 0:i.NodeID),yield u.DoMethodReturnJson("SelfForm_SetAllNodeFrmUseThisSln")}if(o=="5"){const u=w.UrlEn("TS.AttrNode.Sln5",(p=this.entity)==null?void 0:p.PKVal);return new A(f.OpenUrlByDrawer75,u,"设置")}if(o=="11"&&t=="设置所有节点都采用此方案"){if(window.confirm("您确定要执行吗？请仔细阅读执行说明。")==!1)return"";const u=new U("BP.WF.HttpHandler.WF_Admin_AttrNode_FrmSln");return u.AddPara("FK_Node",(c=this.entity)==null?void 0:c.NodeID),yield u.DoMethodReturnJson("RefOneFrmTree_SetAllNodeFrmUseThisSln")}if(o=="11"&&t=="表单权限"){const u=new _((h=this.entity)==null?void 0:h.NodeID);yield u.Retrieve();const R=u.NodeFrmID+"_"+u.NodeID+"_"+u.FK_Flow,q=w.UrlEn("TS.AttrNode.FrmNode11",R);return new A(f.OpenUrlByDrawer75,q,"设置")}if(o=="10"){if(t=="设置所有节点都采用此方案"){if(window.confirm("您确定要执行吗？请仔细阅读执行说明。")==!1)return"";const u=new U("BP.WF.HttpHandler.WF_Admin_AttrNode_FrmSln");return u.AddPara("FK_Node",(D=this.entity)==null?void 0:D.NodeID),yield u.DoMethodReturnJson("FoolTruck_SetAllNodeFrmUseThisSln")}if(t=="表单权限"){const u=w.UrlEn("TS.AttrNode.Sln10",(P=this.entity)==null?void 0:P.PKVal);return new A(f.OpenUrlByDrawer75,u,"表单权限")}}return new A(f.Message,"方法暂未实现")})}}const tr=Object.freeze(Object.defineProperty({__proto__:null,GPE_FrmSln:le},Symbol.toStringTag,{value:"Module"}));class S{}r(S,"Station",0),r(S,"Dept",1),r(S,"Emp",2),r(S,"SQL",3),r(S,"SQLTemplate",4),r(S,"GenerUserSelecter",5),r(S,"DeptAndStation",6),r(S,"Url",7),r(S,"AccepterOfDeptStationEmp",8),r(S,"AccepterOfDeptStationOfCurrentOper",9),r(S,"TeamOrgOnly",10),r(S,"TeamOnly",11),r(S,"TeamDeptOnly",12),r(S,"ByStationAI",13),r(S,"ByWebAPI",14),r(S,"ByMyDeptEmps",15);class $ extends M{constructor(){super("GPE_SelectorModel");r(this,"SQLTemplate",`
  #### 帮助
  - 选择已经预制好的SQL语句,查询出来可以选择的人员范围.
  - 这些模板文件都存储在 WF_SQLTemplate ,您可以使用 SELECT No,Name FROM WF_SQLTemplate WHERE SQLType=5 查询出来这些模板.
  - 维护这些模板在表单设计器中维护，也可以手工维护.
  `);r(this,"DeptAndStation",`
  #### 帮助
   - 按选择的部门与角色的交集，显示人员集合。
   - 角色集合下有一些人员，部门下有一些人员，他们的交集，就是要选择的范围.
 
   `);r(this,"Emp",`
  #### 帮助
   -  绑定多少人，就显示多少人。
    `);r(this,"ByMyDeptEmps",`
  #### 帮助
   - 弹出的人员选择器中，仅仅列出来本部门的人员，包括兼职部门。
   - 关于组织结构表，请参考doc.ccbpm.cn手册.
    `);r(this,"ByStation",`
  #### 帮助
   - 根据选择的角色集合，求出来该集合下的人员集合。
   - 把人员集合列出来，让用户选择。
  `);r(this,"ByStationAI",`
  #### 帮助

   - 根据当前人员所在部门的集合（一人可能所在多个部门）得到的人员集合,与选择的角色下的人员集合的交集,就是可选择的人员集合.

   `);r(this,"ByBindEmp",`
  #### 帮助
   - 按绑定的人员集合，作为选择的对象。     
`);r(this,"ByAPIUrl",`
#### 帮助
 - 接口返回值类型为String类型, 多个人员用逗号分开.
 - 格式: zhangsan,lisi,wangwu
`);r(this,"BySQL",`
 
  #### 帮助
   -  SQL分为两部分，部门分组，人员列表SQL
   -  部门S分组SQL 需要返回 No,Name连个列,分别是部门编号,部门名称.
   -  部门SQL语句支持ccbpm表达式, 比如：SELECT No,Name FROM Port_Dept.
   -  该人员SQL是需要返回No,Name,FK_Dept 三个列，分别是人员编号,人员名称，部门编码 返回的数据必须按照顺序来。
   -  人员SQL语句支持ccbpm表达式, 比如：SELECT No,Name,FK_Dept FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   -  比如：SELECT No,Name,FK_Dept FROM Port_Emp WHERE FK_Dept='@MyFieldName' MyFieldName 可以是节点表单字段.
   -  如果通过api接口发起流程，可以传入系统参数 SELECT No,Name,FK_Dept FROM Port_Emp WHERE FK_Dept='@MySysPara' .
   -  如何传入系统参数：请参考流程属性，流程二开，调用： Flow_SaveParas(workid, paras) 的方法.
   #### 总结表达式分为三类.
   - 登录信息:  @WebUser.No, @WebUser.DeptNo ，@WebUser.OrgNo
   - 节点表单字段: @MyFieldName.
   - 系统传来的参数:  通过调用API. 调用： Flow_SaveParas(workid, paras) 的方法.
  #### 其他.
   -  什么是ccbpm表达式，请百度：ccbpm 表达式。
   -  注意：1. 区分大小写。2. 顺序不能变化, No,Name 
`);this.PageTitle="可选人员范围"}Init(){this.entity=new b,this.KeyOfEn=l.SelectorModel,this.AddGroup("B","按组织结构限定范围"),this.AddEntity(S.Station,"按照角色",new x,this.ByStation),this.AddEntity(S.ByStationAI,"按角色智能计算",new x,this.ByStationAI),this.AddEntity(S.DeptAndStation,"按部门与角色的交集",new k,this.DeptAndStation),this.AddEntity(S.Dept,"按绑定的部门计算",new K,this.ByBindEmp),this.Blank(S.ByMyDeptEmps,"只能选择本部门人员",this.ByMyDeptEmps),this.AddEntity(S.Emp,"只能选择指定的人员",new C,this.Emp),this.AddGroup("C","按自定义SQL限定范围"),this.TextBox2(S.SQL,"按SQL计算",l.SelectorP1,"输入部门分组SQL",l.SelectorP2,"输入人员SQL",this.BySQL),this.SingleDDLSQL(S.SQLTemplate,"按SQL模板计算",s.DeliveryParas,this.SQLTemplate,N.SQLOfSQLTemplate,!1)}AfterSave(o,n){}BtnClick(o,n,t){}}const rr=Object.freeze(Object.defineProperty({__proto__:null,GPE_SelectorModel:$,SelectorModelEnum:S},Symbol.toStringTag,{value:"Module"}));class b extends E{constructor(e){super("TS.WF.SelecterFix"),e&&(this.NodeID=e)}get HisUAC(){const e=new y;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new B("WF_Node","人员选择器");return e.AddTBIntPK(m.NodeID,0,"节点ID",!0),e.AddTBInt(l.SelectorModel,0,"显示方式",!1,!1),e.AddBoolean(l.IsAutoLoadEmps,!0,"是否自动加载上一次选择的人员？",!0,!0,!0),e.AddBoolean(l.IsSimpleSelector,!1,"是否单项选择(只能选择一个人)？",!0,!0,!0),e.AddTBString(l.DeliveryParas,null,"参数",!1,!1,0,100,100,!1,null),e.AddTBString(l.SelectorP1,null,"选择人分组",!1,!1,0,100,100,!1,null),e.AddTBString(l.SelectorP2,null,"选择人员",!1,!1,0,100,100,!1,null),e.AddRM_GPE(new $,"icon-drop"),this._enMap=e,this._enMap}}const or=Object.freeze(Object.defineProperty({__proto__:null,SelecterFix:b},Symbol.toStringTag,{value:"Module"}));class de extends E{constructor(e){super("TS.WF.AccepterRoleByEmpsFrmDtl"),e&&(this.NodeID=e)}get HisUAC(){const e=new y;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new B("WF_Node","从表里的人员编号字段");return e.AddTBIntPK("NodeID",0,"节点ID",!0),e.AddTBString(m.NodeFrmID,null,"表单ID",!1,!0,100),this.NodeFrmID,e.AddDDLSQL("DeliveryParas",null,"从表",N.SQLOfFrmMapDtl(),!0),e.AddTBString("DtlField",null,"从表列",!0,!1,0,50,200,!0),e.SetPopList("DtlField",N.SQLOfFrmMapDtlColumn(),!1,"800px","300px","选择字段"),e.AddTBAtParas(4e3),e.ParaFields=",DtlField,",this._enMap=e,this._enMap}}const sr=Object.freeze(Object.defineProperty({__proto__:null,AccepterRoleByEmpsFrmDtl:de},Symbol.toStringTag,{value:"Module"}));class ce extends E{constructor(e){super("TS.WF.SelecterTeam"),e&&(this.NodeID=e)}get HisUAC(){const e=new y;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new B("WF_Node","固定范围+指定组的选择");return e.AddTBIntPK(m.NodeID,0,"节点ID",!1),e.AddDDLSQL(s.DeliveryParas,null,"选择指定的组","Ens://TS.Port.Team/No,Name/OrgNo=@WebUser.OrgNo",!0,null,!0,100),e.AddBoolean(l.IsAutoLoadEmps,!0,"是否自动加载上一次选择的人员？",!0,!0,!0),e.AddBoolean(l.IsSimpleSelector,!1,"是否单项选择(只能选择一个人)？",!0,!0,!0),e.AddBoolean(l.IsEnableDeptRange,!1,"是否启用部门搜索范围限定(对使用通用人员选择器有效)？",!0,!0,!0),e.AddBoolean(l.IsEnableStaRange,!1,"是否启用角色搜索范围限定(对使用通用人员选择器有效)？",!0,!0,!0),e.AddBoolean(l.IsEnableLoadDefaulEmps,!1,"是否加载节点默认接收人(对使用通用人员选择器有效)？",!0,!0,!0,"",l.NodeEmps),e.AddTBString(l.NodeEmps,null,"人员",!1,!1,0,1e3,100,!0),e.SetPopTreeEns(l.NodeEmps,N.srcDeptLazily,"@WebUser.DeptNo",N.srcEmpLazily,"",!0,"800px","400px","选择接收人","icon-people","0",!0,!0),this._enMap=e,this._enMap}beforeUpdateInsertAction(){return F(this,null,function*(){return this.IsEnableLoadDefaulEmps&&(this.NodeEmps==null||this.NodeEmps==="")?(T.config({top:"100px"}),T.error("请选择接受人"),Promise.resolve(!1)):Promise.resolve(!0)})}afterUpdate(){return F(this,null,function*(){yield new oe().Delete("FK_Node",this.NodeID);const o=this.NodeEmps;if(typeof o=="string"&&o.includes(","))for(const n of o.split(",").filter(t=>!!t)){const t=new se;t.FK_Node=this.NodeID,t.FK_Emp=n,t.MyPK=this.NodeID+"_"+n,yield t.Insert()}return Promise.resolve(!0)})}}const nr=Object.freeze(Object.defineProperty({__proto__:null,SelecterTeam:ce},Symbol.toStringTag,{value:"Module"}));class Q extends E{constructor(e){super("TS.WF.AccepterRoleByGenerDBSrc"),e&&(this.NodeID=e)}get HisUAC(){const e=new y;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new B("WF_Node","人员选择器");e.AddTBIntPK(m.NodeID,0,"节点ID",!0);const o=w.UrlGPEExt("GPE_GenerDBSrcSearch","@NodeID","&MarkID=ByGenerDBSrc&DBModel=SFTable");return e.AddLink(s.DeliveryParas,"设置-数据源接收人",o,!0,f.OpenUrlByDrawer50,"","icon-settings"),this._enMap=e,this._enMap}}const ar=Object.freeze(Object.defineProperty({__proto__:null,AccepterRoleByGenerDBSrc:Q},Symbol.toStringTag,{value:"Module"}));class pe extends M{constructor(){super("GPE_AccepterRole");r(this,"Starter_Station",`
  #### 帮助
  - **定义**：发起人规则按照绑定的角色来计算，只有指定角色的人员才能发起该流程。
  - **配置方法**：请在此页面中点击「角色」后面的小齿轮选择角色。
  - **组织维护**：请在组织结构中维护角色数据，管理员可在组织页面创建角色，并在人员详情中为人员绑定角色。
  - **适用场景**：适用于仅允许特定岗位或角色人员发起流程的业务需求。
  - **注意事项**：如需调整可发起人员，请及时维护角色与人员的绑定关系。
  #### 维护角色（添加、删除）
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/EditStation.png "屏幕截图.png")
  #### 为人员添加角色
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/AddStation.png "屏幕截图.png")
  `);r(this,"Starter_Dept",`
  #### 帮助
  - **定义**：发起人规则按照绑定的部门来计算，只有指定部门的人员才能发起该流程。
  - **配置方法**：请在此页面中点击「部门」后面的小齿轮选择部门。
  - **组织维护**：请在组织结构中维护部门数据，管理员可在组织页面创建部门，并在人员详情中为人员绑定部门。
  - **适用场景**：适用于仅允许特定部门人员发起流程的业务需求。
  - **注意事项**：如需调整可发起人员，请及时维护部门与人员的绑定关系。
  #### 维护部门（添加、删除）
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/EditDept.png "屏幕截图.png")
  #### 为人员添加部门
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/AddDept.png "屏幕截图.png").
  `);r(this,"Starter_DeptAndStation",`
  #### 帮助
  - 角色下的人员集合与部门下的人员集合的交集可以发起.
  `);r(this,"Starter_Orgs",`
  #### 帮助
  - 对于集团版一个组织设计一个流程如果要共享给其他组织使用，就可以启用该功能.
  - 这就叫流程模板共享, 共享的流程都必须是任何人都可以发起的流程.
  ##### 其他
  - 关于ccbpm的工作模式，请参考doc.ccbpm.cn 手册. 
  `);r(this,"Starter_Guests",`
  #### 帮助
  - 我们把用户分为外部用户与内部用户.
  - 内部用户就是组织内的用户，存储在Port_Emp表里, 就是组织内的工作人员.
  - 外部用户有多种, 比如:供应商、销售商、合作伙伴这些人员可以存储自己指定的表里.
  - 更多信息请参考操作手册 doc.ccbpm.cn
  #### 学生请假系统
  - 流程图: 
  - 教职工就是内部用户，家长为孩子请假，家长登录就是外部用户.
  - ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/StartGuest.png "屏幕截图")
  - 外部用户也有待办、在途、发起、流程操作，接口与内部用户不同.
  #### 外部用户发起流程的API接口.
  - BP.WF.Dev2InterfaceGuest.*.* 
  - ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/StarterDev2.png "屏幕截图.png")

  `);r(this,"Starter_AnyOne",`
  #### 流程发起人（流程启动权限）
  - **默认设置**：所有用户均可发起流程，无限制。
  - **定义**：流程发起人即具有启动特定流程权限的人员。
  #### 其他说明
  - 某些流程不应出现在「发起流程」的列表中（例如子流程）。
  \`\`\`tex
  示例：子流程不能被单独调用，应在其主流程中触发。
  \`\`\`
  - 在流程属性中，提供「是否可独立启动」的开关选项:
  \`\`\`tex 
  开启：正常显示在发起流程列表中。
  关闭：即使用户拥有发起权限，也不会显示在列表中。
  \`\`\`
  #### 发起流程列表接口
  - 系统可通过调用接口获取当前用户可以发起的流程列表。
  - 接口逻辑会自动过滤掉不可见或不可独立启动的流程。
  #### 效果图
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/StarterAnyOne.png "屏幕截图.png")
  #### 独立启动
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/FlowStartRule.png "屏幕截图.png")
  `);r(this,"Starter_Emps",`
  #### 帮助
  - 按绑定的人员计算, 绑定的人才能发起流程.
  `);r(this,"ByStation",`
  #### 帮助
  - 定义: 接受人规则,就是A节点发到B节点, B节点上那些人可以处理B节点上的工作,根据不同的情况下，我们做不同的处理，这就叫接受人规则.
  - 接收人规则,分为两大类:主观选择与自动计算.
  - 功能拓扑图

  #### 找人算法
  
   -  第0步：首先从本级部门内的人员寻找，该节点绑定的角色，如果找不到人就进入下一步寻找。
   -  第1步：直线上级寻找，一直查询到根节点，如果找不到人就进入下一步寻找。
   -  第2步：直线上级的平级部门寻找，一直查询到根节点，如果找不到人就进入下一步寻找。
   -  第3步：当前部门的下一级所有的部门寻找。
   -  第4步：查找全局角色人员。
   
  #### 什么是人员身份? 
   -  就是按照那个人员来计算当前节点的接受人规则，默认是谁操作的按照谁的身份计算。
   -  比如：我要请假，找部门负责人，就按照当前操作员的身份计算。
   -  有的环境下并不是按照当前人员计算。 
   -  比如：我要为别人请假，找部门负责人，要按照指定的字段（该字段就是被请假人员的账号）作为人员身份。
   -  详见Entity内说明。
   #### 其他说明
   - 该选项与仅按照角色计算有区别.
   - 仅按照角色计算，就是发送给选择的角色下的所有的人。
  `);r(this,"ByStationSpecDepts",`
  #### 帮助
   - 当前节点设置角色集合，设置部门集合规则.
   - 系统在计算的时候，就可以根据部门规则求出部门集合，加上角色集合求出他们的交集。
  #### 其他
  - 为天宇集团开发,
  - 开发日期: 2023.07.18
  #### 累加场景
  - 一个单子，需要子公司的主管审批,也需要总公司的主管审批,根据指定的部门一步步的寻找,然后按照主线直线寻找.
  - 在每个部门寻找出来的人员就累加起来.
    `);r(this,"ByStationSpecStas",`
  #### 按指定的角色集合规则与绑定的部门交集计算
  - **定义**：当前节点设置角色集合规则，设置部门集合，系统在计算时会根据角色规则求出角色集合，加上部门集合求出他们的交集
  - **配置方式**：
    - 需要配置角色集合规则（点击"角色范围规则"按钮）
    - 需要配置部门集合（在节点属性中配置）
    - 系统会计算角色集合与部门集合的交集作为接收人
  - **适用场景**：
    - 需要同时满足角色和部门条件的场景
    - 例如：财务部门的主管、人力资源部门的经理等
  - **注意事项**：
    - 需要同时配置角色集合规则和部门集合
    - 如果交集为空，系统会报错
  `);r(this,"ByMLeader0",`
  #### 帮助
   - 连续多级主管-指定角色模式
   - 使用此功能前请先维护好组织结构与角色.在组织页面为每个人员配置直接主管，或者在部门里配置部门领导.
   - 该功能会首先去找上一节点发送人的直接主管，如果找不到就去找发送人所在部门的部门领导，如果还找不到就去找上一级部门的领导。
  #### 配置项说明
  - 角色：表示找出来的主管还必须具备指定的角色才行，如果没有指定角色，就不做角色的限制。 
  - 级别：表示找几级主管，1表示直接主管，2表示上2级主管，依次类推。 
   
   - 如果没有找到人，就会报错，提示没有找到符合要求的人员。
  #### 其他
   - 该功能与指定通讯录模式有区别.
   - 指定角色模式是按照角色与级别去寻找人员.
   - 指定通讯录模式是按照人员编号去寻找人员.
    `);r(this,"ByMLeader1",`
  #### 帮助
   - 连续多级主管,指定通讯录模式.
   - 该功能是为天宇集团开发的,2023.07.18
   - 该功能是为了解决一个单子需要多个部门的主管审批.
   - 比如:一个单子需要财务部主管,人力资源部主管,总经理,总经理助理,法务部主管等多个部门的主管审批.
   - 这种情况就可以使用该功能.
   - 该功能可以指定多个级别.
   - 系统就会按照指定的级别去寻找人员.
   - 如果没有找到就会报错.
  #### 其他
   - 该功能与指定角色模式有区别.
   - 指定角色模式是按照角色与级别去寻找人员.
   - 指定通讯录模式是按照人员编号去寻找人员.
    `);r(this,"ByMLeader2",`
#### 帮助
- **连续多级主管（按顶级部门计算）**：系统会从当前部门开始，逐级向上查找部门领导，直到找到指定的顶级部门为止。
- 若某级部门未设置领导，则继续向上级部门查找，直至找到为止。

#### 应用场景
1. 集团公司：单据需经过各子公司主管审批，最终由总公司主管审批。
2. 普通公司：单据需经过各部门主管审批，最终由总经理审批。

#### 配置说明
- **选择部门**：设置后，查找部门领导时遇到该部门即停止向上查找。
- 请确保组织结构和部门领导信息已维护完整，否则可能导致审批链中断。

`);r(this,"ByStationOnly",`
  #### 帮助

   - 当前节点绑定角色的集合下面的人员集合作为接受人。
   - 比如：一个省级的公安系统应用里，当前节点绑定派出所所长角色, 如果仅按照角色计算，就会投递到全省的所有派出所所长。
   - 如果按照角色智能计算，就会投递到该警察所在部门的派出所所长。
   #### 其他
   - 全局的按照角色寻找接收人，不考虑部门的维度。

    `);r(this,"ByTeamStationOnly",`
  #### 帮助

   - 当前节点绑定的组中角色集合下的所有人员。
   #### 其他

    `);r(this,"ByBindEmp",`
  #### 帮助
   - 绑定的所有的人员，都可以处理该节点的工作。
   - 绑定多少个人，当前节点就有多少个人处理，这一种是最简洁最直接的方式。
   - 适用于当前节点人员比较稳定，一般不会变化的情况。
   - 如果人员变化比较频繁，就需要设置角色，让角色设置人员。     
`);r(this,"ByDeptAndStation",`
  #### 帮助
   - 取既具备此角色集合的又具备此部门集合的人员，做为本节点的接受人员。
   - 部门人员是一个集合，角色人员是一个集合，两个集合相交的人员集合就是当前节点要投递的对象。
`);r(this,"ByStationAndEmpDept",`

  #### 帮助

   - 该操作需要设置部门与设置角色，两个设置。
   - 当前节点的处理人员需要求两个集合的交集。
   - 比如:在角色里设置部门经理角色，在部门里设置财务与人力资源两个部门。
   - 系统就会得到两个人员集合，第一个集合是所有具有部门经理角色的人员，第2个集合就是财务部，人力资源部所有的人员。
   - 两个的交集就是一个财务部经理于一个人力资源部经理。

`);r(this,"BySpecNodeEmpStation",`
  #### 帮助
   - 指定节点处理人员的身份的角色做为计算规则。
   - 与当前操作员角色身份不同的是，以以前的节点处理人的身份信息，部门信息，角色信息来计算。
`);r(this,"BySetDeptAsSubthread",`

  #### 帮助

  - 仅适用于子线程节点，按照部门分组子线程上的处理人员。
  - 每个部门一个任务，如果该部门的其中有一个人处理了，就标识该部门的工作完成，可以流转到下一步。
`);r(this,"FindSpecDeptEmps",`
  #### 帮助
  - 绑定的所有的人员，都可以处理该节点的工作。
  - 绑定多少个人，当前节点就有多少个人处理，这一种是最简洁最直接的方式。
  - 适用于当前节点人员比较稳定，一般不会变化的情况。
  - 如果人员变化比较频繁，就需要设置角色，让角色设置人员。
`);r(this,"ByDeptLeader",`
        
  #### 帮助
          
   - 就是按照那个人员来计算当前节点的接受人规则，默认是谁操作的按照谁的身份计算。 
   - 比如：我要请假，找部门负责人，就按照当前操作员的身份计算。 
   - 有的环境下并不是按照当前人员计算。 
   - 比如：我要为别人请假，找部门负责人，要按照指定的字段（该字段就是被请假人员的账号）作为人员身份。 

        
  #### 说明
  
   - 上一个节点发送人的直属领导，处理该工作。 
   - 部门负责人信息，存储到表 Port_Dept 字段：Leader 中.  
   - 注意:Leader 字段是登录人员的帐号，不是人员名称，如果没有此列系统就报错。   
   - 说明：如果当前部门没有负责人，就向上一级部门去找负责人，如果在没有，就提示错误。  
        
    `);r(this,"ByDeptSpecer",`
        
    #### 帮助
            
     - 就是按照那个人员来计算当前节点的接受人规则，默认是谁操作的按照谁的身份计算。 
     - 比如：我要请假，找部门部门分管领导，就按照当前操作员的身份计算。 
     - 有的环境下并不是按照当前人员计算。 
     - 比如：我要为别人请假，找部门分管领导，要按照指定的字段（该字段就是被请假人员的账号）作为人员身份。 
          
    #### 说明
    
     - 上一个节点发送人的分管领导，处理该工作。 
     - 部门负责人信息，存储到表 Port_Dept 字段：Specer 中.  
     - 注意:Leader 字段是登录人员的帐号，不是人员名称，如果没有此列系统就报错。   
     - 说明：如果当前部门没有分管领导，就向上一级部门去找负责人，如果在没有，就提示错误。  
          
      `);r(this,"ByDept",`
  #### 说明  
   - 节点绑定部门就是该节点下绑定部门里面的所有人员都可以接受该工作.
          
  `);r(this,"ByEmpLeader",`
 
  #### 说明
   - 指定节点发送人的直属领导，处理该工作。 
   - 信息，存储到表 Port_Emp 字段：Leader 中.  
   - 说明：使用本规则前，请配置相应人员的直属部门的Leader！ 
   #### 技术说明
  - Port_Emp 是人员表, Leader 字段就是本部门的负责人.
  - Port_Emp.Leader 是存储的部门领导登录账号.
  - 如果找不到(没有设置)，部门的领导，系统默认会向部门领导去找.
  `);r(this,"BySenderParentDeptLeader",`
  #### 什么是人员身份
   - 就是按照那个人员来计算当前节点的接受人规则，默认是谁操作的按照谁的身份计算。
   - 比如：我要请假，找部门负责人，就按照当前操作员的身份计算。
   - 有的环境下并不是按照当前人员计算。
   - 比如：我要为别人请假，找部门负责人，要按照指定的字段（该字段就是被请假人员的账号）作为人员身份。 
  #### 说明
   - 上一个节点发送人的直属领导，处理该工作。
   - 部门负责人信息，存储到表 Port_Dept 字段：Leader 中.
   - 注意:Leader 字段是登录人员的帐号，不是人员名称，如果没有此列系统就报错。
   - 如果当前部门没有负责人，就向上一级部门去找负责人，如果还没有，就提示错误。 
`);r(this,"BySenderParentDeptStations",`
  #### 帮助   
   - 指定节点发送人的上级部门所在角色下的所有人员。 
   - 注意：上级部门必须绑定角色 
`);r(this,"ByStarter",`
  #### 帮助       
   - 当前节点的处理人与开始节点一致，发起人是 zhangsan,现在节点的处理人也是zhangsan。   
   - 多用于反馈给申请人节点，通知申请人审批审核结果，此工作已经审核审批完毕。
   #### 图例
   
   - ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingFlow3.png "屏幕截图")

`);r(this,"ByPreviousNodeEmp",`
  #### 帮助      
   - 节点A是zhangsan处理，发送到节点B,也是需要zhangsan处理。 
   - 就是自己发送给自己的模式。 
`);r(this,"BySpecNodeEmp",`
  #### 帮助  
   - 当前节点的处理人与指定的节点处理人相同。
   - 所指定的节点一般都是当前节点以前的节点，由于分支原因会导致历史的节点有多个。
   - 如果出现多个，系统就会按照节点的发生时间排序的第一个节点计算。  
      
`);r(this,"BySFTable",`
#### 帮助
 -  绑定的字典计算.
 - 请参考字典的概念，并定义字典表.
 -  字典维护: 系统设置=>字典维护.
`);r(this,"BySQL",`
  #### 帮助
   -  该SQL是需要返回No,Name两个列，分别是人员编号,人员名称，返回的数据必须按照顺序来。
   -  SQL语句支持ccbpm表达式, 比如：SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   -  比如：SELECT No,Name FROM Port_Emp WHERE FK_Dept='@MyFieldName' MyFieldName 必须是节点表单字段.
   -  什么是ccbpm表达式，请百度：ccbpm 表达式。
   -  注意：1. 区分大小写。2. 顺序不能变化, No,Name 
   #### 其他1
   - 复杂的，常用的sql,可以使用 '按设置的SQLTempate获取接受人计算' .
   #### 其他2
   - 如果是队列模式SQL语句的写法: SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo' ORDER BY Idx  
   - Idx 是顺序号.
      
`);r(this,"BySQLTemplate",`
  #### 帮助
   - 对于经常使用的、复杂的用sql表达的接收人场景，保存起来，在其他节点上可以调用.
   - SQL模板变化后，其他节点跟着变化. 是引用关系，而不是复制关系.
   - 场景: 开发人员把规则配置好，业务人员可以调用.
   #### 技术信息
   - 数据存储在 wf_sqltemplate 里面. 
   - 可以手工的维护上.
`);r(this,"BySQLAsSubThreadEmpsAndData",`
 
  #### 帮助
   - 此方法与分合流相关，只有当前节点是子线程才有意义。
              
`);r(this,"BySelected",`
#### 接收人规则 - 自由选择

- 这一模式依赖于上一个节点的发送人的主观选择，而非自动计算。
- 在“海选”模式下，您可以自由选择任何人作为接收者。就像在下图中看到的那样，您可以在\`通用的人员选择器\`中进行搜索。
- 例如，当A节点发送到B节点时，如果B节点的接收人规则由A来选择，这种操作方式类似于发送邮件——即您选择谁，审批信息就发送给谁。
- **加载节点默认接收人**：启用此选项后，当前节点的接收人将默认采用下方选定的人员，但在发送时仍可进行调整或增加其他接收人。此功能需结合下方的人员选择功能使用。
  - 启用“加载节点默认接收人”后，请在人员选择框中指定要默认加载的接收人。

#### 通用人员选择器示意图

- ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/BySelected.png "屏幕截图.png")
      
`);r(this,"BySelectedFix",`
  #### 帮助
   - A节点发送到B节点，如果B节点的接受人规则是由A来选择的,这样的行为类似于发送邮件模式，就是我选择谁就发送给谁.
   - 这种模式是有上一个节点的发送人主观判断的，而非自动计算。
   - 固定范围的选择:就是需要设置选择人的范围，比如：按照SQL,部门，人员设定仅仅选择副局长，副部长.
  #### 固定范围人员选择器效果图
  - ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/BySelectedFix.png "屏幕截图.png")
      
`);r(this,"BySelectedFix3",`
 #### 帮助
  - 选择其他组织的联系人，就是用户选择谁就发送给谁.
  - 这种模式是有上一个节点的发送人主观判断的，而非自动计算。
 #### 固定范围人员选择器效果图
 - ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/BySelectedFix.png "屏幕截图.png")
     
`);r(this,"ByRouteAttr2Emp",`
  #### 帮助
   - 是由填写表单里的枚举字段值控制的，根据对应枚举字段值不同，所处理人不一样这样的行为使用这个字段路由.
   - 字段名称的配置：字段ID(示例：请假类型枚举字段，对应的字段ID是QJLX)
   - 配置格式是：@ + 枚举key + , + 人员账号No（示例：@0,admin）
      
`);r(this,"BySelfUrl",`

  #### 帮助
   -  该URL是点击发送直接弹出自定义的人员选择的页面，需要开发人员将接收人的信息保存到 WF_SelectAccepter表里.
   -  系统将会把当前节点的信息传入到您的url里面去，比如：FK_Node,WorkID,FK_Flow
   -  在选择完毕后,您需要将选择的用户ID,存储到到接口里面去。

  #### DEMO 
   - /DataUser/PopSelf.htm
      
`);r(this,"ByAPIUrl",`
 
  #### 帮助
   - 请设置webpai， 点击webApi设置按钮.
   - 返回的数据格式为: zhangsan,lisi,wangwu
   - 多个人员用逗号分开.
      
`);r(this,"ByFieldAsDeptNo",`
  #### 帮助
   - 表单里采集的是部门编号，按照部门编号寻找部门负责人。
   - 部门表:Port_Dept  负责人字段 Leader
`);r(this,"ByFieldAsStationNo",`
#### 帮助
 - 表单里采集的是岗位编号，按照岗位编号该岗位下的人员。
 - 岗位表:Port_Station  岗位人员部门对应关系表: Port_DeptEmpStation 
 - 在ccbpm中岗位与角色是同一个概念.
#### 仅按角色计算.
- 该角色下所有的人员，作为接受人的对象。

#### 按角色智能计算
- 首先从登录人员的部门里寻找具有该角色的人员集合，如果没有找到，就到当前部门的上一级部门寻找。
- 任何一级寻找到，就把这些人员作为投递对象。
- 如果寻找到根目录仍然没有找到，系统就会抛出异常.
- 更多详细的算法说明，参考按照岗位智能计算说明。
`);r(this,"ByPreviousNodeFormEmpsField",`
  #### 帮助
   - 在设计节点表单时，请添加一个用于保存人员信息的字段（如“部门负责人”），该字段将作为本节点的指定接收人。
  #### 运行图
  -  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/EmpsField.png "屏幕截图.png")
      
`);r(this,"ByDtlAsSubThreadEmps",`
 
  #### 帮助
   - 适用于分合流场景，当前节点的上一个节点是分流节点, 当前节点是子线程有效.
   - 上一个节点在从表里采集到接收人信息，做为当前节点的接收人.
   - 此方法与分合流相关，只有当前节点是子线程才有意义。
   - 当前参数为明细表的字段列，如果不填写，就默认为 UserNo 。
      
`);r(this,"ByFEE",`
 
  #### 帮助

  - 用流程事件,通过调用设置接受的接口,来设置当前节点的接收人,实现的把接受人信息写入接收人列表里。
  - 这里需要启动流程事件,在事件里动态的,用程序来计算接受人.
`);r(this,"ByFromEmpToEmp",`
 
  #### 帮助
  - 定义: 按照格式配置人员到人员的接收人的路径,每个人员的下一个节点的处理人是固定的.
  - 格式为 @zhangsan,lisi@wangwu,zhaoliu 说明：如果是张三发送的就发送到李四身上. 多个人员对用@分开。
  - 默认接受人列表，就按照默认值寻找: @Defualt,zhangsan 着一样配置表示，没有找到人就按照默认值投递。
  - 应用场景: 1. 人员规则比较固定. 2.数据量较小.  3. 临时性的项目组工作.
  #### 配置效果图
  -  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/ByFromEmpToEmp.png "屏幕截图.png")

      
`);this.PageTitle="接收人规则"}Init(){return F(this,null,function*(){this.entity=new _,this.KeyOfEn=s.DeliveryWay,this.Icon="icon-user-following",this.entity.setPKVal(this.PKVal),yield this.entity.Retrieve();const o=this.PKVal?this.PKVal.toString():"";if(!o||typeof o!="string")throw new Error("初始化失败，未获取到主键");if(o.endsWith("01")){this.PageTitle="发起人规则",this.AddGroup("A","流程发起人设置"),this.Blank(a.BySelected,"所有人都可以发起(默认)",this.Starter_AnyOne),this.AddEntity(a.ByStation,"绑定角色计算",new G,this.Starter_Station),this.AddEntity(a.ByBindEmp,"按绑定人员计算",new C,this.Starter_Emps),this.AddEntity(a.ByDept,"按绑定部门计算",new K,this.Starter_Dept),this.AddEntity(a.ByDeptAndStation,"按绑定的角色与部门交集计算",new k,this.Starter_DeptAndStation);return}this.Btns=[{pageNo:a.ByStation.toString(),list:["身份规则"]},{pageNo:a.ByMLeader0.toString(),list:["身份规则"]},{pageNo:a.ByStationSpecDepts.toString(),list:["部门范围规则"]},{pageNo:a.ByFromDeptToEmp.toString(),list:["部门范围规则"]},{pageNo:a.ByStationSpecDepts.toString(),list:["部门范围规则"]},{pageNo:a.ByDeptLeader.toString(),list:["部门范围规则"]},{pageNo:a.ByDeptSpecer.toString(),list:["部门范围规则"]},{pageNo:a.BySelected_2.toString(),list:["设置范围"]},{pageNo:a.PreplaceWokerFix.toString(),list:["设置范围"]}],this.AddGroup("A","按组织结构绑定"),this.AddEntity(a.ByStation,"按角色智能计算",new x,this.ByStation),this.AddEntity(a.ByStationOnly,"仅按绑定的角色计算",new G,this.ByStationOnly),this.AddEntity(a.ByBindEmp,"按绑定的人员计算",new C,this.ByBindEmp),this.AddEntity(a.ByDeptAndStation,"按绑定的角色与部门交集计算",new k,this.ByDeptAndStation),this.SingleTB(a.BySpecNodeEmpStation,"按指定节点的人员角色计算",s.DeliveryParas,this.BySpecNodeEmp,"请输入节点ID"),this.AddEntity(a.BySetDeptAsSubthread,"按绑定部门计算，该部门一人处理标识该工作结束(子线程)",new K,this.BySetDeptAsSubthread),this.AddEntity(a.FindSpecDeptEmps,"找本部门范围内的角色集合里面的人员",new K,this.FindSpecDeptEmps),this.Blank(a.ByDeptLeader,"找部门的领导(主管,负责人,Port_Dept.Leader)",this.ByDeptLeader),this.Blank(a.ByDeptSpecer,"找部门的分管领导(Port_Dept.Specer)",this.ByDeptSpecer),this.SingleDDLSQL(a.ByEmpLeader,"找指定节点的人员直属领导(主管,负责人,Port_Emp.Leader)","DeliveryParas",this.ByEmpLeader,N.SQLOfNodesOfFlowNoPara,!0),this.AddEntity(a.ByDept,"按绑定的部门计算",new K,this.ByDept),this.AddEntity(a.ByStationSpecDepts,"按指定的部门集合规则与绑定的角色交集计算",new ve,this.ByStationSpecDepts),this.AddEntity(a.ByStationSpecStas,"按指定的角色集合规则与绑定的部门交集计算",new be,this.ByStationSpecStas),this.AddGroup("Y","连续多级主管"),this.AddEntity(a.ByMLeader0,"指定角色模式",new Oe,this.ByMLeader0),this.SingleTB(a.ByMLeader1,"指定通讯录模式","DeliveryParas",this.ByMLeader1,"请输入级别",Ee.AppInt),this.AddEntity(a.ByMLeader2,"按顶级部门计算",new Ce,this.ByMLeader2),we.CustomNo=="CCFlow"&&(this.AddEntity(a.ZhieJieShangJi601,"直接上级",new Z,this.ByStationOnly),this.AddEntity(a.ZhieJieShangJi602,"直接上2级",new Z,this.ByStationOnly)),this.AddGroup("B","按上一个节点的处理人身份"),this.Blank(a.BySenderParentDeptLeader,"发送人上级部门的负责人",this.ByDeptLeader),this.Blank(a.BySenderParentDeptStations,"发送人上级部门角色下的人员(需绑定角色)",this.ByDeptLeader),this.AddGroup("C","按指定节点处理人"),this.Blank(a.ByStarter,"与开始节点处理人相同",this.ByStarter),this.Blank(a.ByPreviousNodeEmp,"与上一节点处理人相同",this.ByPreviousNodeEmp),this.SingleDDLSQL(a.BySpecNodeEmp,"与指定节点处理人相同","DeliveryParas",this.BySpecNodeEmp,N.SQLOfNodesOfFlowNoPara,!0),this.AddGroup("D","技术实现"),this.AddEntity(a.ByGenerDBSrc,"按照数据源获取接受人计算",new Q,this.BySelectedFix),this.AddEntity(a.SubThreadByGenerDBSrc,"按照数据源确定子线程接受人计算",new Q,this.BySQLAsSubThreadEmpsAndData),this.AddGroup("X","按照组结构绑定"),this.AddEntity(a.ByTeamStationOnly,"仅按绑定的角色计算",new G,this.ByTeamStationOnly),this.AddEntity(a.BySelected_3,"固定范围选择-指能选择组中的人员",new ce,this.BySelected),this.AddGroup("E","使用人员选择器-主观选择"),this.AddEntity(a.BySelected,"自由选择(海选)",new V,this.BySelected),this.AddEntity(a.BySelected_2,"固定范围选择",new b,this.BySelectedFix),this.SingleTB(a.BySelfUrl,"自定义人员选择器",s.DeliveryParas,this.BySelfUrl,"请输入自定义的url"),this.AddGroup("F","使用人员选择器-预先选择"),this.AddEntity(a.PreplaceWokerFree,"自由选择(预置海选)",new V,this.BySelected),this.AddEntity(a.PreplaceWokerFix,"(预置)固定范围选择",new b,this.BySelectedFix),this.AddGroup("G","节点表单字段");const n=this.GetRequestVal("FlowNo")||this.entity.FK_Flow||this.GetRequestVal("PKVal");let t="ND"+Number.parseInt(n)+"Rpt";this.entity.FormType===xe.RefOneFrmTree&&(t=this.entity.NodeFrmID);const i=N.SQLOfArrtOfNode(t);this.SelectItemsByList(a.ByPreviousNodeFormEmpsField,"主表字段是人员编号",this.ByPreviousNodeFormEmpsField,!1,i,"DeliveryParas"),this.AddEntity(a.ByPreviousNodeFormEmpsFrmDtl,"从表里字段是人员编号",new de,this.ByPreviousNodeFormEmpsField),this.SingleDDLSQL(a.ByPreviousNodeFormDepts,"字段是部门编号(按部门的领导计算)","DeliveryParas",this.ByFieldAsDeptNo,i,!0),this.SingleDDLSQL(a.ByPreviousNodeFormStationsAI,"字段是角色编号(按角色智能计算)","DeliveryParas",this.ByFieldAsStationNo,i,!0),this.SingleDDLSQL(a.ByPreviousNodeFormStationsOnly,"字段是角色编号(仅按角色计算)","DeliveryParas",this.ByFieldAsStationNo,i,!0),this.SingleDDLSQL(a.ByPreviousNodeFormEmpsTeam,"字段是权限组","DeliveryParas",this.ByPreviousNodeFormEmpsField,i,!0),this.SingleTB(a.ByDtlAsSubThreadEmps,"由上一节点的明细表来决定子线程的接受人","DeliveryParas",this.ByDtlAsSubThreadEmps,"输入从表人员字段"),this.AddGroup("W","路由配置"),this.SingleTextArea(a.ByFromEmpToEmp,"人员路由列表",s.DeliveryParas,"请阅读帮助规则输入参数",this.ByFromEmpToEmp),this.SingleTextArea(a.ByFromDeptToEmp,"部门路由列表",s.DeliveryParas,"请阅读帮助规则输入参数",this.ByFromEmpToEmp),this.AddEntity(a.ByFromAttrToEmp,"字段路由列表",new Ue,this.ByRouteAttr2Emp),this.AddGroup("Z","其它方式"),this.Blank(a.ByFEE,"由FEE来决定",this.ByFEE)})}AfterSave(o,n){return F(this,null,function*(){if(this.PKVal.toString().endsWith("01")){const c=new v;c.NodeID=this.PKVal,yield c.RetrieveFromDBSources();const h=new Ie("BP.WF.Flow",c.FK_Flow);h.No=c.FK_Flow,yield h.RetrieveFromDBSources(),yield h.DoMethodReturnString("ClearStartFlows"),T.info("保存成功，缓存清除了。")}const i=new Ge;if(i.setPKVal(this.PKVal),(yield i.RetrieveFromDBSources())==1&&(i.EnIDs=o,i.EnIDsT=n,yield i.Update()),o==n)throw new Error("Method not implemented.")})}BtnClick(o,n,t){return F(this,null,function*(){if(t==="身份规则"){const i=w.UrlGPE(new Ke,this.PKVal);return new A(f.OpenUrlByModal,i)}if(t==="部门范围规则"){const i=w.UrlGPE(new Le,this.PKVal);return new A(f.OpenUrlByModal,i)}if(t==="角色范围规则"){const i=w.UrlGPE(new We,this.PKVal);return new A(f.OpenUrlByModal,i)}if(t==="设置范围"){const i=w.UrlGPE(new $,this.PKVal);return new A(f.OpenUrlByModal,i)}if(o==a.ByAPIUrl.toString()&&t=="设置WebApi"){const i=this.PKVal,p="AR"+i,c=new Me;if(yield c.Init(),c.setPKVal(p),c.MyPK=p,(yield c.RetrieveFromDBSources())==0){const P=new _;P.NodeID=i,yield P.RetrieveFromDBSources(),c.NodeID=i,c.FlowNo=P.FK_Flow,c.MyPK=p,yield c.Insert()}const D=w.UrlEn(c.classID,p);return new A(f.OpenUrlByModal,D)}if(o==n||o===t)throw new Error("Method not implemented.")})}}const ir=Object.freeze(Object.defineProperty({__proto__:null,GPE_AccepterRole:pe},Symbol.toStringTag,{value:"Module"}));class g{}r(g,"BatchCheckNoteModel","BatchCheckNoteModel"),r(g,"BatchCheckListCount","BatchCheckListCount"),r(g,"BatchFields","BatchFields"),r(g,"EditFields","EditFields");class me extends E{constructor(o){super("TS.WF.GPENodeBatchRole1");r(this,"ShowRows",`
  #### 帮助
   - 显示的行数,就是每页显示多少条记录.
   - 设置太多批量审核就会导致系统太慢.
   `);r(this,"Note1",`
  #### 帮助
   - 设置显示的列表字段，多个字段用逗号分开.
   - 比如： Tel,Addr,Email
   - 这里的字段是可以编辑的字段.
   `);r(this,"Note2",`
   #### 帮助
    - 设置显示的列表字段，多个字段用逗号分开.
    - 比如： Tel,Addr,Email
    `);o&&(this.NodeID=o)}get HisUAC(){const o=new y;return o.IsDelete=!1,o.IsUpdate=!0,o.IsInsert=!1,o}get EnMap(){const o=new B("WF_Node","审核组件模式");return o.AddTBIntPK(m.NodeID,0,"节点ID",!0),o.AddTBString(m.Name,null,"名称",!0,!1,0,100,10),o.AddTBString(m.FK_Flow,null,"FK_Flow",!1,!1,0,100,10),o.AddDDLSysEnum(g.BatchCheckNoteModel,0,"填写意见格式",!0,!0,"BatchCheckNoteModel","@0=选择的多条记录一个意见框@1=每个记录后面都有一个意见框@2=无意见",null,!0),o.AddTBInt(g.BatchCheckListCount,12,"显示行数",!0,!1,!1,this.ShowRows),o.AddTBString(g.BatchFields,null,"显示的字段",!0,!1,0,300,10,!0,this.Note1),o.AddTBString(g.EditFields,null,"可编辑的字段",!0,!1,0,300,10,!0,this.Note2),o.AddTBAtParas(),o.ParaFields=",BatchCheckNoteModel,BatchCheckListCount,BatchFields,EditFields,",this._enMap=o,this._enMap}}const lr=Object.freeze(Object.defineProperty({__proto__:null,GPENodeBatchRole1:me,GPENodeBatchRoleAttr:g},Symbol.toStringTag,{value:"Module"}));class ue extends E{constructor(e){super("TS.WF.GPENodeBatchRole2"),e&&(this.NodeID=e)}get HisUAC(){const e=new y;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new B("WF_Node","审核字段分组模式");return e.AddTBIntPK("NodeID",0,"节点ID",!0),e.AddTBString(m.Name,null,"节点名",!0,!0,0,300,10,!0),e.AddDDLSysEnum("BatchCheckNoteModel",0,"填写意见格式",!0,!0,"BatchCheckNoteModel","@0=选择的多条记录一个意见框@1=每个记录后面都有一个意见框@2=无意见"),e.AddTBInt("BatchCheckListCount",0,"显示行数",!0,!1),e.AddTBString("BatchCheckNoteField",null,"设置分组字段",!0,!1,0,300,10,!0),e.AddTBString("BatchFields",null,"显示的字段",!0,!1,0,300,10,!0),e.AddTBString("EditFields",null,"可编辑的字段",!0,!1,0,300,10,!0),e.AddTBAtParas(),e.ParaFields=",BatchCheckNoteModel,BatchCheckListCount,BatchFields,EditFields,BatchCheckNoteField,",this._enMap=e,this._enMap}}const dr=Object.freeze(Object.defineProperty({__proto__:null,GPENodeBatchRole2:ue},Symbol.toStringTag,{value:"Module"}));class Se extends M{constructor(){super("GPE_BatchRole");r(this,"Desc0",`
  #### 帮助
  
   - 默认为不处理。
   - 批处理有两种模式：1 审核组件的批处理，2.审核分组的批处理。
   - 审核组件的批处理：是当前节点启用了审核组件，审核意见的时候。
   - 审核分组的批处理：是采用经典表单设计模式，设计的审核分组，用户填写意见是填写的审核分组。

 `);r(this,"Desc1",`

  #### 说明

   - 仅仅对当前节点启用了审批组件(或者签批组件)有效.
   - 审核组件的信息会记录到审核信息表里面.
   - 通过设置批量审批属性可以灵活的满足不同的客户需求.
   
  #### 运行效果图
  
  ![输入图片说明](./resource/WF/Admin/AttrNode/BatchRole/Img/NodeBatchRole.png "屏幕截图.png")

  #### 流程案例图
  - 减刑假释流程
  ![输入图片说明](./resource/WF/Admin/AttrNode/BatchRole/Img/NodeBatchRoleFlow.png "屏幕截图.png")
  - 批次减刑流程
  ![输入图片说明](./resource/WF/Admin/AttrNode/BatchRole/Img/NodeBatchRoleFlow1.png "屏幕截图.png")

  
  #### 配置说明

  ![输入图片说明](./resource/WF/Admin/AttrNode/BatchRole/Img/NodeBatchRoleFlow2.png "屏幕截图.png")

 `);r(this,"Desc2",`
  #### 帮助
  - 对于节点表单有效.
  - 建议使用审核组件.
  #### 其它 
  - 该功能在2022.10以后的版本取消了.
  `);this.PageTitle="批量审核"}Init(){this.entity=new _,this.KeyOfEn=s.BatchRole,this.AddGroup("A","节点表单批处理"),this.Blank("0","不使用批处理",this.Desc0),this.AddEntity("1","审核组件模式批处理",new me,this.Desc1),this.AddEntity("2","字段分组模式批处理",new ue,this.Desc2)}AfterSave(o,n){}BtnClick(o,n,t){}}const cr=Object.freeze(Object.defineProperty({__proto__:null,GPE_BatchRole:Se},Symbol.toStringTag,{value:"Module"}));class Fe extends E{get NodeFrmID(){return this.GetValStringByKey("NodeFrmID")}constructor(e){super("TS.WF.EvaluationRole1"),e&&(this.NodeID=e)}get HisUAC(){const e=new y;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new B("WF_Node","固定时效考核");return e.GroupBarShowModel=1,e.AddGroupAttr("基本设置"),e.AddTBIntPK("NodeID",0,"节点ID",!0),e.AddTBString(m.Name,null,"名称",!0,!1,0,50,200),e.AddDDLSysEnum("CHWayOfTimeRole",0,"时间计算方式",!0,!1,"CHWayOfTimeRole","@0=按设置计算@1=按表单的字段计算"),e.AddGroupAttr("按设置计算"),e.AddTBInt("TimeLimit",1,"天数",!0,!1),e.AddTBInt("TimeLimitHH",0,"小时",!0,!1),e.AddTBInt("TimeLimitMM",0,"分钟",!0,!1),e.AddTBAtParas(),e.ParaFields=",CHWayOfTimeRole,TimeLimit,TimeLimitHH,TimeLimitMM,",this._enMap=e,this._enMap}beforeUpdateInsertAction(){return F(this,null,function*(){return this.CHWayOfTimeRole=0,!0})}}const pr=Object.freeze(Object.defineProperty({__proto__:null,EvaluationRole1:Fe},Symbol.toStringTag,{value:"Module"}));class he extends E{constructor(e){super("TS.WF.EvaluationRole4"),e&&(this.NodeID=e)}get HisUAC(){const e=new y;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new B("WF_Node","指定字段的时间考核");return e.AddGroupAttr("基本设置"),e.AddTBIntPK("NodeID",0,"节点ID",!0),e.AddTBString(m.Name,null,"名称",!0,!1,0,50,200),e.AddDDLSysEnum("CHWayOfTimeRole",1,"时间计算方式",!0,!1,"CHWayOfTimeRole","@0=按设置计算@1=按表单的字段计算"),e.AddGroupAttr("按表单的字段计算"),e.AddDDLSQL("CHWayOfTimeRoleField",null,"选字段(对表单字段有效)",N.SQLOfRoleField,!0),e.AddTBAtParas(),e.ParaFields=",CHWayOfTimeRole,CHWayOfTimeRoleField,",e.AddRM_UrlRightFrameOpen("设置工作日","/src/","高级设置"),this._enMap=e,this._enMap}beforeUpdateInsertAction(){return F(this,null,function*(){return this.CHWayOfTimeRole=1,!0})}}const mr=Object.freeze(Object.defineProperty({__proto__:null,EvaluationRole4:he},Symbol.toStringTag,{value:"Module"}));class De extends M{constructor(){super("GPE_EvaluationRole");r(this,"Desc0",`
    
  #### 帮助
   - 默认为不考核，当前节点不设置任何形式的考核。
   #### 其它
   - ccbpm把考核分为:时效考核、工作量考核、质量考核三种类型.
   - 时效考核,就是按照指定时间范围内考核,比如:一件工作需要3天完成.
   - 工作量考核:就类似于计件工资.
   - 质量考核:就是工作处理的内容完成的结果由下一步的工作人员(领导)进行打分考核.
   ##### 质量考核存储表
   - 质量考核的数据存储在 WF_CHEval 表里.  
   ![输入图片说明](./resource/WF/Admin/AttrNode/EvaluationRole/Img/WF_CH.png "屏幕截图")
   #### 时效考核存储表.
   ![输入图片说明](./resource/WF/Admin/AttrNode/EvaluationRole/Img/WF_CH.png "屏幕截图")

    `);r(this,"Desc1",`
  #### 帮助
   - 按时间点计算，或者说按照设置的时间区间计算。
   - 这个方式有：
   - 1. 设置天数，比如设置应该在几天几小时完成。
   - 2. 按表单的表单字段，选择时间字段，按其设置的时间计算。
   - 3. 流转自定义。 
  
 
      `);r(this,"Desc2",`
  #### 帮助
   - 按照处理工作的多少进行考核。 
   - 这样的节点，一般都是多人处理的节点。
   `);r(this,"Desc3",`
  #### 帮助
   - 质量考核，是当前节点对上一步的工作进行一个工作好坏的一个考核。
   - 考核的方式是对上一个节点进行打分，该分值记录到WF_CHEval的表里，开发人员对WF_CHEval的数据根据用户的需求进行二次处理。
   `);this.PageTitle="考核规则"}Init(){this.entity=new _,this.KeyOfEn="CHWay",this.AddGroup("A","考核规则"),this.Blank("0","不考核",this.Desc0),this.AddEntity("1","按照固定时效考核",new Fe,this.Desc1),this.AddEntity("4","按照指定字段的时效考核",new he,this.Desc1),this.Blank("2","按工作量考核",this.Desc2),this.Blank("3","按工作质量考核",this.Desc3)}AfterSave(o,n){}BtnClick(o,n,t){}}const ur=Object.freeze(Object.defineProperty({__proto__:null,GPE_EvaluationRole:De},Symbol.toStringTag,{value:"Module"}));class Ne extends E{constructor(e){super("TS.AttrNode.Sln5"),e&&(this.NodeID=e)}get HisUAC(){const e=new y;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new B("WF_Node","多表单");e.AddTBIntPK("NodeID",0,"节点ID",!0),e.AddTBString(m.Name,null,"名称",!0,!0,0,50,200),e.AddTBInt("FrmSummaryFieldRole",0,"摘要字段规则",!1,!1),e.AddTBString("FrmSummaryFields",null,"摘要字段s",!1,!1,0,50,200),e.AddTBString("FrmSummaryNames",null,"字段名称",!1,!1,0,50,200),e.AddDDLSysEnum("SheetTreeModel",0,"展示方式设置",!0,!0,"SheetTreeModel","@0=表单树@1=为1个表单的时候,按绑定表单库的表单计算@2=Tab标签页","工作处理器的展现方式.",!1),e.ParaFields=",FrmSummaryFieldRole,FrmSummaryFields,SheetTreeModel,",e.AddTBAtParas(),e.AddGroupMethod("绑定多表单"),e.AddRM_DtlSearch("绑定表单",new Je,Y.FK_Node,"","","FK_Frm,FrmSln,WhoIsPK,FrmNameShow,FrmEnableRole,IsEnableFWC","icon-drop",!0,""),e.AddRM_DtlBatch("批量修改",new $e,Y.FK_Node,"","","icon-drop","");const t=new W;return t.Title="设置所有节点都采用此方案",t.Warning="您确定要执行,设置该流程所有节点都采用此方案吗?",t.ClassMethod="DoSetIt",t.RefMethodType=O.FuncToolbar,e.AddRefMethod(t),this._enMap=e,this._enMap}DoFrmAttr(){return this.NodeFrmID==""||this.NodeFrmID==null?"err@错误,请先设置表单ID.":new A(f.GoToUrl,w.UrlEn("TS.AttrNode.FrmNodeExt",this.NodeID+"_"+this.NodeFrmID))}DoSetIt(){return F(this,null,function*(){const e=new j("BP.WF.HttpHandler.WF_Admin_AttrNode_FrmSln");return e.AddPara("FK_Node",this.NodeID),yield e.DoMethodReturnString("SheetTree_SetAllNodeFrmUseThisSln")})}}const Sr=Object.freeze(Object.defineProperty({__proto__:null,Sln5:Ne},Symbol.toStringTag,{value:"Module"}));class fe extends M{constructor(){super("GPE_FrmSummaryField");r(this,"Desc0",`
  #### 帮助
   - 摘要字段定义：把挑选的字段存储到流程引擎注册表的AtPara里.
   - 说明：在流程功能页面(待办、在途、草稿)中可以查看的都是流程字段，业务表单信息无法看到，该功能解决了此问题.
  #### 应用场景
   -  在审批请假信息中，没有打开之前，就想看到请假天数、请假原因.
   -  审批合同的时候，在待办里可以看到，合同金额。
 `);r(this,"Desc1",`
 #### 帮助
  - 请选择摘要字段，显示顺序是按照表单的字段顺序进行排序的.
  #### 设置效果图
  - 暂无
  #### 展示效果图
  - 暂无
`);this.PageTitle="摘要字段"}Init(){return F(this,null,function*(){this.entity=new Ne,this.KeyOfEn="FrmSummaryFieldRole",this.AddGroup("A","+摘要字段"),this.Blank("0","不启用",this.Desc0);const o=this.GetRequestVal("PKVal"),n=new _;n.NodeID=o,yield n.RetrieveFromDBSources();const t=n.NodeFrmID?n.NodeFrmID:"ND"+parseInt(n.FK_Flow)+o;this.SelectItemsByGroupList("1","选择摘要字段",this.Desc1,!0,N.sqlGroupField(t),N.SQLOfFrmSummaryFields(t),"FrmSummaryFields","FrmSummaryNames")})}AfterSave(o,n){}BtnClick(o,n,t){}}const Fr=Object.freeze(Object.defineProperty({__proto__:null,GPE_FrmSummaryField:fe},Symbol.toStringTag,{value:"Module"}));class Ae extends rt{OnTextBlur(e){}constructor(){super("GL_Event"),this.PageTitle="事件"}Init(){return F(this,null,function*(){this.DTFieldOfSearch="",this.DTFieldOfLabel="",this.LinkField="",this.GroupFields="",this.GroupFieldDefault="",this.Icon="",this.PageSize=0,this.ShowIdx=!0,this.BtnOfToolbar="前后端外挂";const e=this.RefMainEnName||this.params.RefMainEnName;e=="TS.WF.Template.NodeExt"&&(this.BtnOfToolbar+=",流程事件"),this.Columns=[{Key:"No",Name:"ID",IsShow:!0,DataType:1,width:80},{Key:"Name",Name:"事件名称",IsShow:!0,DataType:1,width:150},{Key:"Desc",Name:"说明",IsShow:!0,DataType:1,width:300},{Key:"GenerDBSrcMyPK",Name:"GenerDBSrcMyPK",IsShow:!1,DataType:1,width:100},{Key:"FrmEventMyPK",Name:"FrmEventMyPK",IsShow:!1,DataType:1,width:100},{Key:"Btns",Name:"操作",IsShow:!1,DataType:1,width:100}];const o=yield this.MyGenerSorts(),n=new ot,t=new tt;e=="TS.WF.Template.NodeExt"?(yield n.Retrieve("NodeID",this.PKVal),yield t.Retrieve("NodeID",this.PKVal)):e=="TS.WF.Template.FlowExt"?(yield n.Retrieve("FlowNo",this.PKVal),yield t.Retrieve("FlowNo",this.PKVal)):(yield n.Retrieve("FrmID",this.PKVal),yield t.Retrieve("FrmID",this.PKVal)),console.log("evs",o),console.log("dbs",n),console.log("frmEvents",t),o.forEach(i=>{const p={};p.No=i.No,p.Name=i.Name,p.Desc=i.Desc,p.GenerDBSrcMyPK="",p.FrmEventMyPK="",p.Btns="新建事件";const c=t.filter(D=>D.EventID===i.No);c.length>0&&(p.FrmEventMyPK=c[0].MyPK,p.Btns="修改事件,删除");const h=n.filter(D=>D.MarkID===i.No);h.length>0&&(p.GenerDBSrcMyPK=h[0].MyPK),this.Data.push(p)})})}BtnClick(e,o,n){return F(this,null,function*(){if(e=="删除")return yield new te(o.FrmEventMyPK).Delete(),new A(f.Reload);if(e=="修改事件"){const t=w.UrlGPEExt("GPE_GenerDBSrcSearch",this.PKVal,"&DBModel=SFProc&MarkID="+o.No);return new A(f.OpenUrlByDrawer,t)}if(e=="前后端外挂"||e=="帮助"){const t="https://docs.qq.com/doc/DRFBXYWlQZHV5Ymtl";return new A(f.OpenUrlByNewWindow,t)}if(e=="流程事件"){const t=new v;t.NodeID=this.PKVal,yield t.Retrieve();const i=w.UrlGenerList("GL_Event","&RefMainEnName=TS.WF.Template.FlowExt&PKVal="+t.FK_Flow);return new A(f.OpenUrlByDrawer75,i)}if(e=="新建事件"){const t=new te;t.FK_DBSrc="无",t.EventSource=1,t.RefPKVal=this.PKVal,t.EventID=o.No,t.EventName=o.Name;const i=this.RefMainEnName||this.params.RefMainEnName;if(i.includes("TS.Frm.MapFrmFool")&&(t.EventSource=0),i.includes("TS.WF.Template.Frm")&&(t.EventSource=0),i.includes("TS.CCBill.FrmDict")&&(t.EventSource=0),i.includes("TS.CCBill.FrmEntityNoName")&&(t.EventSource=0),i.includes("TS.CCBill.FrmBill")&&(t.EventSource=0),i==="TS.WF.Template.NodeExt"&&(t.EventSource=1),i==="TS.WF.Template.FlowExt"&&(t.EventSource=2),i==="TS.Frm.MapDtlExt"&&(t.EventSource=0),t.DoDoc=i,t.EventSource==0&&(t.FrmID=this.PKVal),t.EventSource==1){const D=new v(this.PKVal);yield D.Retrieve(),t.NodeID=D.NodeID,t.FlowNo=D.FK_Flow,t.RefFlowNo=D.FK_Flow}t.EventSource==2&&(t.FrmID="ND"+parseInt(this.PKVal)+"Rpt",t.FK_Flow=this.PKVal,t.RefFlowNo=this.PKVal,t.FlowNo=this.PKVal);let p="";t.EventSource==0&&(p=t.FrmID+"_"+o.No),t.EventSource==1&&(p=t.NodeID+"_"+o.No),t.EventSource==2&&(p=t.FlowNo+"_"+o.No),t.MyPK=p,(yield t.RetrieveFromDBSources())==0&&(yield t.Insert());const h=w.UrlGPEExt("GPE_GenerDBSrcSearch",this.PKVal,"&DBModel=SFProc&MarkID="+o.No);return new A(f.OpenUrlByDrawer,h)}return new A(f.DoNothing)})}LinkFieldClick(e){return F(this,null,function*(){})}MyGenerSorts(){return F(this,null,function*(){const e=this.RefMainEnName||this.params.RefMainEnName;return e==="TS.WF.Template.FlowExt"?Promise.resolve([{No:"FlowOnCreateWorkID",Name:"创建工作ID后",Desc:"在流程实例创建并生成唯一WorkID时触发。用于初始化流程变量、设置表单默认值、验证启动条件或预置业务数据，为流程运行做好准备。"},{No:"FlowOverBefore",Name:"流程结束前",Desc:"流程即将结束但尚未完成最终状态更新时触发。可进行最终业务校验、数据完整性检查、调用外部系统接口或执行自定义结算逻辑，若校验失败可阻止流程结束。"},{No:"FlowOverAfter",Name:"流程结束后",Desc:"流程完全结束且状态已更新后触发。适用于执行后续业务操作，如更新关联业务状态、发送通知消息、生成报表或同步数据到其他系统。"},{No:"BeforeFlowDel",Name:"流程删除前",Desc:"流程实例删除操作执行前触发。用于进行权限验证、判断当前状态是否允许删除、检查关联数据引用关系，必要时可抛出异常终止删除操作。"},{No:"AfterFlowDel",Name:"流程删除后",Desc:"流程实例及相关数据已被删除后触发。用于清理残余业务数据、释放关联资源、记录审计日志或通知相关系统更新状态，确保数据一致性。"}]):e==="TS.WF.Template.NodeExt"?[{No:"SendWhen",Name:"当节点发送前",Desc:"任务从当前节点向下流转前触发。可验证处理人操作权限、检查表单数据合规性、自动填充字段或根据业务规则重定向下一步处理路径。"},{No:"SendSuccess",Name:"节点发送成功时",Desc:"任务成功发送到下一节点后触发。适用于记录操作日志、更新任务状态、触发消息提醒或启动后续自动化任务，确保流转后业务连贯性。"},{No:"SendError",Name:"节点发送失败时",Desc:"任务发送过程中出现异常或失败时触发。用于执行错误处理逻辑，如记录详细错误信息、通知管理员、自动重试或回滚已执行的操作。"},{No:"ReturnBefore",Name:"当节点退回前",Desc:"任务即将被退回到上一节点前触发。可验证退回原因是否合规、检查退回后权限变化、自动保存进度或执行退回前的数据备份。"},{No:"ReturnAfter",Name:"退回后",Desc:"任务成功退回到上一节点后触发。用于重置当前节点状态、通知原处理人重新处理、更新流程进度或同步业务系统状态回滚。"},{No:"ReturnThisNode",Name:"退回到当前节点后",Desc:"任务从后续节点退回到本节点时触发。适用于恢复节点现场数据、重新分配处理人、发送待办提醒或执行特定的重回逻辑处理。"},{No:"UndoneBefore",Name:"当节点撤销发送前",Desc:"对已发送任务执行撤销操作前触发。可校验撤销权限、判断业务状态是否允许撤销、检查数据依赖关系，必要时阻止撤销操作。"},{No:"UndoneAfter",Name:"当节点撤销发送后",Desc:"任务撤销操作成功完成后触发。用于恢复任务至发送前状态、清除后续节点数据、撤销已触发的业务动作并记录撤销日志。"},{No:"WhenReadWork",Name:"工作打开后",Desc:"用户打开任务表单开始处理时触发。可加载个性化数据、显示处理提示信息、记录查阅日志或根据处理人身份动态控制表单权限。"},{No:"WorkArrive",Name:"工作到达",Desc:"任务成功到达当前节点并生成待办时触发。适用于自动分配处理人、设置任务时效、触发到达提醒或执行节点专属的初始化业务逻辑。"}]:e==="TS.Frm.MapDtlExt"?[{No:"DtlRowSaveBefore",Name:"从表保存前",Desc:"从表数据行保存到数据库前触发。用于验证行数据业务规则、计算字段值、补充缺失信息或根据主表状态校验从表数据合法性。"},{No:"DtlRowSaveAfter",Name:"从表保存后",Desc:"从表数据行成功保存后触发。可更新关联数据统计、刷新缓存、记录操作痕迹或触发与主表数据相关的联动更新操作。"},{No:"DtlRowDelBefore",Name:"从表删除前",Desc:"从表数据行删除操作执行前触发。用于检查数据引用关系、验证删除权限、执行级联删除预处理或备份重要数据以防误删。"},{No:"DtlRowDelAfter",Name:"从表删除后",Desc:"从表数据行成功删除后触发。适用于更新主表汇总信息、清理残留关联数据、释放占用资源或记录删除审计日志。"}]:e==="TS.CCBill.FrmBill"?[{No:"OverBefore",Name:"归档前",Desc:"单据即将完成业务处理并进行归档前触发。可执行最终数据校验、计算归档指标、生成归档编号或检查归档条件是否全部满足。"},{No:"OverAfter",Name:"归档后",Desc:"单据成功归档后触发。适用于改变单据状态为只读、生成归档凭证、触发档案管理系统接口调用或通知相关业务方归档完成。"},{No:"CheckStart",Name:"启动审核",Desc:"单据提交进入审核流程时触发。用于初始化审核流程参数、根据规则设置审核路径、发送审核通知或执行提交前的最终校验。"},{No:"CheckOver",Name:"审核结束后",Desc:"单据完成全部审核流程时触发。可根据审核结果更新业务状态、生成正式编号、触发后续业务动作或通知申请人最终审核结论。"},{No:"UnSend",Name:"撤销审核",Desc:"在审核过程中撤销审核请求时触发。用于重置审核状态、收回已发送的审核任务、通知已处理人撤销动作并恢复单据至可编辑状态。"},{No:"Reback",Name:"回滚前",Desc:"单据数据即将回滚到之前版本时触发。可验证回滚权限、备份当前数据版本、检查回滚影响范围或执行回滚前的业务规则校验。"},{No:"FrmLoadBefore",Name:"表单载入前",Desc:"表单界面渲染前触发。用于根据业务上下文动态设置表单属性、预加载参考数据、控制字段权限或初始化界面显示参数。"},{No:"FrmLoadAfter",Name:"节点表单载入后",Desc:"表单完全加载并显示后触发。可自动计算字段值、显示提示信息、设置焦点控件或根据数据处理界面元素的显示状态。"},{No:"SaveBefore",Name:"当表单保存前",Desc:"表单数据提交保存前触发。进行全表单级业务规则验证、数据格式转换、补充系统字段值或根据条件自动调整保存策略。"},{No:"SaveAfter",Name:"当表单保存后",Desc:"表单数据成功保存后触发。用于更新业务状态、记录版本历史、清除临时数据或触发与保存相关的后续业务处理流程。"},{No:"DeleteBefore",Name:"当表单删除前",Desc:"表单删除操作执行前触发。全面检查数据关联性、验证删除权限、执行业务删除前置条件判断，不满足条件时可阻止删除。"},{No:"DeleteAfter",Name:"当表单删除后",Desc:"表单数据成功删除后触发。适用于清理关联的附件或评论、更新业务索引、释放相关资源并记录完整的删除操作日志。"}]:[{No:"FrmLoadBefore",Name:"表单载入前",Desc:"表单界面渲染前触发。用于根据业务上下文动态设置表单属性、预加载参考数据、控制字段权限或初始化界面显示参数。"},{No:"FrmLoadAfter",Name:"节点表单载入后",Desc:"表单完全加载并显示后触发。可自动计算字段值、显示提示信息、设置焦点控件或根据数据处理界面元素的显示状态。"},{No:"SaveBefore",Name:"当表单保存前",Desc:"表单数据提交保存前触发。进行全表单级业务规则验证、数据格式转换、补充系统字段值或根据条件自动调整保存策略。"},{No:"SaveAfter",Name:"当表单保存后",Desc:"表单数据成功保存后触发。用于更新业务状态、记录版本历史、清除临时数据或触发与保存相关的后续业务处理流程。"},{No:"DeleteBefore",Name:"当表单删除前",Desc:"表单删除操作执行前触发。全面检查数据关联性、验证删除权限、执行业务删除前置条件判断，不满足条件时可阻止删除。"},{No:"DeleteAfter",Name:"当表单删除后",Desc:"表单数据成功删除后触发。适用于清理关联的附件或评论、更新业务索引、释放相关资源并记录完整的删除操作日志。"}]})}}const hr=Object.freeze(Object.defineProperty({__proto__:null,GL_Event:Ae},Symbol.toStringTag,{value:"Module"}));class m extends s{}class v extends E{constructor(e){super("TS.WF.Template.NodeExt","BP.WF.Template.NodeExt"),e&&this.setPKVal(e)}get HisUAC(){const e=new y;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new B("WF_Node","节点属性");e.EnClassID=this.classID,e.GroupBarShowModel=0,e.AddGroupAttr("基本属性"),e.AddTBIntPK(m.NodeID,0,"节点ID",!0),e.SetHelperUrl(s.NodeID,"https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3576080&doc_id=31094"),e.AddTBString(s.FK_Flow,null,"流程编号",!1,!1,0,5,10),e.AddTBString(s.FlowName,null,"流程名",!1,!0,0,200,10),e.AddTBString(s.Name,null,"名称",!0,!0,0,100,10,!1),e.SetHelperAlert(s.Name,"修改节点名称时如果节点表单名称为空着节点表单名称和节点名称相同，否则节点名称和节点表单名称可以不相同"),e.AddDDLSysEnum(s.WhoExeIt,0,"谁执行它",!0,!0,s.WhoExeIt,"@0=操作员执行@1=机器执行@2=混合执行@3=流水线执行"),e.SetHelperUrl(s.WhoExeIt,"https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3576195&doc_id=31094"),e.AddDDLSysEnum(s.ReadReceipts,0,"已读回执",!0,!0,s.ReadReceipts,"@0=不回执@1=自动回执@2=由上一节点表单字段决定@3=由SDK开发者参数决定"),e.SetHelperUrl(s.ReadReceipts,"https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3882411&doc_id=31094"),e.AddDDLSysEnum(s.CancelRole,0,"撤销规则",!0,!0,s.CancelRole,"@0=上一步可以撤销@1=不能撤销@2=上一步与开始节点可以撤销@3=指定的节点可以撤销"),e.AddBoolean(s.CancelDisWhenRead,!1,"对方已经打开就不能撤销",!0,!0),e.SetHelperUrl(s.CancelRole,"https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3576276&doc_id=31094"),e.AddTBString(s.CancelNodes,null,"可撤销的节点",!0,!1,0,200,50,!0),e.AddBoolean(s.IsOpenOver,!1,"已阅即完成?",!0,!0),e.SetHelperUrl(s.IsOpenOver,"https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3653663&doc_id=31094"),e.AddBoolean(s.IsResetAccepter,!1,"可逆节点时重新计算接收人?",!0,!0,!1,`
    #### 定义
    - 所谓的可逆节点，Reversible Node，就是双向箭头节点，可以重复执行的节点. 
    - 当一个节点，被运动了1次+，它就是可逆节点，因为它被重复发送了.
    - 第一次，按照接收人规则接收人有a,b,c三个人. 如果再发送回来，需要重新计算接收人就true,
    不需要重新计算接收人，把当事人做为接收人就是 false.
    #### 应用场景
    - 流程图
    - 节点A，节点B是双线箭头.
    `),e.AddBoolean(s.IsSendDraftSubFlow,!1,"是否发送草稿子流程?",!0,!0,!0,"如果有启动的草稿子流程，是否发送它们？"),e.AddBoolean(s.IsGuestNode,!1,"是否是外部用户执行的节点(非组织结构人员参与处理工作的节点)?",!0,!0,!0,"https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3661834&doc_id=31094"),e.AddBoolean(s.IsYouLiTai,!1,"该节点是否是游离态",!0,!0),e.SetHelperUrl(s.IsYouLiTai,"https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3653664&doc_id=31094"),e.AddBoolean(s.WaitIframeMsg,!1,"是否等待嵌入式表单消息",!0,!0,!1),e.SetHelperUrl(s.WaitIframeMsg,"[适用于嵌入式表单]如果集成的页面需要预处理部分逻辑，那么需要开启此项，等待集成的页面处理完成后，才继续执行工具栏按钮"),e.AddBoolean(s.AllowMultipleEditors,!1,"是否允许多人编辑",!0,!0,!1),e.SetHelperUrl(s.AllowMultipleEditors,"对于需要多人处理的表单，可开启此选项，实现类似腾讯文档共同编辑的效果，需要设置为抢办模式"),e.AddTBString(s.FocusField,null,"焦点字段",!0,!1,0,50,10,!1),e.SetHelperUrl(s.FocusField,"https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3653665&doc_id=31094"),e.AddTBInt("FWCSta",0,"节点状态",!1,!1),e.AddTBInt("FWCAth",0,"审核附件是否启用",!1,!1),e.AddTBString(s.SelfParas,null,"自定义属性",!0,!1,0,500,10,!0),e.SetHelperUrl(s.SelfParas,"https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3653666&doc_id=31094"),e.AddTBInt(s.Step,0,"步骤(无计算意义)",!0,!1),e.SetHelperUrl(s.Step,"https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3576085&doc_id=31094"),e.AddTBString(s.Tip,null,"操作提示",!0,!1,0,100,10,!1,"https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3653667&doc_id=31094"),e.AddBoolean(s.IsTask,!1,"是否允许分配人员?",!0,!0,!0,`
    #### 帮助
    - 该属性是对于该节点上有多个人处理有效。
    - 比如：A发送到B，B节点上有张三、李四、王五可以处理，您可以指定1个或者多个人处理B节点上的工作。
    `),e.AddBoolean(s.IsRM,!0,"是否启用投递路径自定记忆?",!0,!0,!0,`
    #### 帮助
    - 该属性是对于该节点上有多个人处理有效。
    - 比如：A发送到B，B节点上有张三、李四、王五可以处理，这次你把工作分配给李四，
    - 如果设置了记忆，那么ccbpm就在下次发送的时候，自动投递给李四，当然您也可以重新分配。
    `),e.AddBoolean(s.IsExpSender,!0,"接收人范围是否排除发送人?",!0,!0,!0,`
    #### 帮助
    - 该属性是对于该节点上有多个人处理有效。
    - 比如：A发送到B，B节点上有张三、李四、王五可以处理，如果是李四发送的，该设置是否需要把李四排除掉。
    `),e.AddBoolean("IsOpenSelecter",!1,"找不到接收人是否手工选择?",!0,!0,!0,`
    #### 帮助
    - 在按照绑定人员计算时，如果找不到人，就弹出接收人选择器选择。
    `),e.AddGroupAttr("运行模式"),e.AddDDLSysEnum(s.RunModel,0,"节点类型",!0,!1,s.RunModel,"@0=线形@1=合流@2=分流@3=分合流@4=同表单@5=异表单"),e.SetHelperUrl(s.RunModel,"https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3661853&doc_id=31094"),e.AddTBFloat(s.PassRate,100,"完成通过率",!0,!1),e.SetHelperUrl(s.PassRate,"https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3661856&doc_id=31094"),e.AddBoolean(L.ThreadIsCanDel,!0,"是否可以删除子线程(当前节点已经发送出去的线程，并且当前节点是分流，或者分合流有效，在子线程退回后的操作)？",!0,!0,!0),e.AddBoolean(L.ThreadIsCanAdd,!0,"是否可以增加子线程(当前节点已经发送出去的线程，并且当前节点是分流，或者分合流有效)？",!0,!0,!0),e.AddBoolean(L.ThreadIsCanAddOfHL,!0,"是否可以增加子线程(当前节点是合流节点有效)？",!0,!0,!0),e.AddBoolean(L.ThreadIsCanShift,!1,"是否可以移交子线程(当前节点已经发送出去的线程，并且当前节点是分流，或者分合流有效，在子线程退回后的操作)？",!0,!0,!0),e.AddDDLSysEnum(s.USSWorkIDRole,0,"异表单子线程WorkID生成规则",!0,!0,s.USSWorkIDRole,"@0=仅生成一个WorkID@1=按接收人生成WorkID"),e.SetHelperAlert(s.USSWorkIDRole,"对上一个节点是合流节点，当前节点是异表单子线程有效。"),e.AddBoolean(s.IsSendBackNode,!1,"是否是发送返回节点(发送当前节点，自动发送给该节点的发送人。)?",!0,!0,!0),e.SetHelperUrl(s.IsSendBackNode,"https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=6396936&doc_id=31094"),e.AddGroupAttr("跳转"),e.AddBoolean(s.AutoJumpRole0,!1,"处理人就是发起人",!0,!0,!0),e.SetHelperUrl(s.AutoJumpRole0,"https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3980077&doc_id=31094"),e.AddBoolean(s.AutoJumpRole1,!1,"处理人已经出现过",!0,!0,!0),e.AddBoolean(s.AutoJumpRole3,!1,"未来节点处理人已经出现过(只针对计算未来处理人的节点使用)",!0,!0,!0),e.SetHelperUrl(s.AutoJumpRole3,"https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=8393139&doc_id=31094"),e.AddBoolean(s.AutoJumpRole2,!1,"处理人与上一步相同",!0,!0,!0),e.AddBoolean(s.WhenNoWorker,!1,"(是)找不到人就跳转,(否)提示错误.",!0,!0,!0),e.AddTBString(s.AutoJumpExp,null,"表达式",!0,!1,0,200,10,!0),e.SetHelperAlert(s.AutoJumpExp,"可以输入Url或SQL语句,请参考帮助文档."),e.AddDDLSysEnum(s.SkipTime,0,"执行跳转事件",!0,!0,s.SkipTime,"@0=上一个节点发送时@1=当前节点工作打开时"),e.SetHelperUrl(s.SkipTime,"https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3980077&doc_id=31094"),e.AddGroupAttr("按钮权限");const D=new Te;e.AddAttrs(D._enMap.attrs),e.loaders=[...e.loaders,...D._enMap.loaders],e.SetPopList(s.ReturnNodes,N.srcNodes,!0,"500px","500px","选择退回到的节点","icon-people"),e.SetPopList(s.CancelNodes,N.srcNodes,!0,"500px","500px","选择撤销的节点","icon-people"),e.SetPopList(s.JumpToNodes,N.srcNodes,!0,"500px","500px","可跳转到的节点","icon-people"),e.ParaFields=",IsTask,IsRM,IsExpSender,IsYouLiTai,CancelNodes,ReturnNodes,IsOpenSelecter,TeamReturnRole,ThreadIsCanAddOfHL,",e.AddTBAtParas(4e3),e.AddGroupMethod("基本配置","icon-drop"),e.AddRM_GPE(new pe,"icon-user-following"),e.AddRM_GPE(new He,"icon-people"),e.AddRM_GPE(new Xe,"icon-book-open"),e.AddRM_GL(new Ae,"节点事件","icon-energy",""),e.AddRM_UrlLinkeWinOpen("外挂","https://docs.qq.com/doc/DRFBXYWlQZHV5Ymtl","icon-puzzle"),e.AddRM_DtlSearch("节点消息",new Ye,ee.RefPKVal,"","",ee.showAttrsMsg,"icon-speech",!1,"&MsgModel=NodeMsg"),e.AddRM_GPE(new ke,"icon-directions"),e.AddRM_GPE(new Ze,"icon-close"),e.AddRM_DtlSearch("流程完成条件",new et,"RefPKVal","","","DataFromText,Note,","icon-drop",!0,"");const u=new W,R=new Qe;return u.Title="自定义工具栏",u.Icon="icon-settings",u.RefMethodType=O.Dtl,u.RefDtlClsID=R.GetNewEntity.classID,u.RefDtlRefPK=X.FK_Node,u.ClassMethod="/src/WF/Comm/Dtl/DtlSearch.vue?key=custom_toolbar",u.params={EnName:R.GetNewEntity.classID,RefPK:X.FK_Node,RefMainEnName:this.EnClassID,ButsTableTop:"",ButsItem:"",ShowAttrs:"",isMove:"0",Icon:"icon-settings"},e.AddRefMethod(u),e.AddGroupMethod("表单方案","icon-grid"),e.AddRM_GPE(new le,"icon-grid"),e.AddRM_GPE(new Se,"iconfont icon-ptkj-lianxuqianpimoshi"),e.AddRM_EnOnly("审核组件","TS.WF.Template.NodeWorkCheck","@NodeID","icon-note"),e.AddRM_GPE(new st,"icon-note"),e.AddRM_EnOnly("公文组件","TS.WF.Template.NodeGovDoc","@NodeID","icon-note"),e.AddRM_GPE(new qe,"icon-puzzle"),e.AddRM_GPE(new fe,"iconfont icon-fuwenbenkuang"),e.AddGroupMethod("子流程","icon-paper-plane"),e.AddRM_EnOnly("子流程组件","TS.WF.Template.FrmSubFlowNode","@NodeID","icon-organization"),e.AddRM_DtlSearch("子流程",new Ve,je.FK_Node,"","","SubFlowNo,SubFlowName,SubFlowSta,SubFlowType,SubFlowModel,","icon-organization",!0,""),e.AddGroupMethod("考核规则"),e.AddRM_GPE(new De,"icon-badge"),e.AddRM_GPE(new ze,"icon-bell"),this._enMap=e,this._enMap}DoSetCheckModel(){return""}DoNodeToolbars(){return"/WF/Comm/Dtl.vue?EnsName=TS.WF.Template.NodeToolbars&RefPK=FK_Node&RefPKVal="+this.NodeID}}class nt extends _e{get GetNewEntity(){return new v}constructor(){super()}}const Dr=Object.freeze(Object.defineProperty({__proto__:null,NodeExt:v,NodeExtAttr:m,NodeExts:nt},Symbol.toStringTag,{value:"Module"}));class l extends s{}r(l,"SelectorModel","SelectorModel"),r(l,"SelectorP1","SelectorP1"),r(l,"SelectorP2","SelectorP2"),r(l,"SelectorP3","SelectorP3"),r(l,"SelectorP4","SelectorP4"),r(l,"FK_SQLTemplate","FK_SQLTemplate"),r(l,"IsAutoLoadEmps","IsAutoLoadEmps"),r(l,"IsSimpleSelector","IsSimpleSelector"),r(l,"IsEnableDeptRange","IsEnableDeptRange"),r(l,"IsEnableStaRange","IsEnableStaRange"),r(l,"NodeEmps","NodeEmps"),r(l,"IsEnableLoadDefaulEmps","IsEnableLoadDefaulEmps");class V extends E{constructor(e){super("TS.WF.SelecterFree"),e&&(this.NodeID=e)}get HisUAC(){const e=new y;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new B("WF_Node","自由选择(海选)");return e.AddTBIntPK(m.NodeID,0,"节点ID",!1),e.AddBoolean(l.IsAutoLoadEmps,!0,"是否自动加载上一次选择的人员？",!0,!0,!0),e.AddBoolean(l.IsSimpleSelector,!1,"是否单项选择(只能选择一个人)？",!0,!0,!0),e.AddBoolean(l.IsEnableDeptRange,!1,"是否启用部门搜索范围限定(对使用通用人员选择器有效)？",!0,!0,!0),e.AddBoolean(l.IsEnableStaRange,!1,"是否启用角色搜索范围限定(对使用通用人员选择器有效)？",!0,!0,!0),e.AddBoolean(l.IsEnableLoadDefaulEmps,!1,"是否加载节点默认接收人(对使用通用人员选择器有效)？",!0,!0,!0,"",l.NodeEmps),e.AddTBString(l.NodeEmps,null,"人员",!1,!1,0,1e3,100,!0),e.SetPopTreeEns(l.NodeEmps,N.srcDeptLazily,"@WebUser.DeptNo",N.srcEmpLazily,"",!0,"800px","400px","选择接收人","icon-people","0",!0,!0),this._enMap=e,this._enMap}beforeUpdateInsertAction(){return F(this,null,function*(){return this.IsEnableLoadDefaulEmps&&(this.NodeEmps==null||this.NodeEmps==="")?(T.config({top:"100px"}),T.error("请选择接受人"),Promise.resolve(!1)):Promise.resolve(!0)})}afterUpdate(){return F(this,null,function*(){yield new oe().Delete("FK_Node",this.NodeID);const o=this.NodeEmps;if(typeof o=="string"&&o.includes(","))for(const n of o.split(",").filter(t=>!!t)){const t=new se;t.FK_Node=this.NodeID,t.FK_Emp=n,t.MyPK=this.NodeID+"_"+n,yield t.Insert()}return Promise.resolve(!0)})}}const Nr=Object.freeze(Object.defineProperty({__proto__:null,SelecterAttr:l,SelecterFree:V},Symbol.toStringTag,{value:"Module"}));export{sr as A,Xt as E,pe as G,m as N,V as S,v as a,le as b,Ae as c,Yt as d,Zt as e,er as f,tr as g,rr as h,or as i,nr as j,ar as k,ir as l,lr as m,dr as n,cr as o,pr as p,mr as q,ur as r,Sr as s,Fr as t,hr as u,Dr as v,Nr as w};
