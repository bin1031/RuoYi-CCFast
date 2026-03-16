import"./wf-app-BffwM3uj.js";import{$s as e,CM as t,Fk as n,Fs as r,Ik as i,Sj as a,TM as o,Xh as s,_A as c,aM as l,bA as u,nM as d,od as f,sm as p,xj as m}from"./mobile-app-B7PGQM-Z.js";import"./ModuleLang-B8ODXMuC.js";import"./MenuLang-baWoM5kk.js";import"./MySystemLang-BnKOmp8q.js";import{t as h}from"./MySystem-D3U12KYr.js";var g=class{static SearchCond=`SearchCond`;static Link=`Link`;static QRCodeAddDict=`QRCodeAddDict`;static FlowNewEntity=`FlowNewEntity`;static Func=`Func`;static Bill=`Bill`;static LinkCollection=`LinkCollection`;static FlowEntityBatchStart=`FlowEntityBatchStart`},_=class extends a{constructor(){super(`GPN_Collection`),this.PageTitle=`新建列表组件`,this.ForEntityClassID=`TS.CCBill.Collection`}async Init(){let e=this.RefPKVal,t=new r(e);await t.Retrieve(),this.AddGroup(`A`,`无需集合支持`),this.TextBox2_NameNo(g.Link,`自定义链接`,this.DocsLink,``,`链接名称`,`URL链接`,`我的链接`),this.TextBox1_Name(g.QRCodeAddDict,`扫码填报`,this.DescQRCodeAddDict,`标签`,`扫码填报`);let n=`新建${t.Name}流程`;this.TextBox1_Name(g.FlowNewEntity,`注册/新增实体类流程`,this.FlowNewEntity,`流程名称`,n),this.AddGroup(`B`,`需要集合支持`);let i=d.SQLOfGpnCollection(this.RefPKVal);if(await new p().Retrieve(`MethodModel`,`Func`,`FrmID`,this.RefPKVal),this.SelectItemsByList(g.Func,`实体方法`,this.Desc100,!1,i),this.TextBox1_Name(g.Bill,`单据:批量发起(未解析)`,this.Docs0,`单据名称`,`出入证明`),this.TextBox2_NameNo(g.LinkCollection,`自定义链接`,this.Docs0,``,`链接标签`,`URL链接`,`我的链接`),t.EntityType!=1){let e=`批量发起:${t.Name}流程`;this.TextBox1_Name(g.FlowEntityBatchStart,`批量发起流程`,this.Docs0,`流程名称`,e)}}GenerSorts(e){return Promise.resolve([])}async Save_TextBox_X(r,a,d,p,_){if(r===g.Link){let t=new e;t.FrmID=this.RefPKVal,t.MethodID=`Link`,t.Mark=`Link`,t.Name=d,t.MethodModel=`Link`,t.UrlExt=p,t.Tag1=p,t.Icon=`icon-drop`,t.SetPara(`EnName`,`TS.CCBill.CollectionLink`),t.No=d+`_`+this.RefPKVal,t.Idx=100,await t.Insert();let n=c.UrlEn(t.GetParaString(`EnName`,``),t.No);return new m(l.GoToUrl,n)}if(r===g.QRCodeAddDict){let t=new e;t.FrmID=this.RefPKVal,t.MethodID=r,t.Mark=r,t.Name=d,t.MethodModel=r,t.SetPara(`EnName`,`TS.CCBill.CollectionQRCodeAddDict`),t.Icon=`icon-drop`,t.Idx=100,t.No=d+`_`+this.RefPKVal,await t.Insert();let n=c.UrlEn(t.GetParaString(`EnName`,``),t.No);return new m(l.GoToUrl,n)}let v=this.RefPKVal;v||=this.RequestVal(`FrmID`);let y=``;if(r===g.FlowNewEntity||r===g.FlowEntityBatchStart){let e=new f;if(await e.Retrieve(`FrmID`,v),e.filter(e=>e.MenuModel===`Bill`||e.MenuModel===`EntityNoName`||e.MenuModel===`Dict`).length==0)return new m(l.Error,`没有查询到关于FrmID=`+v+`菜单.`);let a=e[0],u=``,p=`CCFast`,_=``;o.CCBPMRunModel!=t.Single&&(p=`CCFast_`+n.OrgNo),y=a.SystemNo;let b=new h;b.No=y,await b.Retrieve(),u=b.Name,_=`低代码流程`;let x=new s;if(x.No=y,await x.IsExits()==0&&(x.No=p,await x.IsExits()==0&&(x.Name=_,o.CCBPMRunModel==t.Single?x.ParentNo=`1`:x.ParentNo=n.OrgNo,x.OrgNo=n.OrgNo,await x.Insert()),x.No=y,x.Name=u,o.CCBPMRunModel==t.Single?x.ParentNo=p:x.ParentNo=n.OrgNo,x.OrgNo=n.OrgNo,await x.Insert()),r===g.FlowNewEntity){let e=new i(`BP.CCBill.WF_CCBill_Admin_Collection`);e.AddPara(`FlowName`,d),e.AddPara(`Name`,d),e.AddPara(`FrmID`,v),e.AddPara(`FlowDevModel`,1),e.AddPara(`ModuleNo`,a.ModuleNo),e.AddPara(`SortNo`,x.No);let t=await e.DoMethodReturnString(`FlowNewEntity_Save`),n=c.UrlEn(`TS.CCBill.CollectionFlowNewEntity`,t);return new m(l.GoToUrl,n)}if(r===g.FlowEntityBatchStart){let e=new i(`BP.CCBill.WF_CCBill_Admin_Collection`);e.AddPara(`SortNo`,x.No),e.AddPara(`FlowName`,d),e.AddPara(`Name`,d),e.AddPara(`FrmID`,v),e.AddPara(`FlowDevModel`,1),e.AddPara(`ModuleNo`,a.ModuleNo),e.AddPara(`IsCanBatch`,1);let t=await e.DoMethodReturnString(`FlowEntityBatchStart_Save`);if(t.indexOf(`err@`)==0)return new m(l.Error,t);let n=c.UrlEn(`TS.CCBill.CollectionFlowNewEntity`,t);return new m(l.GoToUrl,n)}}if(r===g.Func){let t=new e;t.FrmID=this.RefPKVal,t.MethodID=d,t.Mark=r,t.Name=p,t.MethodModel=r,t.SetPara(`EnName`,`TS.CCBill.CollectionFunc`),t.Icon=`icon-energy`,t.Idx=100,t.No=d+`_`+this.RefPKVal,await t.Insert();let n=c.UrlEn(t.GetParaString(`EnName`,``),t.No);return new m(l.GoToUrl,n)}if(r===g.LinkCollection){let t=new e;t.FrmID=this.RefPKVal,t.MethodID=d,t.Mark=r,t.Name=p,t.MethodModel=r,t.SetPara(`EnName`,`TS.CCBill.CollectionLink`),t.Icon=`icon-energy`,t.Idx=100,t.No=u.GenerGUID(),await t.Insert();let n=c.UrlEn(t.GetParaString(`EnName`,``),t.No);return new m(l.GoToUrl,n)}return new m(l.Error,`没有判断的PageID:`+r)}DocsLink=`暂未开放`;FlowNewEntity=`
  #### 帮助
  - 比如：xxx登记、供应商申请、xx申请、入党申请、材料入库申请
  - 流程运行完毕后，就写入该条数据到实体列表中.
  #### 开发说明
  - 点击确定后，系统自动创建一个流程，并且开流程为绑定表单库的表单模式模式。
  - 该流程绑定的表单就是该实体表单
  - 用户发起流程实例就是直接在该表单上增加一笔记录，流程结束后，或者指定的节点结束后，该记录变为提交状态。
  `;Docs0=`
  
  #### 帮助
   - 该模式的表单定义是自由的,每个节点上都可以定义不同的表单方案. 
   - 每个节点上都可以灵活定义个性化的表单,而不需要统一管理. 
        
        `;Desc100=`暂未开放`;DocSelfUrl=`
  #### 帮助
   - 自定义URL菜单， 您可以使用右上角的下拉框选择自己要定义的菜单类型. 
   
   - 菜单连接： http://ccbpm.cn/MyUrl.htm  
   - 菜单连接： http://ccbpm.cn/MyUrl.htm  
   - 链接： /WF/Comm/Search.htm?EnsName=TS.ZS.Projcets 查询
   - 链接： /WF/Comm/Group.htm?EnsName=TS.ZS.Projcets  分析
   - 链接： /WF/MyFlow.htm?FK_Flow=001 发起指定的流程. 
   
   -  可以使用相对路径，也可以使用绝对路径。
   -  用户输入的Url:  http://ccbpm.cn/MyUrl.htm
   -  打开的Url : http://ccbpm.cn/MyUrl.htm?UserNo=xxxx&Token=xxxx。
   -  SID就类似于token, UserNo就是当前登录用户的编号。
   -  <img src="SelfUrl.png" class="HelpImg" />
  `;DescQRCodeAddDict=`
      扫码在手机上新建.
        `;Docs1=`
  
   #### 帮助
    - 该表单是固定格式的表单,可以展现4列6列展现. 
    - 使用批量设置审核组件的状态,来满足不同的审批需要,审核组件有启用禁用只读三个状态. 
    - 用于简单的表单审批场景,第1个节点填写表单,第2个节点之后表单都是只读的,使用审核组件填写审核意见. 
    - 优点:开发效率高,展现简洁,学习成本低,业务人员可以入手. 
    - 缺点:展示样式固定.
  `;Docs2=`
  
   #### 帮助
    - 该流程所有的节点都禁用了审核组件,审核信息写入到了审核分组里的字段里.
    - 流程在运动过程中,每个节点的人员都在当前节点上填写一些信息,走到最后一个节点才是完整的表单,所以整个表单就像累加起来的一样.
    - 我们把符合整个特征的流程,称为累加表单流程.
    
  `;Docs3=`
   #### 帮助
   
    - 第三方软件向特定的表 WF_Task 中写入数据，每写入一条数据系统就会自动发起一条流程。
    - ccBPM就会读取这张表来完成流程的发起,发起成功后就把这条记录设置成已经发起的状态。
    - 详见设置以及该表的结构参考操作手册.
    
  `};export{g as CollectionModel,_ as GPN_Collection};