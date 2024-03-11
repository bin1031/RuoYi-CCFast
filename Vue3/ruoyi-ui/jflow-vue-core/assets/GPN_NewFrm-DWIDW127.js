var b=Object.defineProperty;var y=(m,a,t)=>a in m?b(m,a,{enumerable:!0,configurable:!0,writable:!0,value:t}):m[a]=t;var c=(m,a,t)=>(y(m,typeof a!="symbol"?a+"":a,t),t);var B=(m,a,t)=>new Promise((D,_)=>{var w=r=>{try{s(t.next(r))}catch(l){_(l)}},h=r=>{try{s(t.throw(r))}catch(l){_(l)}},s=r=>r.done?D(r.value):Promise.resolve(r.value).then(w,h);s((t=t.apply(m,a)).next())});import{FrmSorts as f}from"./FrmSort-7FZ5cEv9.js";import u from"./GloFrm-DqVq2nrj.js";import{GroupFields as C,GroupField as P}from"./GroupField-CFJBhnui.js";import{PageBaseGroupNew as S,GPNReturnObj as p,GPNReturnType as F}from"./PageBaseGroupNew-CKe3hy1Y.js";import g from"./BSEntity-BTZV6UXd.js";import{H as T}from"./entry/index-BPOj_xeY-1710129341684.js";import{windowOpen as O}from"./windowOpen-DF9S_aUu.js";import"./EntityNoName-EBlid65I.js";import"./DataType-C5GXGwio.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-8n-EjYlj.js";import"./vue-B0MSvQD-.js";import"./antd-VpienqVS.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Entities-DavnJT3l.js";import"./UAC-CJnUDkUl.js";import"./Map-CLwG4W0y.js";import"./Attrs-dcm49MEw.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-pupUsr-v.js";import"./RefMethod-CMdZNb9i.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-CR_tcwpR.js";import"./EnMapExt-MUEw1q_z.js";import"./EntityTree-Dk9txq0a.js";import"./assign-Cjc3SW_l.js";import"./_createAssigner-UVKQ9Gzf.js";import"./MapAttr-BjRgq8GX.js";import"./EntityMyPK-BnqUziEV.js";import"./Events-BFY56zvK.js";import"./EntityOID-DBA0cHr2.js";import"./MapData-DT668Ee4.js";import"./EnumLab-s73159Ri.js";import"./GloComm-DfQApfOM.js";import"./FrmTrack-Dr9CQKlX.js";import"./DBAccess--t_dwML8.js";import"./Group-D-E0jV6Y.js";import"./Page-VNcEBa-D.js";import"./EnumLab-mdeofZu2.js";class Pr extends S{constructor(){super("GPN_NewFrm");c(this,"FrmDictDesc",`
  
  #### 帮助 
   - 实体是管理对象. 比如固定资产管理、合同管理、人力学生、项目等.
   - 实体的基础管理就是对它的增、删、改、查.
   - 对实体的管理包括实体的流程管理、相关功能管理、方法管理三部分.
   - 通过对外提供url模式的api接口，绑定到菜单里.
   - 实体与流程的关系请参考: http://doc.ccbpm.cn
   #### 示例
    - 图1
    - 图2
  `);c(this,"FrmBillDesc",`
  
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
  `);c(this,"FoolFrm",`
  #### 帮助 
   - 该表单是固定格式的表单,可以展现4列6列展现.
   - 优点:开发效率高,展现简洁,学习成本低,业务人员可以入手.
   - 缺点:展示样式固定.
  `);c(this,"DevFrm",`
  #### 帮助
   - 依托富文本编辑器,实现对表单的编辑.
   - 优点:格式灵活,展现效果随心所欲.
   - 缺点:业务人员入手需要一定的学习成本.
   - 适用于:效果
    
  `);c(this,"ChartFrm",`
  
  #### 帮助
   - 依托于经典表单设计器进行设计.
   - 一个分组就是章.
   - 每个字段都是大块文本,就是节.
    
  `);this.PageTitle="新建表单"}Init(){return B(this,null,function*(){this.AddGroup("D","实体表单"),this.TextBox2_NameNo("FrmDict","新建实体",this.FrmDictDesc,"Dict_","实体ID","实体名称",""),this.AddIcon("icon-layers","FrmDict"),this.TextBox2_NameNo("FrmBill","新建单据",this.FrmBillDesc,"Bill_","单据ID","单据名称",""),this.AddIcon("icon-notebook","FrmBill"),this.AddGroup("A","流程表单"),this.TextBox3_NameNoNote("0","经典表单",this.FoolFrm,"Frm_","表单ID","表单名称","存储表",""),this.AddIcon("icon-notebook","0"),this.TextBox3_NameNoNote("8","开发者表单",this.DevFrm,"Frm_","表单ID","表单名称","存储表",""),this.AddIcon("icon-calendar","8"),this.TextBox3_NameNoNote("10","章节表单",this.ChartFrm,"Frm_","表单ID","表单名称","存储表",""),this.TextBox3_NameNoNote("6","Vsto模模式Excel表单",this.HelpUn,"Frm_","表单ID","表单名称","存储表",""),this.AddIcon("icon-grid","6"),this.TextBox3_NameNoNote("9","Wps表单",this.HelpUn,"Frm_","表单ID","表单名称","存储表",""),this.TextBox2_NameNo("3","嵌入式表单",this.HelpUn,"Frm_","表单ID","表单名称","")})}GenerSorts(){return B(this,null,function*(){const t=new f;return yield t.Init(),yield t.RetrieveAll(),t})}Save_TextBox_X(t,D,_,w,h){return B(this,null,function*(){const s=_,r=w,l=h;if(t=="FrmDict"){const e=new T("BP.WF.HttpHandler.WF_Admin_CCFormDesigner");e.AddPara("TB_No",r),e.AddPara("TB_Name",s),e.AddPara("TB_PTable",l),e.AddPara("DDL_DBSrc","local"),e.AddPara("FK_FrmSort",D),e.AddPara("EntityType",2);const o=yield e.DoMethodReturnString("NewFrmGuide_Create");if(typeof o=="string"&&o.includes("err@")==!0)return new p(F.Error,o);yield u.CheckForm(r);const i="/#/WF/Designer/Form?FrmID="+r;return new p(F.OpenUrlByNewWindow,i)}if(t=="FrmBill"){const e=new T("BP.WF.HttpHandler.WF_Admin_CCFormDesigner");e.AddPara("TB_No",r),e.AddPara("TB_Name",s),e.AddPara("TB_PTable",l),e.AddPara("DDL_DBSrc","local"),e.AddPara("FK_FrmSort",D),e.AddPara("EntityType",1);const o=yield e.DoMethodReturnString("NewFrmGuide_Create");if(typeof o=="string"&&o.includes("err@")==!0)return new p(F.Error,o);yield u.CheckForm(r);const i=new g("BP.CCBill.FrmBill",r);yield i.RetrieveFromDBSources(),yield i.DoMethodReturnJSON("CheckEnityTypeAttrsFor_Bill");const x="/#/WF/Designer/Form?FrmID="+r;return new p(F.OpenUrlByNewWindow,x)}const d=new T("BP.WF.HttpHandler.WF_Admin_CCFormDesigner");d.AddPara("TB_No",r),d.AddPara("TB_Name",s),d.AddPara("TB_PTable",l),d.AddPara("DDL_FrmType",t),d.AddPara("FK_FrmSort",D);const N=yield d.DoMethodReturnString("NewFrmGuide_Create");if(typeof N=="string"){O(N,s);return}if(t=="10"){const e=new C;if(yield e.Retrieve("FrmID",r),e.length==0){const n=new P;n.Lab="节点1",n.FrmID=r,n.CtrlType="Dir",n.Idx=0,yield n.Insert();const o=new P;o.Lab="节点2",o.FrmID=r,o.CtrlType="Dir",o.ParentOID=n.OID,o.Idx=0,yield o.Insert();const i=new P;i.Lab="节点3",i.FrmID=r,i.CtrlType="Dir",i.ParentOID=n.OID,i.Idx=1,yield i.Insert()}}const I=N;if(typeof I=="string"&&I.includes("err@")==!0)return new p(F.Error,I);yield u.CheckForm(r);const A="/#/WF/Designer/Form?FrmID="+r;return new p(F.OpenUrlByNewWindow,A)})}}export{Pr as GPN_NewFrm};
