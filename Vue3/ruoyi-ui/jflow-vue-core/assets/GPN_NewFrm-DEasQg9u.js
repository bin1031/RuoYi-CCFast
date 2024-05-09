var y=Object.defineProperty;var S=(m,a,t)=>a in m?y(m,a,{enumerable:!0,configurable:!0,writable:!0,value:t}):m[a]=t;var d=(m,a,t)=>(S(m,typeof a!="symbol"?a+"":a,t),t);var _=(m,a,t)=>new Promise((p,B)=>{var w=r=>{try{s(t.next(r))}catch(l){B(l)}},h=r=>{try{s(t.throw(r))}catch(l){B(l)}},s=r=>r.done?p(r.value):Promise.resolve(r.value).then(w,h);s((t=t.apply(m,a)).next())});import{FrmSorts as b}from"./FrmSort-BrMytDB6.js";import A from"./GloFrm-T31lTpXe.js";import{GroupFields as f,GroupField as P}from"./GroupField-BVFleH73.js";import{PageBaseGroupNew as k,GPNReturnObj as F,GPNReturnType as D}from"./PageBaseGroupNew-C1f2Dqas.js";import C from"./BSEntity-BjZ0MsOq.js";import{H as T}from"./entry/index-BSHCvnYS-1715227668914.js";import{windowOpen as O}from"./windowOpen-C6lNbd-t.js";import"./EntityNoName-0NWMTgM7.js";import"./Entities-CcpKESzn.js";import"./antd-CNeq-Lum.js";import"./vue-BELWaG5H.js";import"./UAC-BLq0l7mQ.js";import"./Map-DaJJGl-W.js";import"./Attrs-B3EJItRE.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-5-n6SgZE.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-BCt6vpgE.js";import"./EnMapExt-DiN_7kQJ.js";import"./EntityMyPK-CjrjYcEL.js";import"./Events-D9tOL1Ad.js";import"./EntityTree-DTBGwb7e.js";import"./assign-B_xHR-zt.js";import"./EntityOID-CHIkRc-b.js";import"./MapData-69kiXywB.js";import"./EnumLab-s73159Ri.js";import"./GloComm-DbmZApo7.js";import"./FrmTrack-BN2ze9dg.js";import"./DBAccess-Doz6vvk5.js";import"./Group-D-E0jV6Y.js";import"./Page-BJaEdL3h.js";import"./EnumLab-mdeofZu2.js";class Br extends k{constructor(){super("GPN_NewFrm");d(this,"FrmDictDesc",`
  
  #### 帮助 
   - 实体是管理对象. 比如固定资产管理、合同管理、人力学生、项目等.
   - 实体的基础管理就是对它的增、删、改、查.
   - 对实体的管理包括实体的流程管理、相关功能管理、方法管理三部分.
   - 通过对外提供url模式的api接口，绑定到菜单里.
   - 实体与流程的关系请参考: http://doc.ccbpm.cn
   #### 示例
    - 图1
    - 图2
  `);d(this,"FrmAskDesc",`
  #### 帮助
   - 定义: 单据具有流水性质的数据增删改查,比如:报销单、请假单、出差申请单.
   - 单据与流程: 单据可以被流程节点绑定,也可也从实体上发起.
   - 基本字段: 制单人Starter、制单日期RDT、单号BillNo、标题Title、状态BillSta.
   - 单据编号:可以自动定义,存储在BillNo字段中.
   - 单据标题: 可以自定义规则，类似于流程标题.
   - 单据状态: BillState 0=草稿,1=编辑中,2=退回,3=归档.
   - 单据主键: OID 是个自动生的字段,类似于WorkID.
   - 发起人: Starter, StarterName.
   - 冗余字段: PWorkID, PFrmID父表单.
   #### 操作界面.
   1. 创建一个单据数据存储到 Frm_GenerBill 一份.
   2. 待办:单据管理
   3. 我的单据: 我发起的单据,等待我审批的单据,已经创建的单据.
   4. 发起单据: 我能创建的单据列表.
   5. 单据草稿: 启动的草稿.
   6. 近期单据: 近期发起的单据.
  `);d(this,"FrmBillDesc",`
  
  #### 帮助
   - 定义: 单据具有流水性质的数据增删改查,比如:报销单、请假单、出差申请单.
   - 单据与流程: 单据可以被流程节点绑定,也可也从实体上发起.
   - 基本字段: 制单人Starter、制单日期RDT、单号BillNo、标题Title、状态BillSta.
   - 单据编号:可以自动定义,存储在BillNo字段中.
   - 单据标题: 可以自定义规则，类似于流程标题.
   - 单据状态: BillState 0=草稿,1=编辑中,2=退回,3=归档.
   - 单据主键: OID 是个自动生的字段,类似于WorkID.
   - 发起人: Starter, StarterName.
   - 冗余字段: PWorkID, PFrmID父表单.
   #### 操作界面.
   1. 创建一个单据数据存储到 Frm_GenerBill 一份.
   2. 待办:单据管理
   3. 我的单据: 我发起的单据,等待我审批的单据,已经创建的单据.
   4. 发起单据: 我能创建的单据列表.
   5. 单据草稿: 启动的草稿.
   6. 近期单据: 近期发起的单据.
  `);d(this,"FoolFrm",`
  #### 帮助 
   - 该表单是固定格式的表单,可以展现4列6列展现.
   - 优点:开发效率高,展现简洁,学习成本低,业务人员可以入手.
   - 缺点:展示样式固定.
  `);d(this,"DevFrm",`
  #### 帮助
   - 依托富文本编辑器,实现对表单的编辑.
   - 优点:格式灵活,展现效果随心所欲.
   - 缺点:业务人员入手需要一定的学习成本.
   - 适用于:效果
    
  `);d(this,"ChartFrm",`
  
  #### 帮助
   - 依托于经典表单设计器进行设计.
   - 一个分组就是章.
   - 每个字段都是大块文本,就是节.
    
  `);this.PageTitle="新建表单"}Init(){return _(this,null,function*(){this.AddGroup("D","实体表单"),this.TextBox2_NameNo("FrmDict","新建实体",this.FrmDictDesc,"Dict_","实体ID","实体名称",""),this.AddIcon("icon-layers","FrmDict"),this.TextBox2_NameNo("FrmBill","新建单据",this.FrmBillDesc,"Bill_","单据ID","单据名称",""),this.AddIcon("icon-notebook","FrmBill"),this.TextBox2_NameNo("FrmAsk","新建调查问卷",this.FrmBillDesc,"Ask_","问卷ID","问卷名称",""),this.AddIcon("icon-emotsmile","FrmAsk"),this.AddGroup("A","流程表单"),this.TextBox3_NameNoNote("0","经典表单",this.FoolFrm,"Frm_","表单ID","表单名称","存储表",""),this.AddIcon("icon-notebook","0"),this.TextBox3_NameNoNote("8","开发者表单",this.DevFrm,"Frm_","表单ID","表单名称","存储表",""),this.AddIcon("icon-calendar","8"),this.TextBox3_NameNoNote("10","章节表单",this.ChartFrm,"Frm_","表单ID","表单名称","存储表",""),this.TextBox3_NameNoNote("6","Vsto模模式Excel表单",this.HelpUn,"Frm_","表单ID","表单名称","存储表",""),this.AddIcon("icon-grid","6"),this.TextBox3_NameNoNote("9","Wps表单",this.HelpUn,"Frm_","表单ID","表单名称","存储表",""),this.TextBox2_NameNo("3","嵌入式表单",this.HelpUn,"Frm_","表单ID","表单名称","")})}GenerSorts(){return _(this,null,function*(){const t=new b;return yield t.Init(),yield t.RetrieveAll(),t})}Save_TextBox_X(t,p,B,w,h){return _(this,null,function*(){const s=B,r=w,l=h;if(t=="FrmDict"||t=="FrmAsk"){const e=new T("BP.WF.HttpHandler.WF_Admin_CCFormDesigner");e.AddPara("TB_No",r),e.AddPara("TB_Name",s),e.AddPara("TB_PTable",l),e.AddPara("DDL_DBSrc","local"),e.AddPara("FK_FrmSort",p),t=="FrmAsk"?e.AddPara("EntityType",4):e.AddPara("EntityType",2);const i=yield e.DoMethodReturnString("NewFrmGuide_Create");if(typeof i=="string"&&i.includes("err@")==!0)return new F(D.Error,i);yield A.CheckForm(r);const o="/#/WF/Designer/Form?FrmID="+r;return new F(D.OpenUrlByNewWindow,o)}if(t=="FrmBill"){const e=new T("BP.WF.HttpHandler.WF_Admin_CCFormDesigner");e.AddPara("TB_No",r),e.AddPara("TB_Name",s),e.AddPara("TB_PTable",l),e.AddPara("DDL_DBSrc","local"),e.AddPara("FK_FrmSort",p),e.AddPara("EntityType",1);const i=yield e.DoMethodReturnString("NewFrmGuide_Create");if(typeof i=="string"&&i.includes("err@")==!0)return new F(D.Error,i);yield A.CheckForm(r);const o=new C("BP.CCBill.FrmBill",r);yield o.RetrieveFromDBSources(),yield o.DoMethodReturnJSON("CheckEnityTypeAttrsFor_Bill");const x="/#/WF/Designer/Form?FrmID="+r;return new F(D.OpenUrlByNewWindow,x)}const c=new T("BP.WF.HttpHandler.WF_Admin_CCFormDesigner");c.AddPara("TB_No",r),c.AddPara("TB_Name",s),c.AddPara("TB_PTable",l),c.AddPara("DDL_FrmType",t),c.AddPara("FK_FrmSort",p);const I=yield c.DoMethodReturnString("NewFrmGuide_Create");if(typeof I=="string"){O(I,s);return}if(t=="10"){const e=new f;if(yield e.Retrieve("FrmID",r),e.length==0){const n=new P;n.Lab="节点1",n.FrmID=r,n.CtrlType="Dir",n.Idx=0,yield n.Insert();const i=new P;i.Lab="节点2",i.FrmID=r,i.CtrlType="Dir",i.ParentOID=n.OID,i.Idx=0,yield i.Insert();const o=new P;o.Lab="节点3",o.FrmID=r,o.CtrlType="Dir",o.ParentOID=n.OID,o.Idx=1,yield o.Insert()}}const N=I;if(typeof N=="string"&&N.includes("err@")==!0)return new F(D.Error,N);yield A.CheckForm(r);const u="/#/WF/Designer/Form?FrmID="+r;return new F(D.OpenUrlByNewWindow,u)})}}export{Br as GPN_NewFrm};
