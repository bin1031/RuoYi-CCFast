var W=Object.defineProperty;var u=(m,n,r)=>n in m?W(m,n,{enumerable:!0,configurable:!0,writable:!0,value:r}):m[n]=r;var a=(m,n,r)=>u(m,typeof n!="symbol"?n+"":n,r);var I=(m,n,r)=>new Promise((N,_)=>{var p=e=>{try{l(r.next(e))}catch(d){_(d)}},A=e=>{try{l(r.throw(e))}catch(d){_(d)}},l=e=>e.done?N(e.value):Promise.resolve(e.value).then(p,A);l((r=r.apply(m,n)).next())});import{FrmSorts as E}from"./FrmSort-CJt-GZy0.js";import T from"./GloFrm-DqzLynoB.js";import{GroupFields as S,GroupField as P}from"./GroupField-CtnAntNI.js";import{X as g,H as x,G as F,k as D}from"./entry/index-D1KiW6Ye-1772173619516.js";import{windowOpen as b}from"./windowOpen-CL6etDS9.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./EntityOID-DrWiFFKy.js";import"./MapData-LaKCjg3t.js";import"./EnumLab-CsLi93T0.js";class K extends g{constructor(){super("GPN_NewFrm");a(this,"FrmEntityNoName",`
#### 新建实体
- **功能说明**: 创建实体表单，用于管理业务对象
- **实体定义**: 
  - 实体是管理对象，比如固定资产管理、合同管理、人力学生、项目等
  - 实体的基础管理就是对它的增、删、改、查
  - 对实体的管理包括实体的流程管理、相关功能管理、方法管理三部分
- **与流程的关系**: 
  - 实体不能绑定到流程节点上，单据与独立表单可以
  - 通过对外提供URL模式的API接口，绑定到菜单里
  - 实体与流程的关系请参考: http://doc.ccbpm.cn
- **数据库字段**: 
  - 实体数据存储在数据表里，数据表的字段分为系统字段+业务字段
  - **系统字段**: 编号、名称、创建人、创建日期、创建人部门、创建人组织等
  - **业务字段**: 实体电话、邮件、地址等自定义字段
  - **No**: varchar，主键，实体编号（编号的生成规则可以自定义，默认为001、002）
  - **Name**: varchar，实体名称
  - **EntityState**: int，枚举类型，-1=删除，0=初始化，1=草稿，2=编辑，3=归档
  - **RecNo**: varchar，记录人编号
  - **RecName**: varchar，记录人名称
  - **DeptNo**: varchar，记录人部门编号
  - **OrgNo**: varchar，记录人组织
- **示例-车辆管理**: 
  - 实体列表:
  ![实体列表](./resource/WF/Admin/FrmLogic/EntityType5.png "屏幕截图.png")  
  - 单个记录:
  ![实体详情](./resource/WF/Admin/FrmLogic/EntityType5_1.png "屏幕截图.png")
`);a(this,"FrmAskDesc",`
#### 新建活动（调查、问卷、流程活动）
- **功能说明**: 创建活动表单，用于调查、问卷、流程活动等场景
- **定义**: 活动具有流水性质的数据增删改查，比如：调查问卷、投票活动等
- **与流程的关系**: 
  - 活动可以被流程节点绑定
  - 也可以从实体上发起
- **基本字段**: 
  - **制单人**: Starter
  - **制单日期**: RDT
  - **单号**: BillNo
  - **标题**: Title
  - **状态**: BillState
- **单据编号**: 可以自动定义，存储在BillNo字段中
- **单据标题**: 可以自定义规则，类似于流程标题
- **单据状态**: BillState 0=草稿，1=编辑中，2=退回，3=归档
- **单据主键**: OID 是个自动生成的字段，类似于WorkID
- **发起人**: Starter, StarterName
- **冗余字段**: PWorkID, PFrmID父表单
- **操作界面**: 
  1. 创建一个活动数据存储到 Frm_GenerBill 一份
  2. 待办：活动管理
  3. 我的活动：我发起的活动、等待我审批的活动、已经创建的活动
  4. 发起活动：我能创建的活动列表
  5. 活动草稿：启动的草稿
  6. 近期活动：近期发起的活动
`);a(this,"FrmBillDesc",`
#### 新建单据
- **功能说明**: 创建单据表单，用于管理具有流水性质的数据
- **定义**: 单据具有流水性质的数据增删改查，比如：报销单、请假单、出差申请单
- **与流程的关系**: 
  - 单据可以被流程节点绑定
  - 也可以从实体上发起
- **基本字段**: 
  - **制单人**: Starter
  - **制单日期**: RDT
  - **单号**: BillNo
  - **标题**: Title
  - **状态**: BillState
- **单据编号**: 可以自动定义，存储在BillNo字段中
- **单据标题**: 可以自定义规则，类似于流程标题
- **单据状态**: BillState 0=草稿，1=编辑中，2=退回，3=归档
- **单据主键**: OID 是个自动生成的字段，类似于WorkID
- **发起人**: Starter, StarterName
- **冗余字段**: PWorkID, PFrmID父表单
- **操作界面**: 
  1. 创建一个单据数据存储到 Frm_GenerBill 一份
  2. 待办：单据管理
  3. 我的单据：我发起的单据、等待我审批的单据、已经创建的单据
  4. 发起单据：我能创建的单据列表
  5. 单据草稿：启动的草稿
  6. 近期单据：近期发起的单据
`);a(this,"FoolFrm",`
#### 经典表单
- **功能说明**: 创建固定格式的表单，可以展现4列或6列
- **优点**: 
  - 开发效率高
  - 展现简洁
  - 学习成本低
  - 业务人员可以入手
- **缺点**: 
  - 展示样式固定
  - 灵活性较低
- **适用场景**: 
  - 需要快速开发表单的场景
  - 不需要复杂样式的表单
`);a(this,"DevFrm",`
#### 开发者表单
- **功能说明**: 依托富文本编辑器实现对表单的编辑
- **优点**: 
  - 格式灵活
  - 展现效果随心所欲
  - 支持复杂的排版和样式
- **缺点**: 
  - 业务人员入手需要一定的学习成本
  - 需要熟悉富文本编辑器操作
- **适用场景**: 
  - 需要复杂格式和样式的表单
  - 需要灵活排版的场景
`);a(this,"ChartFrm",`
#### 章节表单
- **功能说明**: 依托于经典表单设计器进行设计
- **结构说明**: 
  - 一个分组就是章
  - 每个字段都是大块文本，就是节
- **适用场景**: 
  - 需要分章节展示内容的表单
  - 需要大块文本输入的场景
- **注意事项**: 
  - 章节表单会自动创建初始章节结构
  - 可以添加、删除、修改章节
`);a(this,"VstoExcel_Help",`
#### Vsto模式Excel表单
- **功能说明**: 创建基于Excel模板的表单，使用VSTO技术实现
- **适用场景**: 
  - 需要保持Excel格式和样式的表单
  - 需要复杂Excel公式和格式的场景
- **操作步骤**:
  1. 输入表单ID、表单名称和存储表
  2. 系统会创建基于Excel模板的表单
  3. 可以在Excel中设计表单样式
- **注意事项**: 
  - 需要安装VSTO运行时
  - Excel模板需要预先设计
`);a(this,"VstoWord_Help",`
#### Vsto模式Word表单
- **功能说明**: 创建基于Word模板的表单，使用VSTO技术实现
- **适用场景**: 
  - 需要保持Word格式和样式的表单
  - 需要复杂Word格式的场景
- **操作步骤**:
  1. 输入表单ID、表单名称和存储表
  2. 系统会创建基于Word模板的表单
  3. 可以在Word中设计表单样式
- **注意事项**: 
  - 需要安装VSTO运行时
  - Word模板需要预先设计
`);a(this,"AIBigText_Help",`
#### AI大文本表单
- **功能说明**: 创建基于AI技术的大文本表单
- **适用场景**: 
  - 需要处理大量文本内容的场景
  - 需要AI辅助处理的表单
- **操作步骤**:
  1. 输入表单ID、表单名称和存储表
  2. 系统会创建AI大文本表单
  3. 可以在表单中使用AI功能
- **注意事项**: 
  - 需要配置AI服务
  - 适用于文本处理场景
`);a(this,"Wps_Help",`
#### Wps表单（开发中）
- **功能说明**: 创建基于WPS Office的表单
- **状态**: 功能开发中
- **预期功能**: 
  - 支持WPS格式的表单
  - 支持WPS特有的功能
- **注意事项**: 
  - 功能尚未完全实现
  - 敬请期待
`);a(this,"Embedded_Help",`
#### 嵌入式表单
- **功能说明**: 创建可以嵌入到其他系统中的表单
- **适用场景**: 
  - 需要将表单嵌入到第三方系统
  - 需要iframe方式嵌入的表单
- **操作步骤**:
  1. 输入表单ID和表单名称
  2. 系统会创建嵌入式表单
  3. 可以通过iframe方式嵌入到其他系统
- **注意事项**: 
  - 需要配置跨域访问
  - 适用于系统集成场景
`);this.PageTitle="新建表单"}Init(){return I(this,null,function*(){this.AddGroup("D","实体单据","icon-notebook","可以独立运行的，增加、删除、修改具有列表，属性页面，可以被API调用也可以绑定到菜单独立运行."),this.TextBox3_NameNoNote("FrmEntityNoName","新建实体",this.FrmEntityNoName,"Entity_","实体ID","实体名称","存储表",""),this.AddIcon("icon-layers","FrmEntityNoName"),this.TextBox3_NameNoNote("FrmBill","新建单据",this.FrmBillDesc,"Bill_","单据ID","单据名称","存储表",""),this.AddIcon("icon-notebook","FrmBill"),this.TextBox2_NameNo("FrmAsk","新建活动(调查、问卷、流程活动)",this.FrmBillDesc,"Ask_","问卷ID","问卷名称","饮食调查"),this.AddIcon("icon-emotsmile","FrmAsk"),this.AddGroup("A","流程表单","icon-organization","仅仅为绑定流程节点上需求而创建的表单."),this.TextBox3_NameNoNote("0","经典表单",this.FoolFrm,"Frm_","表单ID","表单名称","存储表",""),this.AddIcon("icon-notebook","0"),this.TextBox3_NameNoNote("8","开发者表单",this.DevFrm,"Frm_","表单ID","表单名称","存储表",""),this.TextBox3_NameNoNote("10","章节表单",this.ChartFrm,"Frm_","表单ID","表单名称","存储表",""),this.TextBox3_NameNoNote("6","Vsto模式Excel表单",this.VstoExcel_Help,"Frm_","表单ID","表单名称","存储表",""),this.TextBox3_NameNoNote("61","Vsto模式Word表单",this.VstoWord_Help,"Frm_","表单ID","表单名称","存储表",""),this.TextBox3_NameNoNote("11","AI大文本表单",this.AIBigText_Help,"Frm_","表单ID","表单名称","存储表",""),this.AddIcon("icon-grid","6"),this.TextBox3_NameNoNote("9","Wps表单(开发中)",this.Wps_Help,"Frm_","表单ID","表单名称","存储表",""),this.TextBox2_NameNo("3","嵌入式表单",this.Embedded_Help,"Frm_","表单ID","表单名称","")})}GenerSorts(){return I(this,null,function*(){const r=new E;return yield r.Init(),yield r.RetrieveAll(),r})}Save_TextBox_X(r,N,_,p,A){return I(this,null,function*(){var w;const l=_,e=p,d=A;if(r=="FrmDict"||r=="FrmAsk"||r=="FrmEntityNoName"){const t=new x("BP.WF.HttpHandler.WF_Admin_CCFormDesigner");t.AddPara("TB_No",e),t.AddPara("TB_Name",l),t.AddPara("TB_PTable",d),t.AddPara("DDL_DBSrc","local"),t.AddPara("FK_FrmSort",N),t.AddPara("EntityType",2),r=="FrmAsk"&&t.AddPara("EntityType",4),r=="FrmEntityNoName"&&t.AddPara("EntityType",5);const o=yield t.DoMethodReturnString("NewFrmGuide_Create");if((w=o==null?void 0:o.includes)!=null&&w.call(o,"err@"))return new F(D.Error,o);yield T.CheckForm(e);const i="/#/WF/Designer/Form?FrmID="+e;return new F(D.OpenUrlByNewWindow,i)}if(r=="FrmBill"){const t=new x("BP.WF.HttpHandler.WF_Admin_CCFormDesigner");t.AddPara("TB_No",e),t.AddPara("TB_Name",l),t.AddPara("TB_PTable",d),t.AddPara("DDL_DBSrc","local"),t.AddPara("FK_FrmSort",N),t.AddPara("EntityType",1);const i=yield t.DoMethodReturnString("NewFrmGuide_Create");if(typeof i=="string"&&i.includes("err@")==!0)return new F(D.Error,i);yield T.CheckForm(e);const s="/#/WF/Designer/Form?FrmID="+e;return new F(D.OpenUrlByNewWindow,s)}const c=new x("BP.WF.HttpHandler.WF_Admin_CCFormDesigner");c.AddPara("TB_No",e),c.AddPara("TB_Name",l),c.AddPara("TB_PTable",d),c.AddPara("DDL_FrmType",r),c.AddPara("FK_FrmSort",N);const h=yield c.DoMethodReturnString("NewFrmGuide_Create");if(typeof h=="string"){b(h);return}if(r=="10"){const t=new S;if(yield t.Retrieve("FrmID",e),t.length==0){const o=new P;o.Lab="节点1",o.FrmID=e,o.CtrlType="Dir",o.Idx=0,yield o.Insert();const i=new P;i.Lab="节点2",i.FrmID=e,i.CtrlType="Dir",i.ParentOID=o.OID,i.Idx=0,yield i.Insert();const s=new P;s.Lab="节点3",s.FrmID=e,s.CtrlType="Dir",s.ParentOID=o.OID,s.Idx=1,yield s.Insert()}}const B=h;if(typeof B=="string"&&B.includes("err@")==!0)return new F(D.Error,B);yield T.CheckForm(e);const y="/#/WF/Designer/Form?FrmID="+e;return new F(D.OpenUrlByNewWindow,y)})}}export{K as GPN_NewFrm};
