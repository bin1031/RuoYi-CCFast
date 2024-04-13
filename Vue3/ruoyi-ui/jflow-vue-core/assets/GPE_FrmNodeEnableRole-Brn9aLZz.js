var l=Object.defineProperty;var n=(m,r,t)=>r in m?l(m,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):m[r]=t;var e=(m,r,t)=>(n(m,typeof r!="symbol"?r+"":r,t),t);import{G as s}from"./DataType-Co6YmCWq.js";import{FrmNode as F,FrmNodeAttr as o}from"./FrmNode-fA6Ip3Zy.js";import{PageBaseGroupEdit as h}from"./PageBaseGroupEdit-DMFJHAQk.js";import{Glo as p}from"./Glo-D_U-k6Wz.js";import"./entry/index-DYiKYbb9-1712995621163.js";import"./vue-D_JyjWda.js";import"./antd-BpIQzwDt.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-D34y_6Wk.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-BTQWhsy5.js";import"./UAC-VFI77870.js";import"./Map-CV7g1c7m.js";import"./Attrs-BJGdUTzy.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-DcpvuTNZ.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./EnMapExt-CZrMjlo3.js";import"./EntityMyPK-CRo-VxAb.js";import"./Entities-Cvq59Y9g.js";import"./EntityNoName-BwMautX2.js";import"./BSEntity-DPXERJ0s.js";import"./Events-D9tOL1Ad.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";class U extends h{constructor(){super("GPE_FrmNodeEnableRole");e(this,"Desc0",`
  #### 帮助
   - 始终启用该表单, 默认为始终启用.
   #### 定义
   - 一个节点上绑定多个表单,这些表单在不同的场景下的展示隐藏规则，就是表单启用规则.
   - ccbpm提供了这些规则满足不同的场景需要, 每种类型的规则.
    `);e(this,"Desc1",`
      
  #### 帮助
   - 在节点绑定表单的有数据时显示该表单.
   - 一个流程的所有节点都绑定了10个表单,开始节点采集的时候填写了1个表单, 其他的9个表单没有数据.
   #### 应用场景
   - 一个税务局有10项业务,这10项业务的表单各不同,但每项业务流程完全相同（发起-审核-反馈）.
   #### 设计过程
   - 设计流程时, 只需设计一个流程,创建10个业务表单，每个节点上都绑定10个表单. 
   - 在该流程的流程属性里设置发起前置导航，设置为【按照开始节点绑定的独立表单计算】,请参考流程属性发起前置导航.
   - 在该流程的每个节点表单启用规则里, 开始节点全部设置为有参数时启用，其他节点设置有数据时启用.
   - 请参考 026 流程.
   #### 运行效果-前置导航发起流程
   -  ![输入图片说明](/resource/WF/Admin/AttrNode/FrmSln/Sln5/Img/RoleDate.png "屏幕截图.png")
   #### 运行效果-发起流程
   -  ![输入图片说明](/resource/WF/Admin/AttrNode/FrmSln/Sln5/Img/RoleDate2.png "屏幕截图.png")
   
   #### 其他说明
   - 开始节点调用流程的时候也可以不使用前置导航,也可以使用参数模式调用该表单.
   - 比如: 启动行政处罚流程 /WF/MyFlow.htm?FK_Flow=001&Frms=Frm_XZCF
   - 比如: 启动项目申请流程 /WF/MyFlow.htm?FK_Flow=001&Frms=Frm_A,Frm_B,Frm_C
      `);e(this,"Desc2",`
  #### 帮助
   - 在节点绑定表单，在流程属性里，要设置发起前置导航，按照表单列表的方式设置。
   - 格式:MyFlow.htm?FK_Flow=001&Frms=Frm_A,Frm_B,Frm_C
   - 解析:系统就会显示Frm_A,Frm_B,Frm_C 三个表单. 根据传入的参数来显示表单.
   #### 应用场景
   - 业务类型不同,每个业务类型对应一个表单, 流程节点与节点的处理人相同.
   - 在启动流程的时，要选择一个业务类型(就是选择一个表单).
   
      `);e(this,"Desc3",`
     
   #### 帮助
   - 一个流程开始节点表单输入一些信息，根据这些信息决定以后每个节点上应该绑定什么表单.
   - 格式: Attr1=1
   - 解析: 当节点表单字段Attr1 的值等于1的时候，就启用这个表单.
       
   `);e(this,"Desc4",`
  #### 帮助
   - 按SQL表达式启用表单。
   - 设置一个查询语句返回一列一行，如果数值 > 0 则表示该表单被启用.
   - SQL支持表达式,比如: select count(*) from xxxxx where KK=@WebUser.DeptNo
   - 支持ccbpm表达式,什么是ccbpm表达式，请baidu : ccbpm表达式.
   `);e(this,"Desc6",`
  #### 帮助
   - 按选择的角色启用表单.
   - 根据当前打开流程处理器的人员身份计算,是否可以启用这个表单.
   - 如果当前人员的角色集合里,与绑定的角色有交集就可以启用该表单.
   #### 应用场景
   - 在一个点上有多个表单，表单的分配权限按照打开该工作的人员身份来确定的.
   - 拥有xx岗,yy岗的人员，才能显示该表单.
    `);e(this,"Desc7",`
  #### 帮助
   - 按选择的部门启用表单。
   - 根据当前打开流程处理器的人员身份计算,是否可以启用这个表单.
   - 如果当前人员的部门集合里,与绑定的部门有交集就可以启用该表单.
   #### 应用场景
   - 在一个点上有多个表单，表单的分配权限按照打开该工作的人员身份来确定的.
   - 拥有xx部门,yy部门的人员，才能显示该表单.
  `);this.PageTitle="启用规则"}Init(){this.entity=new F,this.KeyOfEn=o.FrmEnableRole,this.AddGroup("A","表单启用规则"),this.Blank("0","始终启用(默认)",this.Desc0),this.Blank("1","有数据时启用",this.Desc1),this.Blank("2","有参数时启用",this.Desc2),this.SingleTBSQL("4","按SQL表达式计算",o.FrmEnableExp,this.Desc4,"输入查询SQL,支持ccbpm表达式"),this.AddGroup("B","按操作员的身份"),this.SelectItemsByGroupList("6","包含角色启用",this.Desc6,!0,p.srcGroupStationTypes,p.srcListStations,o.FrmEnableExp),this.SelectItemsByTree("7","包含部门启用",this.Desc7,!0,p.srcTreeDept,"0",o.FrmEnableExp),this.SelectItemsByTreeEns("8","包含人员启动",this.Desc7,!0,s.srcDeptLazily,s.srcDeptRoot,s.srcEmpLazily,"@No=账号@Name=名称@Tel=电话",o.FrmEnableExp),this.Blank("7","禁用","不启用该表单.")}AfterSave(t,i){if(t==i)throw new Error("Method not implemented.")}BtnClick(t,i,c){if(t==i||t===c)throw new Error("Method not implemented.")}}export{U as GPE_FrmNodeEnableRole};
