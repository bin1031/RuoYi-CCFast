var fe=Object.defineProperty;var Ne=(a,e,t)=>e in a?fe(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var r=(a,e,t)=>Ne(a,typeof e!="symbol"?e+"":e,t);var p=(a,e,t)=>new Promise((s,o)=>{var l=f=>{try{F(t.next(f))}catch(P){o(P)}},D=f=>{try{F(t.throw(f))}catch(P){o(P)}},F=f=>f.done?s(f.value):Promise.resolve(f.value).then(l,D);F((t=t.apply(a,e)).next())});import{ay as c,aA as C,U as m,q as h,B as H,H as re,aq as E,ar as g,D as Ie,aT as Be}from"./entry/index-Q52-NmJg-1720170390331.js";import{EntityNodeID as A,EntitiesNodeID as _e}from"./EntityNodeID-B9K9TsvN.js";import{Node as B,NodeAttr as n}from"./Node-CCTD483Y.js";import{BtnAttr as O,BtnLab as Ee}from"./BtnLab-C3fcZt9Y.js";import{FormSlnType as N}from"./EnumLab--WrkEDKV.js";import{FrmNode as ge,FrmNodeAttr as Z}from"./FrmNode-DFfaIrHy.js";import{MapData as we}from"./MapData-DWeTOcEI.js";import{PageBaseGroupEdit as _}from"./PageBaseGroupEdit-Ck8jgEW6.js";import{GloComm as w}from"./GloComm-Cfu0YY5Z.js";import{DeliveryWay as i}from"./DeliveryWay-CVCcKNk8.js";import{GPE_ShenFenModel as k}from"./GPE_ShenFenModel-BM3j1jmC.js";import{NodeStations as R,NodeStation as M}from"./NodeStation-CagX6h4s.js";import{NodeEmps as oe,NodeEmp as Pe}from"./NodeEmp-2iSkcN_p.js";import{f as X}from"./antd-ByTyTWuI.js";import{NodeDepts as j,NodeDept as Q}from"./NodeDept-Bt55Ei9I.js";import{ARBindWebApi as Te}from"./ARBindWebApi-BGBzzdwZ.js";import{GPE_TurnTo as Re}from"./GPE_TurnTo--dLN-htI.js";import{GPE_TodolistModel as Me}from"./GPE_TodolistModel-BgVwdLBW.js";import{NodeToolbars as be,NodeToolbarAttr as ee}from"./NodeToolbar-CSRo_OGr.js";import{SubFlows as Le,SubFlowAttr as We}from"./SubFlow-DHm5dMg8.js";import{GPE_OvertimeRole as Ke}from"./GPE_OvertimeRole-BrOfdUnd.js";import{FrmNodeExts as Oe}from"./FrmNodeExt-54OiA67Z.js";import{FrmNodeBatchs as Ue}from"./FrmNodeBatch-C5sosJ16.js";import{GPE_FrmTransfer as ve}from"./GPE_FrmTransfer-Bi9j5c_Q.js";import{SysEvents as Ge}from"./SysEvent-CKwnHoPM.js";import{PushMsgs as xe,PushMsgAttr as te}from"./PushMsg-CFroCfHD.js";import{GPE_BlockModel as Ce}from"./GPE_BlockModel-BIdIZR1R.js";import{GPE_CCWriteRole as He}from"./GPE_CCWriteRole-B9TaLh8b.js";import{Conds as ke}from"./Cond-CTr6wjud.js";class se extends A{constructor(e){super("TS.AttrNode.Sln11"),e&&(this.NodeID=e)}get HisUAC(){const e=new m;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new h("WF_Node","单表单(绑定独立表单)");e.AddTBIntPK(d.NodeID,"节点ID"),e.AddTBString(d.Name,null,"节点名称",!0,!0,0,50,200),e.AddTBString(d.FK_Flow,null,"FK_Flow",!1,!1,0,50,200),e.AddTBString(d.NodeFrmID,null,"表单ID",!0,!1,0,50,200),e.SetPopGroupList(d.NodeFrmID,c.srcFrmTree,c.srcFrmList,!1),e.AddGroupMethod("绑定单表单"),e.AddRM_UrlTabOpen("节点表单属性","/#/WF/Comm/En?EnName=TS.AttrNode.FrmNodeExt&PKVal=@NodeFrmID_@FrmID_@FK_Flow","icon-drop");const s=new H;return s.Title="设置所有节点都采用此方案",s.ClassMethod="DoSetIt",s.RefMethodType=C.Func,e.AddRefMethod(s),this._enMap=e,this._enMap}beforeUpdateInsertAction(){return p(this,null,function*(){try{const e=new ge;e.MyPK=this.NodeFrmID+"_"+this.NodeID+"_"+this.FK_Flow;const t=yield e.RetrieveFromDBSources();if(e.FK_Node=this.NodeID,e.FK_Frm=this.NodeFrmID,e.FK_Flow=this.FK_Flow,e.SetPara("EnName","TS.AttrNode.FrmNodeExt"),t==0){const s=new we(this.NodeFrmID);return yield s.RetrieveFromDBSources(),e.FrmNameShow=s.Name,yield e.Insert(),!0}return yield e.Update(),!0}catch(e){return alert(e),!1}})}DoFrmAttr(){return this.NodeFrmID==""||this.NodeFrmID==null?"err@错误,请先设置表单ID.":"url@/src/WF/Comm/En.vue?EnName=TS.AttrNode.FrmNodeExt&PKVal="+this.NodeFrmID+"_"+this.NodeFrmID+"_"+this.FK_Flow}DoSetIt(){return p(this,null,function*(){if(this.NodeFrmID==""||this.NodeFrmID==null)throw new Error("err@错误,请先设置表单ID.");const e=new re("BP.WF.HttpHandler.WF_Admin_AttrNode_FrmSln");return e.AddPara("FK_Node",this.NodeID),yield e.DoMethodReturnString("RefOneFrmTree_SetAllNodeFrmUseThisSln")})}}const It=Object.freeze(Object.defineProperty({__proto__:null,Sln11:se},Symbol.toStringTag,{value:"Module"}));class U extends A{constructor(e){super("TS.WF.SelfFormEn","BP.WF.Template.NodeExt"),e&&(this.NodeID=e)}get HisUAC(){const e=new m;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new h("WF_Node","URL参数");return e.AddTBIntPK(d.NodeID,"节点ID"),e.AddTBString(d.Name,null,"名称",!1,!1,0,50,200),e.AddTBString(d.FormUrl,null,"文件URL",!0,!1,0,50,200,!0),e.AddDDLSysEnum("SelfFormEnRoot",0,"文件根路径",!0,!0,"SelfFormEnRoot","@0=本机文件@1=全路径@2=子系统设置@3=全局配置文件(.env)@4=系统参数FrmUrl"),e.ParaFields=",SelfFormEnRoot,",e.AddTBAtParas(500),this._enMap=e,this._enMap}}const Bt=Object.freeze(Object.defineProperty({__proto__:null,SelfFormEn:U},Symbol.toStringTag,{value:"Module"}));class ne extends _{constructor(){super("GPE_FrmSln");r(this,"FoolForm",`

  #### 帮助
   - 视频教程: https://drive.weixin.qq.com/s?k=AOsAZQczAAY9NtLjEw
   - 设计方便，界面简洁清晰。
   - 字段的顺序可以通过拖拽实现移动,通过栅栏格来布局界面元素。
   - 可以通过定义文本属性来体现不同控件的展示要求（文本，单选，多选，定位，评分，多附件，地图，身份证识别等）满足表单要求。
 
  #### 图例1
  ![输入图片说明](/resource/WF/Admin/AttrNode/FrmSln/Img/FoolFrmD.png "屏幕截图.png")
   
  #### 图例2
  ![输入图片说明](/resource/WF/Admin/AttrNode/FrmSln/Img/FoolFrmD2.png "屏幕截图.png")
 
  #### 表单模式
  ![输入图片说明](/resource/WF/Admin/AttrNode/FrmSln/Img/shagua1.png "屏幕截图.png")
   
  `);r(this,"Developer",`
  #### 帮助
   - 支持编写js,Html模式，使用富文本编辑器开发.
  #### 样式
  ![输入图片说明](/resource/WF/Admin/AttrNode/FrmSln/Img/kaifaze.png "屏幕截图.png")
  `);r(this,"RefNodeFrm",`
  #### 帮助
   - 支持编写js,Html模式，使用富文本编辑器开发.
  #### 样式
  ![输入图片说明](/resource/WF/Admin/AttrNode/FrmSln/Img/kaifaze.png "屏幕截图.png")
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
 - 例如:/SDKFlowDemo/QingJia/SDKQianRuFangShiForm.htm(也可能是vue的路由页面.例如：http://localhost:3000/#/QingJia)
 - 比如:您配置的url为 http://xxxx:222:/abc.htm 系统实际的Url为 http://xxxx:222:/abc.htm?FK_Flow=xxx&FK_Node=xxx&WorkID=xxx&UserNo=xxx&Token=xxx
 - 系统会把当前流程环境中的变量与参数都传递到您的自定义页面上来，您可以根据这些参数来展示，保存数据，控制数据只读，可编辑。
 #### 工作示意图
 - 头部：工具栏, 尾部:审核组件, 中间部门自定义url.
 - 图：
 ![嵌入模式表单](/resource/WF/Admin/AttrNode/FrmSln/SelfFrm/SelfFrm.png "嵌入模式表单.")
 - 该模式充分利用ccbpm提供的toolbar功能, 启用禁用流程功能按钮，在节点属性里设置. 
 - 审核组件的禁用启用，在表单属性=》表单=》设置，或者在流程属性里批量设置。

 #### Url跟目录定义
 - 本机文件: 在ccbpm前端目录里开发的表单文件.
 - 全路径: 比如：http://xxx.ccbpm.cn/xx.htm
 - 子系统设置: 在流程模板目录上设置的路径,在流程目录上点属性设置路径.
 - 图：
 ![嵌入模式表单](/resource/WF/Admin/AttrNode/FrmSln/SelfFrm/systemSetting.png "路径设置.")
 - ccbpm 会读取第一个设置作为表单的根目录.
 - 全局配置文件(.env):  配置在.env 的http路径变量.  VITE_GLOB_API_URL
 - 系统参数(PC端FrmUrl,移动端:MobileFrmUrl) 启动或者运行流程的过程中通过调用api Flow_SaveParas() 方法写入的参数的Url, ccbpm就获取这个参数作为url的路径.

 #### 如何向流程引擎写入参数?
 - 在流程运行的过程中,需要向流程引擎写入参数,用于控制:流程方向转向、以及接受人等.
 - ccbpm提供两种方法:
 1. 在保存方法里调用API接口.
 2. 在保存方法里，返回指定的格式的json: 
  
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
  1. ccbpm团队为您提供了一个demo流程 \\流程树\\SDK流程\\ 该目录下有很多SDK模式的流程供您参考。
  #### 样式
  ![输入图片说明](/resource/WF/Admin/AttrNode/FrmSln/Img/SDKFrm.png "屏幕截图.png")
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
  ![输入图片说明](/resource/WF/Admin/AttrNode/FrmSln/Img/ziyou.png")
 
  `);r(this,"SheetTree",`

  #### 帮助
   - 当一个节点需要绑定多个表单的时候，我们把这样的节点称为多表单节点，或者表单树节点。
   - 比如: 项目申报流程，提报项目的时候（开始节点）需要提交，项目基本信息、项目环评信息、项目风险评估、项目实施计划书.
   #### 页面展示
   ![输入图片说明](/resource/WF/Admin/AttrNode/FrmSln/Img/duobiaodanzhanshi.png "屏幕截图.png")

   #### 功能说明
   - 如果在每个节点上，绑定不同的表单，就要在每个节点上单独绑定. 比如: 开始节点绑定3个表单，第2个节点绑定10个表单.
   #### 表单节点关系
   - 一个表单可以绑定一个流程的不同节点上，每个节点与这个表单，都有一个设置关系,我们称为表单节点关系.
   - 如下图，节点绑定表单
   ![输入图片说明](/resource/WF/Admin/AttrNode/FrmSln/Img/duobiaodanliebiao.png "屏幕截图.png")

   #### 表单展现方式
   - 我们把一个节点需要绑定多个表单的节点称为多表单节点，它有两种展现方式，标签页与表单树。
   - 对应的流程demo:\\流程树\\表单解决方案\\树形表单与多表单。
  `);this.PageTitle="表单方案",this.Btns=[{pageNo:"5",list:["设置"]}]}Init(){this.entity=new B,this.KeyOfEn=n.FormType,this.AddGroup("A","内置表单"),this.Blank(N.FoolForm,"经典表单(默认)",this.FoolForm),this.Blank(N.Developer,"开发者表单",this.Developer),this.SelectItemsByList(N.RefNodeFrm,"引用其它节点表单",this.RefNodeFrm,!1,c.sqlNodeFrmList,n.NodeFrmID),this.AddGroup("B","自定义表单"),this.AddEntity(N.SelfForm,"嵌入式表单",new U,this.SelfForm),this.AddEntity(N.SDKForm,"SDK表单",new U,this.SDKForm),this.AddGroup("C","绑定表单库里的表单"),this.AddEntity(N.RefOneFrmTree,"单表单(绑定独立表单)",new se,this.RefOneFrmTree),this.Blank(N.SheetTree,"多表单",this.SheetTree)}AfterSave(t,s){return p(this,null,function*(){if(t==N.FoolForm.toString()||s==N.Developer.toString()){const o=new B(this.RefPKVal);yield o.Retrieve(),o.NodeFrmID="",yield o.Update()}})}BtnClick(t,s,o){if(t=="5"){const l=w.UrlEn("TS.AttrNode.Sln5",this.entity.PKVal);return new E(g.OpenUrlByDrawer75,l,"设置")}throw new Error("方法暂未实现")}}const _t=Object.freeze(Object.defineProperty({__proto__:null,GPE_FrmSln:ne},Symbol.toStringTag,{value:"Module"}));class b extends A{constructor(t){super("TS.WF.AccepterRoleBindStation");r(this,"Help1",`
  1. 岗位切片-严谨模式：如果配置了严谨模式，效果是有部分人员绑定了这几个岗位，这几个岗位必须每个岗位下都有人被绑定，如果有一个岗位下没查到对应岗位的人员，就算所有岗位没查到人员数据。
  2. 岗位切片-宽泛模式：如果配置了宽泛模式，效果是有部分人员绑定了这几个岗位，不深究每个岗位是否有人员被绑定，查找这几个岗位下人员数据的并集，最终查到的人员数据最少一条。如果在这几个岗位下都没有人员被绑定，也就是没有查到人员，会给前台一个提示。

这里的岗位等同于角色，不同的业务场景叫法不同，意义一样。
  `);r(this,"Help2",`
  #### 帮助 -岗位找人规则.
  - 寻找人的路径, 在树结构里面.
  #### 岗位找人规则 
  - 递归父级,父级平级寻找.
  - 递归父级寻找.
 `);t&&(this.NodeID=t)}get HisUAC(){const t=new m;return t.IsDelete=!1,t.IsUpdate=!0,t.IsInsert=!1,t}get EnMap(){const t=new h("WF_Node","绑定角色");return t.AddTBIntPK(d.NodeID,"节点ID"),t.AddTBInt("ShenFenModel",0,"身份规则",!1,!1),t.AddTBString("NodeStations",null,"角色",!0,!1,0,100,100,!0),t.SetPopGroupList("NodeStations",c.srcStationTypes,c.srcStations,!0,"300px","500px","选择角色","icon-people","1"),t.AddDDLSysEnum("StationReqEmpsWay",0,"岗位计算方式",!0,!0,"StationReqEmpsWay","@0=角色集合模式@1=岗位切片-严谨模式@2=岗位切片-宽泛模式",this.Help1,!1),t.AddDDLSysEnum("StationFindWay",0,"岗位找人规则",!0,!0,"StationFindWay","@0=递归父级,父级平级寻找@1=递归父级寻找",this.Help2,!1),t.AddTBAtParas(4e3),t.ParaFields=",ShenFenModel,StationReqEmpsWay,StationFindWay,",t.AddRM_GPE(new k,"icon-drop"),this._enMap=t,this._enMap}afterUpdate(){return p(this,null,function*(){return yield new R().Delete("FK_Node",this.NodeID),typeof this.NodeStations!="string"||this.NodeStations.split(",").forEach(o=>p(this,null,function*(){const l=new M;l.FK_Node=this.NodeID,l.FK_Station=o,l.MyPK=this.NodeID+"_"+o,yield l.Insert()})),Promise.resolve(!0)})}}const Et=Object.freeze(Object.defineProperty({__proto__:null,AccepterRoleBindStation:b},Symbol.toStringTag,{value:"Module"}));class L extends A{constructor(e){super("TS.WF.AccepterRoleBindEmp"),e&&(this.NodeID=e)}get HisUAC(){const e=new m;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new h("WF_Node","绑定人员");return e.AddTBIntPK(d.NodeID,"节点ID"),e.AddTBString("NodeEmps",null,"人员",!0,!1,0,1e3,100,!0),e.SetPopTreeEns("NodeEmps",c.srcDeptLazily,"@WebUser.DeptNo",c.srcEmpLazily,c.srcEmpSearchKey,!0,"300px","500px","选择接收人","icon-people","0","1"),this._enMap=e,this._enMap}beforeUpdateInsertAction(){return p(this,null,function*(){return this.NodeEmps==null||this.NodeEmps===""?(X.config({top:"100px"}),X.error("请选择接受人"),Promise.resolve(!1)):Promise.resolve(!0)})}afterUpdate(){return p(this,null,function*(){return yield new oe().Delete("FK_Node",this.NodeID),this.NodeEmps.split(",").forEach(s=>p(this,null,function*(){if(s){const o=new Pe;o.FK_Node=this.NodeID,o.FK_Emp=s,o.MyPK=this.NodeID+"_"+s,yield o.Insert()}})),Promise.resolve(!0)})}}const gt=Object.freeze(Object.defineProperty({__proto__:null,AccepterRoleBindEmp:L},Symbol.toStringTag,{value:"Module"}));class W extends A{constructor(e){super("TS.WF.AccepterRoleBindDeptStation"),e&&(this.NodeID=e)}get HisUAC(){const e=new m;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new h("WF_Node","绑定部门角色");return e.AddTBIntPK(d.NodeID,"节点ID"),e.AddTBString("NodeDepts",null,"部门",!0,!1,0,1e3,100,!0),e.SetPopTree("NodeDepts",c.srcDepts,c.srcDeptRoot,!0,"300px","500px","选择部门","icon-people","1"),e.AddTBString("NodeStations",null,"角色",!0,!1,0,100,100,!0),e.SetPopGroupList("NodeStations",c.srcStationTypes,c.srcStations,!0,"300px","500px","选择角色","icon-people","1"),e.AddBoolean("AccepterRoleSubDepts",!1,"是否计算子部门",!0,!0,!0,"递归寻找子部门的数据,一直找到叶子节点."),e.AddTBAtParas(4e3),e.ParaFields=",AccepterRoleSubDepts,",this._enMap=e,this._enMap}afterUpdate(){return p(this,null,function*(){let e=new oe,t=[];return e=new R,yield e.Delete("FK_Node",this.NodeID),typeof this.NodeStations=="string"&&(t=this.NodeStations.split(","),t.forEach(s=>p(this,null,function*(){const o=new M;o.FK_Node=this.NodeID,o.FK_Station=s,o.MyPK=this.NodeID+"_"+s,yield o.Insert()}))),e=new j,yield e.Delete("FK_Node",this.NodeID),typeof this.NodeDepts=="string"&&(t=this.NodeDepts.split(","),t.forEach(s=>p(this,null,function*(){const o=new Q;o.FK_Node=this.NodeID,o.FK_Dept=s,o.MyPK=this.NodeID+"_"+s,yield o.Insert()}))),Promise.resolve(!0)})}}const wt=Object.freeze(Object.defineProperty({__proto__:null,AccepterRoleBindDeptStation:W},Symbol.toStringTag,{value:"Module"}));class T extends A{constructor(e){super("TS.WF.AccepterRoleBindDept"),e&&(this.NodeID=e)}get HisUAC(){const e=new m;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new h("WF_Node","绑定部门");return e.AddTBIntPK(d.NodeID,"节点ID"),e.AddTBString("NodeDepts",null,"部门",!0,!1,0,500,100,!0),e.SetPopTree("NodeDepts",c.srcDepts,c.srcDeptRoot,!0,"300px","500px","选择部门","icon-people"),this._enMap=e,this._enMap}afterUpdate(){return p(this,null,function*(){return yield new j().Delete("FK_Node",this.NodeID),this.NodeDepts.split(",").forEach(s=>p(this,null,function*(){const o=new Q;o.FK_Node=this.NodeID,o.FK_Dept=s,o.MyPK=this.NodeID+"_"+s,yield o.Insert()})),Promise.resolve(!0)})}}const Pt=Object.freeze(Object.defineProperty({__proto__:null,AccepterRoleBindDept:T},Symbol.toStringTag,{value:"Module"}));class S extends n{}r(S,"NodeID","NodeID"),r(S,"SelectorModel","SelectorModel"),r(S,"SelectorP1","SelectorP1"),r(S,"SelectorP2","SelectorP2"),r(S,"SelectorP3","SelectorP3"),r(S,"SelectorP4","SelectorP4"),r(S,"FK_SQLTemplate","FK_SQLTemplate"),r(S,"IsAutoLoadEmps","IsAutoLoadEmps"),r(S,"IsSimpleSelector","IsSimpleSelector"),r(S,"IsEnableDeptRange","IsEnableDeptRange"),r(S,"IsEnableStaRange","IsEnableStaRange"),r(S,"Name","Name");class v extends A{constructor(e){super("TS.WF.SelecterFree"),e&&(this.NodeID=e)}get HisUAC(){const e=new m;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new h("WF_Node","自由选择(海选)");return e.AddTBIntPK(d.NodeID,"节点ID",!1),e.AddBoolean(S.IsAutoLoadEmps,!0,"是否自动加载上一次选择的人员？",!0,!0,!0),e.AddBoolean(S.IsSimpleSelector,!1,"是否单项选择(只能选择一个人)？",!0,!0,!0),e.AddBoolean(S.IsEnableDeptRange,!1,"是否启用部门搜索范围限定(对使用通用人员选择器有效)？",!0,!0,!0),e.AddBoolean(S.IsEnableStaRange,!1,"是否启用角色搜索范围限定(对使用通用人员选择器有效)？",!0,!0,!0),this._enMap=e,this._enMap}}const Tt=Object.freeze(Object.defineProperty({__proto__:null,SelecterAttr:S,SelecterFree:v},Symbol.toStringTag,{value:"Module"}));class u{}r(u,"Station",0),r(u,"Dept",1),r(u,"Emp",2),r(u,"SQL",3),r(u,"SQLTemplate",4),r(u,"GenerUserSelecter",5),r(u,"DeptAndStation",6),r(u,"Url",7),r(u,"AccepterOfDeptStationEmp",8),r(u,"AccepterOfDeptStationOfCurrentOper",9),r(u,"TeamOrgOnly",10),r(u,"TeamOnly",11),r(u,"TeamDeptOnly",12),r(u,"ByStationAI",13),r(u,"ByWebAPI",14),r(u,"ByMyDeptEmps",15);class z extends _{constructor(){super("GPE_SelectorModel");r(this,"SQLTemplate",`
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
   -  该SQL是需要返回No,Name两个列，分别是人员编号,人员名称，返回的数据必须按照顺序来。
   -  SQL语句支持ccbpm表达式, 比如：SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   -  比如：SELECT No,Name FROM Port_Emp WHERE FK_Dept='@MyFieldName' MyFieldName 可以是节点表单字段.
   -  如果通过api接口发起流程，可以传入系统参数 SELECT No,Name FROM Port_Emp WHERE FK_Dept='@MySysPara' .
   -  如何传入系统参数：请参考流程属性，流程二开，调用： Flow_SaveParas(workid, paras) 的方法.
   #### 总结表达式分为三类.
   - 登录信息:  @WebUser.No, @WebUser.DeptNo ，@WebUser.OrgNo
   - 节点表单字段: @MyFieldName.
   - 系统传来的参数:  通过调用API. 调用： Flow_SaveParas(workid, paras) 的方法.
  #### 其他.
   -  什么是ccbpm表达式，请百度：ccbpm 表达式。
   -  注意：1. 区分大小写。2. 顺序不能变化, No,Name 
`);this.PageTitle="可选人员范围"}Init(){this.entity=new K,this.KeyOfEn=S.SelectorModel,this.AddGroup("B","按组织结构限定范围"),this.AddEntity(u.Station,"按照角色",new b,this.ByStation),this.AddEntity(u.ByStationAI,"按角色智能计算",new b,this.ByStationAI),this.AddEntity(u.DeptAndStation,"按部门与角色的交集",new W,this.DeptAndStation),this.AddEntity(u.Dept,"按绑定的部门计算",new T,this.ByBindEmp),this.Blank(u.ByMyDeptEmps,"只能选择本部门人员",this.ByMyDeptEmps),this.AddEntity(u.Emp,"只能选择指定的人员",new L,this.Emp),this.AddGroup("C","按自定义SQL限定范围"),this.SingleTBSQL(u.SQL,"按SQL计算",n.DeliveryParas,this.BySQL),this.SingleDDLSQL(u.SQLTemplate,"按SQL模板计算",n.DeliveryParas,this.SQLTemplate,"SELECT No,Name FROM WF_SQLTemplate WHERE SQLType=5",!1)}AfterSave(t,s){if(t==s)throw new Error("Method not implemented.")}BtnClick(t,s,o){if(t==s||t===o)throw new Error("Method not implemented.")}}const Rt=Object.freeze(Object.defineProperty({__proto__:null,GPE_SelectorModel:z,SelectorModelEnum:u},Symbol.toStringTag,{value:"Module"}));class K extends A{constructor(e){super("TS.WF.SelecterFix"),e&&(this.NodeID=e)}get HisUAC(){const e=new m;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new h("WF_Node","人员选择器");return e.AddTBIntPK(d.NodeID,"节点ID",!0),e.AddTBInt(S.SelectorModel,0,"显示方式",!1,!1),e.AddBoolean(S.IsAutoLoadEmps,!0,"是否自动加载上一次选择的人员？",!0,!0,!0),e.AddBoolean(S.IsSimpleSelector,!1,"是否单项选择(只能选择一个人)？",!0,!0,!0),e.AddTBString(S.DeliveryParas,null,"参数",!1,!1,0,100,100,!1,null),e.AddRM_GPE(new z,"icon-drop"),this._enMap=e,this._enMap}}const Mt=Object.freeze(Object.defineProperty({__proto__:null,SelecterFix:K},Symbol.toStringTag,{value:"Module"}));class ie extends A{constructor(e){super("TS.WF.AccepterRoleBindSFTable"),e&&(this.NodeID=e)}get HisUAC(){const e=new m;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new h("WF_Node","绑定字典");return e.AddTBIntPK(d.NodeID,"节点ID"),e.AddTBString("DeliveryParas",null,"绑定字典(多参)",!0,!1,0,100,100,!0),e.SetPopList("DeliveryParas"," SELECT No,Name FROM Sys_SFTable WHERE CodeStruct=0 ",!1,"300px","500px","请选择字典","icon-people"),this._enMap=e,this._enMap}}const bt=Object.freeze(Object.defineProperty({__proto__:null,AccepterRoleBindSFTable:ie},Symbol.toStringTag,{value:"Module"}));class q extends _{constructor(){super("GPE_ARDeptModel");r(this,"Help0",`
  #### 说明
   - 提交人所有的岗位集合,与当前的岗位集合匹配.
    `);r(this,"Help1",`
    #### 说明
     - 提交人登录部门下的岗位集合.
  `);r(this,"Desc1",`
  #### 说明
   - 指定节点的处理人作为本步骤的身份.
   - 需要选择一个节点ID.
  #### 流程图
  ![输入图片说明](/resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingFlow1.png "屏幕截图")
  #### 配置图
  ![输入图片说明](/resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingPeizhi1.png "屏幕截图")
      `);r(this,"Desc2",`
  #### 说明
  - 选择的字段存储的是作为人员身份(该字段里存储的是账号)
  - 指定节点表单的字段作为本步骤的本步骤的身份.
  - 需要选择一个节点ID.
  #### 流程图
  ![输入图片说明](/resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingFlow2.png "屏幕截图")
  #### 表单图
  ![输入图片说明](/resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingBiaodan2.png "屏幕截图")
  #### 配置图
  ![输入图片说明](/resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingPeizhi2.png "屏幕截图")
      `);this.PageTitle="部门集合范围"}Init(){return p(this,null,function*(){this.entity=new J,this.KeyOfEn="ARDeptModel";const t=new B(this.PKVal);yield t.Retrieve();const s=t.FK_Flow;this.AddGroup("A","按发送节点发送人计算"),this.Blank("0","(上一节点)发送人所有的部门",this.Help0),this.Blank("1","(上一节点)发送人登录部门",this.Help1),this.Blank("2","(上一节点)发送人使用部门",this.HelpUn),this.Blank("3","(开始节点)发起人使用部门",this.HelpUn),this.AddGroup("B","按指定节点提交人计算");const o=`SELECT NodeID No,CONCAT(NodeID,'_',Name) as Name FROM WF_Node WHERE FK_Flow='${s}' `;this.SelectItemsByList("10","指定节点提交人的使用部门",this.HelpUn,!1,o,"ARDeptPara",""),this.SelectItemsByList("11","指定节点提交人的所有部门",this.HelpUn,!1,o,"ARDeptPara",""),this.SelectItemsByList("12","指定节点提交人的主部门",this.HelpUn,!1,o,"ARDeptPara",""),this.AddGroup("C","按表单字段计算");const l="ND"+parseInt(s)+"Rpt",D=c.SQLOfMapAttrsGener(l);this.SelectItemsByList("20","字段(参数)值是人员编号-主部门",this.HelpUn,!1,D,"ARDeptPara",""),this.SelectItemsByList("21","字段(参数)值是人员编号-所有部门",this.HelpUn,!1,D,"ARDeptPara",""),this.SelectItemsByList("22","字段(参数)值是部门编号",this.HelpUn,!1,D,"ARDeptPara",""),this.SingleTB("23","系统参数值是部门编号","ARDeptPara",this.HelpUn,"请输入系统参数")})}AfterSave(t,s){if(t==s)throw new Error("Method not implemented.")}BtnClick(t,s,o){if(t==s||t===o)throw new Error("Method not implemented.")}}const Lt=Object.freeze(Object.defineProperty({__proto__:null,GPE_ARDeptModel:q},Symbol.toStringTag,{value:"Module"}));class J extends A{constructor(e){super("TS.WF.ARBindStationSpecDept"),e&&(this.NodeID=e)}get HisUAC(){const e=new m;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new h("WF_Node","按指定的部门集合与设置的角色交集计算");return e.AddTBIntPK(d.NodeID,"节点ID"),e.AddTBString("ARDeptModel",null,"部门规则",!1,!1,0,100,100,!0),e.AddTBString("ARDeptPara",null,"参数",!1,!1,0,100,100,!0),e.AddTBString("NodeStations",null,"角色",!0,!1,0,100,100,!0),e.SetPopGroupList("NodeStations",c.srcStationTypes,c.srcStations,!0,"300px","500px","选择角色","icon-people","1"),e.AddDDLSysEnum("DGModel56",0,"递归模式",!0,!0,"DGModel56","@0=递归并累加@1=递归不累加@2=不递归",`
    #### 帮助
    - 指定的部门集合递归模式.
    - 0=递归并累加,递归到根节点,并把找到的人累加起来.
    - 1=递归不累加,向根节点递归,如果找到人,就不在递归了.
    - 2=不递归, 仅仅按照指定的部门寻找.
    `,!0),e.AddTBString("ARDeptPara",null,"参数",!1,!1,0,100,100,!0),e.AddTBAtParas(4e3),e.ParaFields=",ARDeptModel,ARDeptPara,DGModel56,",e.AddRM_GPE(new q,"icon-drop"),this._enMap=e,this._enMap}afterUpdate(){return p(this,null,function*(){return yield new R().Delete("FK_Node",this.NodeID),typeof this.NodeStations!="string"||this.NodeStations.split(",").forEach(s=>p(this,null,function*(){const o=new M;o.FK_Node=this.NodeID,o.FK_Station=s,o.MyPK=this.NodeID+"_"+s,yield o.Insert()})),Promise.resolve(!0)})}}const Wt=Object.freeze(Object.defineProperty({__proto__:null,ARBindStationSpecDept:J},Symbol.toStringTag,{value:"Module"}));class $ extends A{constructor(e){super("TS.WF.ARBindStationSpecSta"),e&&(this.NodeID=e)}get HisUAC(){const e=new m;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new h("WF_Node","按指定的岗位集合与设置的部门交集计算");return e.AddTBIntPK(d.NodeID,"节点ID"),e.AddTBString("ARStaModel",null,"部门规则",!1,!1,0,100,100,!0),e.AddTBString("ARStaPara",null,"参数",!1,!1,0,100,100,!0),e.AddTBString("NodeDepts",null,"部门",!0,!1,0,500,100,!0),e.SetPopTree("NodeDepts",c.srcDepts,c.srcDeptRoot,!0,"300px","500px","选择部门","icon-people"),e.AddTBAtParas(4e3),e.ParaFields=",ARStaModel,ARStaPara,",e.AddRM_GPE(new V,"icon-drop"),this._enMap=e,this._enMap}afterUpdate(){return p(this,null,function*(){return yield new j().Delete("FK_Node",this.NodeID),this.NodeDepts.split(",").forEach(s=>p(this,null,function*(){const o=new Q;o.FK_Node=this.NodeID,o.FK_Dept=s,o.MyPK=this.NodeID+"_"+s,yield o.Insert()})),Promise.resolve(!0)})}}const Kt=Object.freeze(Object.defineProperty({__proto__:null,ARBindStationSpecSta:$},Symbol.toStringTag,{value:"Module"}));class V extends _{constructor(){super("GPE_ARStaModel");r(this,"Help0",`
  #### 说明
   - 提交人所有的岗位集合,与当前的岗位集合匹配.
    `);r(this,"Help1",`
    #### 说明
     - 提交人登录部门下的岗位集合.
  `);r(this,"Desc1",`
  #### 说明
   - 指定节点的处理人作为本步骤的身份.
   - 需要选择一个节点ID.
  #### 流程图
  ![输入图片说明](/resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingFlow1.png "屏幕截图")
  #### 配置图
  ![输入图片说明](/resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingPeizhi1.png "屏幕截图")
      `);r(this,"Desc2",`
  #### 说明
  - 选择的字段存储的是作为人员身份(该字段里存储的是账号)
  - 指定节点表单的字段作为本步骤的本步骤的身份.
  - 需要选择一个节点ID.
  #### 流程图
  ![输入图片说明](/resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingFlow2.png "屏幕截图")
  #### 表单图
  ![输入图片说明](/resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingBiaodan2.png "屏幕截图")
  #### 配置图
  ![输入图片说明](/resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingPeizhi2.png "屏幕截图")
      `);this.PageTitle="角色集合范围"}Init(){return p(this,null,function*(){this.entity=new $,this.KeyOfEn="ARStaModel";const t=new B(this.PKVal);yield t.Retrieve();const s=t.FK_Flow;this.AddGroup("A","按发送节点发送人计算"),this.Blank("0","发送人所有的角色",this.Help0),this.Blank("1","发送人使用的角色",this.Help1),this.AddGroup("B","按指定节点提交人计算");const o=`SELECT NodeID No,Name FROM WF_Node WHERE FK_Flow='${s}' `;this.SelectItemsByList("10","指定节点提交人的使用角色",this.HelpUn,!1,o,"ARStaPara",""),this.SelectItemsByList("11","指定节点提交人的所有角色",this.HelpUn,!1,o,"ARStaPara",""),this.AddGroup("C","按表单字段计算");const l="ND"+parseInt(s)+"Rpt",D=c.SQLOfMapAttrsGener(l);this.SelectItemsByList("20","字段(参数)值是人员编号-所有角色",this.HelpUn,!1,D,"ARStaPara",""),this.SelectItemsByList("21","字段(参数)值是角色编号",this.HelpUn,!1,D,"ARStaPara","")})}AfterSave(t,s){if(t==s)throw new Error("Method not implemented.")}BtnClick(t,s,o){if(t==s||t===o)throw new Error("Method not implemented.")}}const Ot=Object.freeze(Object.defineProperty({__proto__:null,GPE_ARStaModel:V},Symbol.toStringTag,{value:"Module"}));class G extends A{constructor(e){super("TS.WF.ARStation"),e&&(this.NodeID=e)}get HisUAC(){const e=new m;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new h("WF_Node","绑定角色");return e.AddTBIntPK(d.NodeID,"节点ID"),e.AddTBString("NodeStations",null,"角色",!0,!1,0,100,100,!0),e.SetPopGroupList("NodeStations",c.srcStationTypes,c.srcStations,!0,"300px","500px","选择角色","icon-people","1"),e.AddRM_GPE(new k,"icon-drop"),this._enMap=e,this._enMap}afterUpdate(){return p(this,null,function*(){return yield new R().Delete("FK_Node",this.NodeID),typeof this.NodeStations!="string"||this.NodeStations.split(",").forEach(s=>p(this,null,function*(){const o=new M;o.FK_Node=this.NodeID,o.FK_Station=s,o.MyPK=this.NodeID+"_"+s,yield o.Insert()})),Promise.resolve(!0)})}}const Ut=Object.freeze(Object.defineProperty({__proto__:null,ARStation:G},Symbol.toStringTag,{value:"Module"}));class ae extends A{constructor(e){super("TS.WF.AccepterRoleMLeader"),e&&(this.NodeID=e)}get HisUAC(){const e=new m;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new h("WF_Node","连续多级主管");return e.AddTBIntPK(d.NodeID,"节点ID"),e.AddTBString("NodeStations",null,"角色",!0,!1,0,100,100,!0),e.SetPopGroupList("NodeStations",c.srcStationTypes,c.srcStations,!0,"300px","500px","选择角色","icon-people","1"),e.AddBoolean("JiBieModel",!1,"同时不超过发起人向上的",!0,!0),e.AddTBInt("JiBieLevel",0,"级别",!0,!1),e.AddBoolean("CutEnderEmp",!1,"去尾部(去掉最后一个接收人).",!0,!0),e.AddDDLSysEnum("LeaderType",1,"判断领导类型",!0,!0,"LeaderType","@0=智能岗位判断@1=仅按部门领导@2=仅按人员直属领导",null,!1),e.SetHelperAlert("CutEnderEmp","是指不包含选择岗位的人员，长沙律所的需求:到主任岗位，但是要去掉主任."),e.AddTBAtParas(4e3),e.ParaFields=",JiBieModel,JiBieLevel,LeaderType,",this._enMap=e,this._enMap}afterUpdate(){return p(this,null,function*(){return yield new R().Delete("FK_Node",this.NodeID),typeof this.NodeStations!="string"||this.NodeStations.split(",").forEach(s=>p(this,null,function*(){const o=new M;o.FK_Node=this.NodeID,o.FK_Station=s,o.MyPK=this.NodeID+"_"+s,yield o.Insert()})),Promise.resolve(!0)})}}const vt=Object.freeze(Object.defineProperty({__proto__:null,AccepterRoleMLeader:ae},Symbol.toStringTag,{value:"Module"}));class de extends A{constructor(e){super("TS.WF.ARWebAPI"),e&&(this.NodeID=e)}get HisUAC(){const e=new m;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new h("WF_Node","绑定WebAPI");return e.AddTBIntPK(d.NodeID,"节点ID"),e.AddTBString("NodeWebAPI",null,"WebAPI",!0,!1,0,100,100,!0),e.SetPopList("NodeWebAPI","SELECT No,Name From Sys_SFTable WHERE DBSrcType='WebAPI'",!1,"300px","500px","选择WebAPI字典","icon-people"),e.AddTBAtParas(4e3),e.ParaFields=",NodeWebAPI,",this._enMap=e,this._enMap}}const Gt=Object.freeze(Object.defineProperty({__proto__:null,ARWebAPI:de},Symbol.toStringTag,{value:"Module"}));class le extends A{constructor(e){super("TS.WF.RouteAttr2Emp"),e&&(this.NodeID=e)}get HisUAC(){const e=new m;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new h("WF_Node","");return e.AddTBIntPK(d.NodeID,"节点ID"),e.AddTBString("RouteAttr2Emp",null,"字段名称",!0,!1,0,100,100,!0),e.AddTBStringDoc("DeliveryParas",null,"配置",!0,!1,!0),e.AddTBAtParas(4e3),e.ParaFields=",RouteAttr2Emp,",this._enMap=e,this._enMap}afterUpdate(){return p(this,null,function*(){return Promise.resolve(!0)})}}const xt=Object.freeze(Object.defineProperty({__proto__:null,RouteAttr2Emp:le},Symbol.toStringTag,{value:"Module"}));class pe extends _{constructor(){super("GPE_AccepterRole");r(this,"Starter_Station",`
  #### 帮助
  - 角色下的人员集合可以发起.
  `);r(this,"Starter_Dept",`
  #### 帮助
  - 部门下的人员集合的交集可以发起.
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
  - ![输入图片说明](/resource/WF/Admin/AttrNode/AccepterRole/Img/StartGuest.png "屏幕截图")
  - 外部用户也有待办、在途、发起、流程操作，接口与内部用户不同.
  #### 外部用户发起流程的API接口.
  - BP.WF.Dev2InterfaceGuest.*.* 
  - ![输入图片说明](/resource/WF/Admin/AttrNode/AccepterRole/Img/StarterDev2.png "屏幕截图.png")

  `);r(this,"Starter_AnyOne",`
  #### 帮助
  - 流程发起人也称为流程的启动权限.
  - 默认为：所有的人都可发起,启动改流程的权限不限制.
  #### 其他
  - 有一些流程不想被出现在发起流程的列表里，比如：子流程不能被单独调用，就在流程属性里是否可以独立启动.
  - 不可以独立启动，就算有发起权限也不能显示在发起流程的列表里.
  #### 发起流程列表
  - 一个人进入系统后，可以发起的流程列表是可以通过接口调用的.
  #### 效果图
  - ![输入图片说明](/resource/WF/Admin/AttrNode/AccepterRole/Img/StarterAnyOne.png "屏幕截图.png")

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
    `);r(this,"ByStationOnly",`
  #### 帮助

   - 当前节点绑定角色的集合下面的人员集合作为接受人。
   - 比如：一个省级的公安系统应用里，当前节点绑定派出所所长角色, 如果仅按照角色计算，就会投递到全省的所有派出所所长。
   - 如果按照角色智能计算，就会投递到该警察所在部门的派出所所长。
   #### 其他
   - 全局的按照角色寻找接收人，不考虑部门的维度。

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
   
   - ![输入图片说明](/resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingFlow3.png "屏幕截图")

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
   #### 其他
   - 复杂的，常用的sql,可以使用 '按设置的SQLTempate获取接受人计算' .
      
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
  #### 帮助

   - A节点发送到B节点，如果B节点的接受人规则是由A来选择的,这样的行为类似于发送邮件模式，就是我选择谁就发送给谁.
   - 这种模式是有上一个节点的发送人主观判断的，而非自动计算。
   - 海选:就是可以选择任何人,如下图，可以在文本框里搜索。
  #### 通用的人员选择器效果图
 - ![输入图片说明](/resource/WF/Admin/AttrNode/AccepterRole/Img/BySelected.png "屏幕截图.png")
      
`);r(this,"BySelectedFix",`
  #### 帮助
   - A节点发送到B节点，如果B节点的接受人规则是由A来选择的,这样的行为类似于发送邮件模式，就是我选择谁就发送给谁.
   - 这种模式是有上一个节点的发送人主观判断的，而非自动计算。
   - 固定范围的选择:就是需要设置选择人的范围，比如：按照SQL,部门，人员设定仅仅选择副局长，副部长.
  #### 固定范围人员选择器效果图
  - ![输入图片说明](/resource/WF/Admin/AttrNode/AccepterRole/Img/BySelectedFix.png "屏幕截图.png")
      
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
      
`);r(this,"ByPreviousNodeFormEmpsField",`
  #### 帮助
   - 在设计节点表单的时，增加一个人员信息字段。该字段的内容做为本节点的接收人.
  #### 运行图
  -  ![输入图片说明](/resource/WF/Admin/AttrNode/AccepterRole/Img/EmpsField.png "屏幕截图.png")
      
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
  -  ![输入图片说明](/resource/WF/Admin/AttrNode/AccepterRole/Img/ByFromEmpToEmp.png "屏幕截图.png")

      
`);this.PageTitle="接收人规则"}Init(){return p(this,null,function*(){this.entity=new B,this.KeyOfEn=n.DeliveryWay,this.Icon="icon-user-following",this.entity.setPKVal(this.PKVal),yield this.entity.Retrieve();const t=this.PKVal;if(!t||typeof t!="string")throw new Error("初始化失败，未获取到主键");if(t.endsWith("01")){this.PageTitle="发起人规则",this.AddGroup("A","流程发起人设置"),this.Blank(i.BySelected,"所有人都可以发起(默认)",this.Starter_AnyOne),this.AddEntity(i.ByStation,"绑定角色计算",new G,this.Starter_Station),this.AddEntity(i.ByBindEmp,"按绑定人员计算",new L,this.Starter_Emps),this.AddEntity(i.ByDept,"按绑定部门计算",new T,this.Starter_Dept),this.AddEntity(i.ByDeptAndStation,"按绑定的角色与部门交集计算",new W,this.Starter_DeptAndStation),this.Blank(i.ByGuest,"仅外部用户可发起",this.Starter_Guests);return}this.Btns=[{pageNo:i.ByStation.toString(),list:["身份规则"]},{pageNo:i.ByMLeader0.toString(),list:["身份规则"]},{pageNo:i.ByStationSpecDepts.toString(),list:["部门范围规则"]},{pageNo:i.ByStationSpecDepts.toString(),list:["部门范围规则"]},{pageNo:i.ByDeptLeader.toString(),list:["部门范围规则"]},{pageNo:i.ByDeptSpecer.toString(),list:["部门范围规则"]},{pageNo:i.BySelected_2.toString(),list:["设置范围"]}],this.AddGroup("A","按组织结构绑定"),this.AddEntity(i.ByStation,"按角色智能计算",new b,this.ByStation),this.AddEntity(i.ByStationOnly,"仅按绑定的角色计算",new G,this.ByStationOnly),this.AddEntity(i.ByBindEmp,"按绑定的人员计算",new L,this.ByBindEmp),this.AddEntity(i.ByDeptAndStation,"按绑定的角色与部门交集计算",new W,this.ByDeptAndStation),this.SingleTB(i.BySpecNodeEmpStation,"按指定节点的人员角色计算",n.DeliveryParas,this.BySpecNodeEmp,"请输入节点ID"),this.AddEntity(i.BySetDeptAsSubthread,"按绑定部门计算，该部门一人处理标识该工作结束(子线程)",new T,this.BySetDeptAsSubthread),this.AddEntity(i.FindSpecDeptEmps,"找本部门范围内的角色集合里面的人员",new T,this.FindSpecDeptEmps),this.Blank(i.ByDeptLeader,"找部门的领导(主管,负责人,Port_Dept.Leader)",this.ByDeptLeader),this.Blank(i.ByDeptSpecer,"找部门的分管领导(Port_Dept.Specer)",this.ByDeptSpecer);const s="SELECT NodeID as No, Name FROM WF_Node WHERE FK_Flow='@FK_Flow'";this.SingleDDLSQL(i.ByEmpLeader,"找指定节点的人员直属领导(主管,负责人,Port_Emp.Leader)","DeliveryParas",this.ByEmpLeader,s,!0),this.AddEntity(i.ByDept,"按绑定的部门计算",new T,this.ByDept),this.AddEntity(i.ByStationSpecDepts,"按指定的部门集合规则与绑定的角色交集计算",new J,this.ByStationSpecDepts),this.AddEntity(i.ByStationSpecStas,"按指定的角色集合规则与绑定的部门交集计算",new $,this.HelpUn),this.AddGroup("Y","连续多级主管"),this.AddEntity(i.ByMLeader0,"指定角色模式",new ae,""),this.SingleTB(i.ByMLeader1,"指定通讯录模式","DeliveryParas",this.HelpUn,"请输入级别",Ie.AppInt),this.AddGroup("B","按上一个节点的处理人身份"),this.Blank(i.BySenderParentDeptLeader,"发送人上级部门的负责人",this.ByDeptLeader),this.Blank(i.BySenderParentDeptStations,"发送人上级部门角色下的人员(需绑定角色)",this.ByDeptLeader),this.AddGroup("C","按指定节点处理人"),this.Blank(i.ByStarter,"与开始节点处理人相同",this.ByStarter),this.Blank(i.ByPreviousNodeEmp,"与上一节点处理人相同",this.ByPreviousNodeEmp),this.SingleDDLSQL(i.BySpecNodeEmp,"与指定节点处理人相同","DeliveryParas",this.BySpecNodeEmp,s,!0),this.AddGroup("D","按自定义SQL查询"),this.SingleTBSQL(i.BySQL,"按设置的SQL获取接受人计算",n.DeliveryParas,this.BySQL),this.SingleTBSQL(i.BySQLAsSubThreadEmpsAndData,"按SQL确定子线程接受人与数据源",n.DeliveryParas,this.BySQLAsSubThreadEmpsAndData),this.AddEntity(i.BySFTable,"绑定字典(多参数)",new ie,this.BySQL),this.AddEntity(i.ByAPIUrl,"按照WebAPI计算",new de,this.ByAPIUrl),Be.CustomNo=="CCFlow"&&(this.AddEntity(i.ZhieJieShangJi601,"直接上级",new x,this.ByStationOnly),this.AddEntity(i.ZhieJieShangJi602,"直接上2级",new x,this.ByStationOnly)),this.AddGroup("E","使用人员选择器-主观选择"),this.AddEntity(i.BySelected,"自由选择(海选)",new v,this.BySelected),this.AddEntity(i.BySelected_2,"固定范围选择",new K,this.BySelectedFix),this.SingleTB(i.BySelfUrl,"自定义人员选择器",n.DeliveryParas,this.BySelfUrl,"请输入自定义的url"),this.AddGroup("F","使用人员选择器-预先选择"),this.AddEntity(i.PreplaceWokerFree,"自由选择(海选)",new v,this.BySelected),this.AddEntity(i.PreplaceWokerFix,"固定范围选择",new K,this.BySelectedFix),this.AddGroup("G","节点表单字段");const l=`SELECT KeyOfEn as No, Name FROM Sys_MapAttr WHERE FK_MapData='${"ND"+Number.parseInt(this.GetRequestVal("FlowNo"))+"Rpt"}'
     AND KeyOfEn Not IN ('AtPara','OID','RDT','GUID','Title','Rec','CDT')`;this.SingleDDLSQL(i.ByPreviousNodeFormEmpsField,"主表人员编号字段","DeliveryParas",this.ByPreviousNodeFormEmpsField,l,!0),this.SingleDDLSQL(i.ByPreviousNodeFormEmpsFrmDtl,"从表里的人员编号字段","DeliveryParas",this.ByPreviousNodeFormEmpsField,l,!0),this.SingleDDLSQL(i.ByPreviousNodeFormDepts,"字段是部门编号(按部门的领导计算)","DeliveryParas",this.ByPreviousNodeFormEmpsField,l,!0),this.SingleDDLSQL(i.ByPreviousNodeFormStationsAI,"字段是角色编号(按角色智能计算)","DeliveryParas",this.ByPreviousNodeFormEmpsField,l,!0),this.SingleDDLSQL(i.ByPreviousNodeFormStationsOnly,"字段是角色编号(仅按角色计算)","DeliveryParas",this.ByPreviousNodeFormEmpsField,l,!0),this.SingleDDLSQL(i.ByPreviousNodeFormEmpsTeam,"字段是权限组","DeliveryParas",this.ByPreviousNodeFormEmpsField,l,!0),this.SingleDDLSQL(i.ByDtlAsSubThreadEmps,"由上一节点的明细表来决定子线程的接受人","DeliveryParas",this.ByDtlAsSubThreadEmps,l,!0),this.AddGroup("W","路由配置"),this.SingleTextArea(i.ByFromEmpToEmp,"人员路由列表",n.DeliveryParas,"请阅读帮助规则输入参数",this.ByFromEmpToEmp),this.SingleTextArea(i.ByFromDeptToEmp,"部门路由列表",n.DeliveryParas,"请阅读帮助规则输入参数",this.ByFromEmpToEmp),this.AddEntity(i.ByFromAttrToEmp,"字段路由列表",new le,this.BySelectedFix),this.AddGroup("Z","其它方式"),this.Blank(i.ByFEE,"由FEE来决定",this.ByFEE)})}AfterSave(t,s){if(t==s)throw new Error("Method not implemented.")}BtnClick(t,s,o){return p(this,null,function*(){if(o==="身份规则"){const l=w.UrlGPE(new k,this.PKVal);return new E(g.OpenUrlByDrawer75,l)}if(o==="部门范围规则"){const l=w.UrlGPE(new q,this.PKVal);return new E(g.OpenUrlByDrawer75,l)}if(o==="角色范围规则"){const l=w.UrlGPE(new V,this.PKVal);return new E(g.OpenUrlByDrawer75,l)}if(o==="设置范围"){const l=w.UrlGPE(new z,this.PKVal);return new E(g.OpenUrlByDrawer75,l)}if(t==i.ByAPIUrl.toString()&&o=="设置WebApi"){const l=this.PKVal,D="AR"+l,F=new Te;if(yield F.Init(),F.setPKVal(D),F.MyPK=D,(yield F.RetrieveFromDBSources())==0){const y=new B;y.NodeID=l,yield y.RetrieveFromDBSources(),F.NodeID=l,F.FlowNo=y.FK_Flow,F.MyPK=D,yield F.Insert()}const P=w.UrlEn(F.classID,D);return new E(g.OpenUrlByDrawer75,P)}if(t==s||t===o)throw new Error("Method not implemented.")})}}const Ct=Object.freeze(Object.defineProperty({__proto__:null,GPE_AccepterRole:pe},Symbol.toStringTag,{value:"Module"}));class I{}r(I,"BatchCheckNoteModel","BatchCheckNoteModel"),r(I,"BatchCheckListCount","BatchCheckListCount"),r(I,"BatchFields","BatchFields"),r(I,"EditFields","EditFields");class ce extends A{constructor(t){super("TS.WF.GPENodeBatchRole1");r(this,"ShowRows",`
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
    `);t&&(this.NodeID=t)}get HisUAC(){const t=new m;return t.IsDelete=!1,t.IsUpdate=!0,t.IsInsert=!1,t}get EnMap(){const t=new h("WF_Node","审核组件模式");return t.AddTBIntPK(d.NodeID,"节点ID"),t.AddTBString(d.Name,null,"名称",!0,!1,0,100,10),t.AddTBString(d.FK_Flow,null,"FK_Flow",!1,!1,0,100,10),t.AddDDLSysEnum(I.BatchCheckNoteModel,0,"填写意见格式",!0,!0,"BatchCheckNoteModel","@0=选择的多条记录一个意见框@1=每个记录后面都有一个意见框@2=无意见",null,!0),t.AddTBInt(I.BatchCheckListCount,12,"显示行数",!0,!1,!1,this.ShowRows),t.AddTBString(I.BatchFields,null,"显示的字段",!0,!1,0,300,10,!0,this.Note1),t.AddTBString(I.EditFields,null,"可编辑的字段",!0,!1,0,300,10,!0,this.Note2),t.AddTBAtParas(),t.ParaFields=",BatchCheckNoteModel,BatchCheckListCount,BatchFields,EditFields,",this._enMap=t,this._enMap}}const Ht=Object.freeze(Object.defineProperty({__proto__:null,GPENodeBatchRole1:ce,GPENodeBatchRoleAttr:I},Symbol.toStringTag,{value:"Module"}));class ue extends A{constructor(e){super("TS.WF.GPENodeBatchRole2"),e&&(this.NodeID=e)}get HisUAC(){const e=new m;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new h("WF_Node","审核字段分组模式");return e.AddTBIntPK(d.NodeID,"节点ID"),e.AddTBString(d.Name,null,"节点名",!0,!0,0,300,10,!0),e.AddDDLSysEnum("BatchCheckNoteModel",0,"填写意见格式",!0,!0,"BatchCheckNoteModel","@0=选择的多条记录一个意见框@1=每个记录后面都有一个意见框@2=无意见"),e.AddTBInt("BatchCheckListCount",0,"显示行数",!0,!1),e.AddTBString("BatchCheckNoteField",null,"设置分组字段",!0,!1,0,300,10,!0),e.AddTBString("BatchFields",null,"显示的字段",!0,!1,0,300,10,!0),e.AddTBString("EditFields",null,"可编辑的字段",!0,!1,0,300,10,!0),e.AddTBAtParas(),e.ParaFields=",BatchCheckNoteModel,BatchCheckListCount,BatchFields,EditFields,BatchCheckNoteField,",this._enMap=e,this._enMap}}const kt=Object.freeze(Object.defineProperty({__proto__:null,GPENodeBatchRole2:ue},Symbol.toStringTag,{value:"Module"}));class Se extends _{constructor(){super("GPE_BatchRole");r(this,"Desc0",`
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
  
  ![输入图片说明](/resource/WF/Admin/AttrNode/BatchRole/Img/NodeBatchRole.png "屏幕截图.png")

  #### 流程案例图
  - 减刑假释流程
  ![输入图片说明](/resource/WF/Admin/AttrNode/BatchRole/Img/NodeBatchRoleFlow.png "屏幕截图.png")
  - 批次减刑流程
  ![输入图片说明](/resource/WF/Admin/AttrNode/BatchRole/Img/NodeBatchRoleFlow1.png "屏幕截图.png")

  
  #### 配置说明

  ![输入图片说明](/resource/WF/Admin/AttrNode/BatchRole/Img/NodeBatchRoleFlow2.png "屏幕截图.png")

 `);r(this,"Desc2",`
  #### 帮助
  - 对于节点表单有效.
  - 建议使用审核组件.
  #### 其它 
  - 该功能在2022.10以后的版本取消了.
  `);this.PageTitle="批量审核"}Init(){this.entity=new B,this.KeyOfEn=n.BatchRole,this.AddGroup("A","节点表单批处理"),this.Blank("0","不使用批处理",this.Desc0),this.AddEntity("1","审核组件模式批处理",new ce,this.Desc1),this.AddEntity("2","字段分组模式批处理",new ue,this.Desc2)}AfterSave(t,s){if(t==s)throw new Error("Method not implemented.")}BtnClick(t,s,o){if(t==s||t===o)throw new Error("Method not implemented.")}}const jt=Object.freeze(Object.defineProperty({__proto__:null,GPE_BatchRole:Se},Symbol.toStringTag,{value:"Module"}));class me extends A{get NodeFrmID(){return this.GetValStringByKey("NodeFrmID")}constructor(e){super("TS.WF.EvaluationRole1"),e&&(this.NodeID=e)}get HisUAC(){const e=new m;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new h("WF_Node","固定时效考核");return e.GroupBarShowModel=1,e.AddGroupAttr("基本设置"),e.AddTBIntPK(d.NodeID,"节点ID"),e.AddTBString(d.Name,null,"名称",!0,!1,0,50,200),e.AddDDLSysEnum("CHWayOfTimeRole",0,"时间计算方式",!0,!1,"CHWayOfTimeRole","@0=按设置计算@1=按表单的字段计算"),e.AddGroupAttr("按设置计算"),e.AddTBInt("TimeLimit",1,"天数",!0,!1),e.AddTBInt("TimeLimitHH",0,"小时",!0,!1),e.AddTBInt("TimeLimitMM",0,"分钟",!0,!1),e.AddTBAtParas(),e.ParaFields=",CHWayOfTimeRole,TimeLimit,TimeLimitHH,TimeLimitMM,",this._enMap=e,this._enMap}beforeUpdateInsertAction(){return p(this,null,function*(){return this.CHWayOfTimeRole=0,!0})}}const Qt=Object.freeze(Object.defineProperty({__proto__:null,EvaluationRole1:me},Symbol.toStringTag,{value:"Module"}));class he extends A{constructor(e){super("TS.WF.EvaluationRole4"),e&&(this.NodeID=e)}get HisUAC(){const e=new m;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new h("WF_Node","指定字段的时间考核");return e.AddGroupAttr("基本设置"),e.AddTBIntPK(d.NodeID,"节点ID"),e.AddTBString(d.Name,null,"名称",!0,!1,0,50,200),e.AddDDLSysEnum("CHWayOfTimeRole",1,"时间计算方式",!0,!1,"CHWayOfTimeRole","@0=按设置计算@1=按表单的字段计算"),e.AddGroupAttr("按表单的字段计算"),e.AddDDLSQL("CHWayOfTimeRoleField",null,"选字段(对表单字段有效)","SELECT KeyOfEn as No, Name FROM Sys_MapAttr WHERE FK_MapData ='ND@NodeID' AND MyDataType IN (7,8) ",!0),e.AddTBAtParas(),e.ParaFields=",CHWayOfTimeRole,CHWayOfTimeRoleField,",e.AddRM_UrlRightFrameOpen("设置工作日","/src/","高级设置"),this._enMap=e,this._enMap}beforeUpdateInsertAction(){return p(this,null,function*(){return this.CHWayOfTimeRole=1,!0})}}const zt=Object.freeze(Object.defineProperty({__proto__:null,EvaluationRole4:he},Symbol.toStringTag,{value:"Module"}));class Ae extends _{constructor(){super("GPE_EvaluationRole");r(this,"Desc0",`
    
  #### 帮助
   - 默认为不考核，当前节点不设置任何形式的考核。
   #### 其它
   - ccbpm把考核分为:时效考核、工作量考核、质量考核三种类型.
   - 时效考核,就是按照指定时间范围内考核,比如:一件工作需要3天完成.
   - 工作量考核:就类似于计件工资.
   - 质量考核:就是工作处理的内容完成的结果由下一步的工作人员(领导)进行打分考核.
   ##### 质量考核存储表
   - 质量考核的数据存储在 WF_CHEval 表里.  
   ![输入图片说明](/resource/WF/Admin/AttrNode/EvaluationRole/Img/WF_CH.png "屏幕截图")
   #### 时效考核存储表.
   ![输入图片说明](/resource/WF/Admin/AttrNode/EvaluationRole/Img/WF_CH.png "屏幕截图")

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
   `);this.PageTitle="考核规则"}Init(){this.entity=new B,this.KeyOfEn="CHWay",this.AddGroup("A","考核规则"),this.Blank("0","不考核",this.Desc0),this.AddEntity("1","按照固定时效考核",new me,this.Desc1),this.AddEntity("4","按照指定字段的时效考核",new he,this.Desc1),this.Blank("2","按工作量考核",this.Desc2),this.Blank("3","按工作质量考核",this.Desc3)}AfterSave(t,s){if(t==s)throw new Error("Method not implemented.")}BtnClick(t,s,o){if(t==s||t===o)throw new Error("Method not implemented.")}}const qt=Object.freeze(Object.defineProperty({__proto__:null,GPE_EvaluationRole:Ae},Symbol.toStringTag,{value:"Module"}));class De extends A{constructor(e){super("TS.AttrNode.Sln5"),e&&(this.NodeID=e)}get HisUAC(){const e=new m;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new h("WF_Node","多表单");e.AddTBIntPK(d.NodeID,"节点ID"),e.AddTBString(d.Name,null,"名称",!0,!0,0,50,200),e.AddTBInt("FrmSummaryFieldRole",0,"摘要字段规则",!1,!1),e.AddTBString("FrmSummaryFields",null,"摘要字段s",!1,!1,0,50,200),e.AddTBString("FrmSummaryNames",null,"字段名称",!1,!1,0,50,200),e.AddDDLSysEnum("SheetTreeModel",0,"展示方式设置",!0,!0,"SheetTreeModel","@0=表单树@1=为1个表单的时候,按绑定表单库的表单计算@2=Tab标签页","工作处理器的展现方式.",!1),e.ParaFields=",FrmSummaryFieldRole,FrmSummaryFields,SheetTreeModel,",e.AddTBAtParas(),e.AddGroupMethod("绑定多表单"),e.AddRM_DtlSearch("绑定表单",new Oe,Z.FK_Node,"","","FK_Frm,FrmSln,WhoIsPK,FrmNameShow,FrmEnableRole","icon-drop",!0,""),e.AddRM_DtlBatch("批量修改",new Ue,Z.FK_Node,"","","icon-drop","");const o=new H;return o.Title="设置所有节点都采用此方案",o.Warning="您确定要执行,设置该流程所有节点都采用此方案吗?",o.ClassMethod="DoSetIt",o.RefMethodType=C.FuncToolbar,e.AddRefMethod(o),this._enMap=e,this._enMap}DoFrmAttr(){return this.NodeFrmID==""||this.NodeFrmID==null?"err@错误,请先设置表单ID.":new E(g.GoToUrl,w.UrlEn("TS.AttrNode.FrmNodeExt",this.NodeID+"_"+this.NodeFrmID))}DoSetIt(){return p(this,null,function*(){const e=new re("BP.WF.HttpHandler.WF_Admin_AttrNode_FrmSln");return e.AddPara("FK_Node",this.NodeID),yield e.DoMethodReturnString("RefOneFrmTree_SetAllNodeFrmUseThisSln")})}}const Jt=Object.freeze(Object.defineProperty({__proto__:null,Sln5:De},Symbol.toStringTag,{value:"Module"}));class Fe extends _{constructor(){super("GPE_FrmSummaryField");r(this,"Desc0",`
  #### 帮助
   - 摘要字段定义: 把挑选的字段存储到流程引擎注册表的AtPara里.
   - 说明:  在流程功能页面(待办、在途、草稿)中可以查看的都是流程字段,业务表单信息无法看到,该功能解决了此问题.
  #### 应用场景
   -  在审批请假信息中,没有打开之前，就想看到请假天数，请假原因.
   -  审批合同的时间，在待办里可以看到，合同金额。
 `);r(this,"Desc1",`
 #### 帮助
  - 请选择摘要字段,显示顺序是按照表单的字段顺序进行排序的.
  #### 设置效果图
  - 暂无
  #### 展示效果图
   - 暂无
`);this.PageTitle="摘要字段"}Init(){this.entity=new De,this.KeyOfEn="FrmSummaryFieldRole",this.AddGroup("A","+摘要字段"),this.Blank("0","不启用",this.Desc0);const t="ND101",s=" SELECT KeyOfEn as No, Name, GroupID as GroupNo FROM Sys_MapAttr WHERE FK_MapData='"+t+"' and UIVisible=1 Order BY  GroupID, Idx",o="SELECT OID AS No, Lab as  Name FROM Sys_GroupField WHERE FrmID='"+t+"'";this.SelectItemsByGroupList("1","选择摘要字段",this.Desc1,!0,o,s,"FrmSummaryFields","FrmSummaryNames")}AfterSave(t,s){if(t==s)throw new Error("Method not implemented.")}BtnClick(t,s,o){if(t==s||t===o)throw new Error("Method not implemented.")}}const $t=Object.freeze(Object.defineProperty({__proto__:null,GPE_FrmSummaryField:Fe},Symbol.toStringTag,{value:"Module"}));class d extends n{}class ye extends A{constructor(e){super("TS.WF.Template.NodeExt","BP.WF.Template.NodeExt"),e&&this.setPKVal(e)}get HisUAC(){const e=new m;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new h("WF_Node","节点属性");e.EnClassID=this.classID,e.GroupBarShowModel=0,e.AddGroupAttr("基本配置"),e.AddTBIntPK(d.NodeID,"节点ID"),e.SetHelperUrl(n.NodeID,"https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3576080&doc_id=31094"),e.AddTBString(n.FK_Flow,null,"流程编号",!1,!1,0,5,10),e.AddTBString(n.FlowName,null,"流程名",!1,!0,0,200,10),e.AddTBString(n.Name,null,"名称",!0,!0,0,100,10,!1),e.SetHelperAlert(n.Name,"修改节点名称时如果节点表单名称为空着节点表单名称和节点名称相同，否则节点名称和节点表单名称可以不相同"),e.AddDDLSysEnum(n.WhoExeIt,0,"谁执行它",!0,!0,n.WhoExeIt,"@0=操作员执行@1=机器执行@2=混合执行"),e.SetHelperUrl(n.WhoExeIt,"https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3576195&doc_id=31094"),e.AddDDLSysEnum(n.ReadReceipts,0,"已读回执",!0,!0,n.ReadReceipts,"@0=不回执@1=自动回执@2=由上一节点表单字段决定@3=由SDK开发者参数决定"),e.SetHelperUrl(n.ReadReceipts,"https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3882411&doc_id=31094"),e.AddDDLSysEnum(n.CancelRole,0,"撤销规则",!0,!0,n.CancelRole,"@0=上一步可以撤销@1=不能撤销@2=上一步与开始节点可以撤销@3=指定的节点可以撤销"),e.SetHelperUrl(n.CancelRole,"https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3576276&doc_id=31094"),e.AddTBString(n.CancelNodes,null,"可撤销的节点",!0,!1,0,200,50,!0),e.AddBoolean(n.CancelDisWhenRead,!1,"对方已经打开就不能撤销",!0,!0),e.AddBoolean(n.IsOpenOver,!1,"已阅即完成?",!0,!0,!1),e.SetHelperUrl(n.IsOpenOver,"https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3653663&doc_id=31094"),e.AddBoolean(n.IsResetAccepter,!1,"可逆节点时重新计算接收人?",!0,!0,!0,`
    #### 定义
    - 所谓的可逆节点,Reversible Node, 就是双向箭头节点,可以重复执行的节点. 
    - 当一个节点，被运动了1次+，它就是可逆节点, 因为它被重复发送了.
    - 第一次按照接收人规则接收人有a,b,c三个人. 如果在发送回来, 需要重新计算接收人就true,
    不需要重新计算接受人,把当事人做为接收人就是 false.
    #### 应用场景
    - 流程图
    - 节点A,节点B是双线箭头.
    `),e.AddBoolean(n.IsSendDraftSubFlow,!1,"是否发送草稿子流程?",!0,!0,!0,"如果有启动的草稿子流程，是否发送它们？"),e.AddBoolean(n.IsGuestNode,!1,"是否是外部用户执行的节点(非组织结构人员参与处理工作的节点)?",!0,!0,!0,"https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3661834&doc_id=31094"),e.AddBoolean(n.IsYouLiTai,!1,"该节点是否是游离态",!0,!0),e.SetHelperUrl(n.IsYouLiTai,"https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3653664&doc_id=31094"),e.AddTBString(n.FocusField,null,"焦点字段",!0,!1,0,50,10,!0),e.SetHelperUrl(n.FocusField,"https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3653665&doc_id=31094"),e.AddTBInt("FWCSta",0,"节点状态",!1,!1),e.AddTBInt("FWCAth",0,"审核附件是否启用",!1,!1),e.AddTBString(n.SelfParas,null,"自定义属性",!0,!1,0,500,10,!0),e.SetHelperUrl(n.SelfParas,"https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3653666&doc_id=31094"),e.AddTBInt(n.Step,0,"步骤(无计算意义)",!0,!1),e.SetHelperUrl(n.Step,"https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3576085&doc_id=31094"),e.AddTBString(n.Tip,null,"操作提示",!0,!1,0,100,10,!1,"https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3653667&doc_id=31094"),e.AddBoolean(n.IsTask,!1,"是否允许分配人员?",!0,!0,!0,`
    #### 帮助
    - 该属性是对于该节点上有多个人处理有效。
    - 比如:A,发送到B,B节点上有张三，李四，王五可以处理，您可以指定1个或者多个人处理B节点上的工作。
    `),e.AddBoolean(n.IsRM,!0,"是否启用投递路径自定记忆?",!0,!0,!0,`
    #### 帮助
    - 该属性是对于该节点上有多个人处理有效。
    - 比如:A,发送到B,B节点上有张三，李四，王五可以处理，这次你把工作分配给李四，
    - 如果设置了记忆，那么ccbpm就在下次发送的时候，自动投递给李四，当然您也可以重新分配。
    `),e.AddBoolean(n.IsExpSender,!0,"接收人范围是否排除发送人?",!0,!0,!0,`
    #### 帮助
    - 该属性是对于该节点上有多个人处理有效。
    - 比如:A发送到B,B节点上有张三，李四，王五可以处理，如果是李四发送的，该设置是否需要把李四排除掉。
    `),e.AddGroupAttr("运行模式"),e.AddDDLSysEnum(n.RunModel,0,"节点类型",!0,!1,n.RunModel,"@0=线形@1=合流@2=分流@3=分合流@4=同表单@5=异表单"),e.SetHelperUrl(n.RunModel,"https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3661853&doc_id=31094"),e.AddTBFloat(n.PassRate,100,"完成通过率",!0,!1),e.SetHelperUrl(n.PassRate,"https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3661856&doc_id=31094"),e.AddBoolean(O.ThreadIsCanDel,!0,"是否可以删除子线程(当前节点已经发送出去的线程，并且当前节点是分流，或者分合流有效，在子线程退回后的操作)？",!0,!0,!0),e.AddBoolean(O.ThreadIsCanAdd,!0,"是否可以增加子线程(当前节点已经发送出去的线程，并且当前节点是分流，或者分合流有效)？",!0,!0,!0),e.AddBoolean(O.ThreadIsCanShift,!1,"是否可以移交子线程(当前节点已经发送出去的线程，并且当前节点是分流，或者分合流有效，在子线程退回后的操作)？",!0,!0,!0),e.AddDDLSysEnum(n.USSWorkIDRole,0,"异表单子线程WorkID生成规则",!0,!0,n.USSWorkIDRole,"@0=仅生成一个WorkID@1=按接受人生成WorkID"),e.SetHelperAlert(n.USSWorkIDRole,"对上一个节点是合流节点，当前节点是异表单子线程有效."),e.AddBoolean(n.IsSendBackNode,!1,"是否是发送返回节点(发送当前节点,自动发送给该节点的发送人,发送节点.)?",!0,!0,!0),e.SetHelperUrl(n.IsSendBackNode,"https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=6396936&doc_id=31094"),e.AddGroupAttr("跳转"),e.AddBoolean(n.AutoJumpRole0,!1,"处理人就是发起人",!0,!0,!0),e.SetHelperUrl(n.AutoJumpRole0,"https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3980077&doc_id=31094"),e.AddBoolean(n.AutoJumpRole1,!1,"处理人已经出现过",!0,!0,!0),e.AddBoolean(n.AutoJumpRole3,!1,"未来节点处理人已经出现过(只针对计算未来处理人的节点使用)",!0,!0,!0),e.SetHelperUrl(n.AutoJumpRole3,"https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=8393139&doc_id=31094"),e.AddBoolean(n.AutoJumpRole2,!1,"处理人与上一步相同",!0,!0,!0),e.AddBoolean(n.WhenNoWorker,!1,"(是)找不到人就跳转,(否)提示错误.",!0,!0,!0),e.AddTBString(n.AutoJumpExp,null,"表达式",!0,!1,0,200,10,!0),e.SetHelperAlert(n.AutoJumpExp,"可以输入Url或SQL语句,请参考帮助文档."),e.AddDDLSysEnum(n.SkipTime,0,"执行跳转事件",!0,!0,n.SkipTime,"@0=上一个节点发送时@1=当前节点工作打开时"),e.SetHelperUrl(n.SkipTime,"https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3980077&doc_id=31094"),e.AddGroupAttr("按钮权限");const f=new Ee;e.AddAttrs(f._enMap.attrs),e.SetPopList(n.ReturnNodes,c.srcNodes,!0,"300px","500px","选择退回到的节点","icon-people"),e.SetPopList(n.CancelNodes,c.srcNodes,!0,"300px","500px","选择撤销的节点","icon-people"),e.SetPopList(n.JumpToNodes,c.srcNodes,!0,"300px","500px","可跳转到的节点","icon-people"),e.ParaFields=",IsTask,IsRM,IsExpSender,IsYouLiTai,CancelNodes,ReturnNodes,",e.AddTBAtParas(4e3),e.AddGroupMethod("基本配置","icon-drop"),e.AddRM_GPE(new pe,"icon-user-following"),e.AddRM_GPE(new Me,"icon-people"),e.AddRM_GPE(new He,"icon-book-open"),e.AddRM_DtlSearch("节点事件",new Ge,"RefPKVal",null,"","","icon-energy",!0),e.AddRM_DtlSearch("节点消息",new xe,te.RefPKVal,"","",te.showAttrsMsg,"icon-speech",!1,"&MsgModel=NodeMsg"),e.AddRM_GPE(new Re,"icon-directions"),e.AddRM_GPE(new Ce,"icon-close"),e.AddRM_DtlSearch("流程完成条件",new ke,"RefPKVal","","","DataFromText,Note,","icon-drop",!0,"");const y=new H,Y=new be;return y.Title="自定义工具栏",y.Icon="icon-settings",y.RefMethodType=C.Dtl,y.RefDtlClsID=Y.GetNewEntity.classID,y.RefDtlRefPK=ee.FK_Node,y.ClassMethod="/src/WF/Comm/Dtl/DtlSearch.vue?key=custom_toolbar",y.params={EnName:Y.GetNewEntity.classID,RefPK:ee.FK_Node,RefMainEnName:this.EnClassID,ButsTableTop:"",ButsItem:"",ShowAttrs:"",isMove:"0",Title:"节点事件",Icon:"icon-settings"},e.AddRefMethod(y),e.AddGroupMethod("表单方案","icon-grid"),e.AddRM_GPE(new ne,"icon-grid"),e.AddRM_GPE(new Se,"iconfont icon-ptkj-lianxuqianpimoshi"),e.AddRM_EnOnly("审核组件","TS.WF.Template.NodeWorkCheck","@NodeID","icon-note"),e.AddRM_EnOnly("公文组件","TS.WF.Template.NodeGovDoc","@NodeID","icon-note"),e.AddRM_GPE(new ve,"icon-puzzle"),e.AddRM_GPE(new Fe,"iconfont icon-fuwenbenkuang"),e.AddGroupMethod("子流程","icon-paper-plane"),e.AddRM_EnOnly("子流程组件","TS.WF.Template.FrmSubFlow","@NodeID","icon-organization"),e.AddRM_DtlSearch("子流程",new Le,We.FK_Node,"","","SubFlowNo,SubFlowName,SubFlowSta,SubFlowType,SubFlowModel","icon-organization",!0,""),e.AddGroupMethod("考核规则"),e.AddRM_GPE(new Ae,"icon-badge"),e.AddRM_GPE(new Ke,"icon-bell"),this._enMap=e,this._enMap}DoSetCheckModel(){return""}DoNodeToolbars(){return"/WF/Comm/Dtl.vue?EnsName=TS.WF.Template.NodeToolbars&RefPK=FK_Node&RefPKVal="+this.NodeID}}class je extends _e{get GetNewEntity(){return new ye}constructor(){super()}}const Vt=Object.freeze(Object.defineProperty({__proto__:null,NodeExt:ye,NodeExtAttr:d,NodeExts:je},Symbol.toStringTag,{value:"Module"}));class x extends A{constructor(e){super("TS.WF.AR501"),e&&(this.NodeID=e)}get HisUAC(){const e=new m;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new h("WF_Node","直接上级");return e.AddTBIntPK(d.NodeID,"节点ID"),e.AddTBString("AR501DeptNo",null,"部门编码",!0,!1,0,100,100,!0),e.AddTBInt("AR501StationType",0,"岗位类型",!0,!1,!0),e.AddTBAtParas(4e3),e.ParaFields=",AR501DeptNo,AR501StationType,",this._enMap=e,this._enMap}afterUpdate(){return p(this,null,function*(){return Promise.resolve(!0)})}}const Yt=Object.freeze(Object.defineProperty({__proto__:null,AR501:x},Symbol.toStringTag,{value:"Module"}));export{Et as A,Yt as B,Qt as E,pe as G,d as N,xt as R,It as S,ye as a,Bt as b,_t as c,gt as d,wt as e,Pt as f,Tt as g,Rt as h,Mt as i,bt as j,Lt as k,Wt as l,Kt as m,Ot as n,Ut as o,vt as p,Gt as q,Ct as r,Ht as s,kt as t,jt as u,zt as v,qt as w,Jt as x,$t as y,Vt as z};
