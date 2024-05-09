var R=Object.defineProperty;var y=(s,m,o)=>m in s?R(s,m,{enumerable:!0,configurable:!0,writable:!0,value:o}):s[m]=o;var i=(s,m,o)=>(y(s,typeof m!="symbol"?m+"":m,o),o);var E=(s,m,o)=>new Promise((N,a)=>{var c=r=>{try{t(o.next(r))}catch(l){a(l)}},P=r=>{try{t(o.throw(r))}catch(l){a(l)}},t=r=>r.done?N(r.value):Promise.resolve(r.value).then(c,P);t((o=o.apply(s,m)).next())});import{PageBaseGroupNew as T,GPNReturnObj as p,GPNReturnType as w}from"./PageBaseGroupNew-C1f2Dqas.js";import{W as M,C as U,H as B}from"./entry/index-BSHCvnYS-1715227668914.js";import{Menus as x}from"./Menu-fPCXzBZJ.js";import{Collection as C}from"./Collection-DaKQMKbJ.js";import A from"./DBAccess-Doz6vvk5.js";import I from"./BSEntity-BjZ0MsOq.js";import{F as _}from"./FrmDict-gBzX68cE.js";import{Methods as k}from"./Method-BppZUyct.js";import{GloComm as F}from"./GloComm-DbmZApo7.js";import{FlowSort as G,FlowSorts as L}from"./FlowSort-2xr-sISU.js";import"./Group-D-E0jV6Y.js";import"./Page-BJaEdL3h.js";import"./EnumLab-mdeofZu2.js";import"./vue-BELWaG5H.js";import"./antd-CNeq-Lum.js";import"./EntityNoName-0NWMTgM7.js";import"./Entities-CcpKESzn.js";import"./UAC-BLq0l7mQ.js";import"./Map-DaJJGl-W.js";import"./Attrs-B3EJItRE.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-5-n6SgZE.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-BCt6vpgE.js";import"./EnMapExt-DiN_7kQJ.js";import"./EntityMyPK-CjrjYcEL.js";import"./Events-D9tOL1Ad.js";import"./PCenter-t5byzw2A.js";import"./PowerCenter-BUePp9gt.js";import"./FrmAdm-M4QEbXcK.js";import"./MapData-69kiXywB.js";import"./EnumLab-s73159Ri.js";import"./FrmTrack-BN2ze9dg.js";import"./SysEvent-rND-dzze.js";import"./PG_Group2Method-D5zIaQtU.js";import"./PageBasePanelGroup-DI3hew9W.js";import"./GroupMethod-8icrLPvH.js";import"./PageBaseGroupEdit-Bitqs7Cb.js";import"./Help-B-ydULcp.js";import"./SearchFKEnum-Btqauh02.js";import"./GPE_ActiveDDL-rcCns1bt.js";import"./GPEActiveDDLSFTable-Bnyl-q7s.js";import"./GPEActiveDDLSelfSetting-nUwfGUYg.js";import"./GPE_AutoFullDLL-gdNMect6.js";import"./GPEAutoFullDLL-CDEqRjba.js";import"./GPEAutoFullDDLSFTable-BQpNE26T.js";import"./DBRole-Bq4xzCTY.js";import"./RecReadonly-DU7O_GzS.js";import"./GPE_FrmType-l_krtfv2.js";import"./EntityTree-DTBGwb7e.js";import"./assign-B_xHR-zt.js";import"./FlowAdm-DTK5tx-5.js";import"./Sort-BQypaQFq.js";class e{}i(e,"SearchCond","SearchCond"),i(e,"Link","Link"),i(e,"QRCodeAddDict","QRCodeAddDict"),i(e,"FlowNewEntity","FlowNewEntity"),i(e,"Func","Func"),i(e,"Bill","Bill"),i(e,"LinkCollection","LinkCollection"),i(e,"FlowEntityBatchStart","FlowEntityBatchStart");class Wt extends T{constructor(){super("GPN_Collection");i(this,"DocsLink","暂未开放");i(this,"FlowNewEntity",`
  #### 帮助
  - 比如：xxx登记、供应商申请、xx申请、入党申请、材料入库申请
  - 流程运行完毕后，就写入该条数据到实体列表中.
  #### 开发说明
  - 点击确定后，系统自动创建一个流程，并且开流程为绑定表单库的表单模式模式。
  - 该流程绑定的表单就是该实体表单
  - 用户发起流程实例就是直接在该表单上增加一笔记录，流程结束后，或者指定的节点结束后，该记录变为提交状态。
  `);i(this,"Docs0",`
  
  #### 帮助
   - 该模式的表单定义是自由的,每个节点上都可以定义不同的表单方案. 
   - 每个节点上都可以灵活定义个性化的表单,而不需要统一管理. 
        
        `);i(this,"Desc100","暂未开放");i(this,"DocSelfUrl",`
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
  `);i(this,"DescQRCodeAddDict",`
      扫码在手机上新建.
        `);i(this,"Docs1",`
  
   #### 帮助
    - 该表单是固定格式的表单,可以展现4列6列展现. 
    - 使用批量设置审核组件的状态,来满足不同的审批需要,审核组件有启用禁用只读三个状态. 
    - 用于简单的表单审批场景,第1个节点填写表单,第2个节点之后表单都是只读的,使用审核组件填写审核意见. 
    - 优点:开发效率高,展现简洁,学习成本低,业务人员可以入手. 
    - 缺点:展示样式固定.
        `);i(this,"Docs2",`
  
   #### 帮助
    - 该流程所有的节点都禁用了审核组件,审核信息写入到了审核分组里的字段里.
    - 流程在运动过程中,每个节点的人员都在当前节点上填写一些信息,走到最后一个节点才是完整的表单,所以整个表单就像累加起来的一样.
    - 我们把符合整个特征的流程,称为累加表单流程.
    
  `);i(this,"Docs3",`
   #### 帮助
   
    - 第三方软件向特定的表 WF_Task 中写入数据，每写入一条数据系统就会自动发起一条流程。
    - ccBPM就会读取这张表来完成流程的发起,发起成功后就把这条记录设置成已经发起的状态。
    - 详见设置以及该表的结构参考操作手册.
    
  `);this.PageTitle="新建列表组件",this.ForEntityClassID="TS.CCBill.Collection"}Init(){return E(this,null,function*(){const o=this.RefPKVal,N=new _(o);yield N.Retrieve(),this.AddGroup("A","无需集合支持"),this.TextBox2_NameNo(e.Link,"自定义链接",this.DocsLink,"","链接名称","URL链接","我的链接"),this.TextBox1_Name(e.QRCodeAddDict,"扫码填报",this.DescQRCodeAddDict,"标签","扫码填报");const a=`新建${N.Name}流程`;this.TextBox1_Name(e.FlowNewEntity,"注册/新增实体类流程",this.FlowNewEntity,"流程名称",a),this.AddGroup("B","需要集合支持");const c=`SELECT No,Name FROM Frm_Method  WHERE MethodModel='Func' AND FrmID='${this.RefPKVal}' ORDER BY Idx  `;yield new k().Retrieve("MethodModel","Func","FrmID",this.RefPKVal),this.SelectItemsByList(e.Func,"实体方法",this.Desc100,!1,c),this.TextBox1_Name(e.Bill,"单据:批量发起(未解析)",this.Docs0,"单据名称","出入证明"),this.TextBox2_NameNo(e.LinkCollection,"自定义链接",this.Docs0,"","链接标签","URL链接","我的链接");const t=`批量发起:${N.Name}流程`;this.TextBox1_Name(e.FlowEntityBatchStart,"批量发起流程",this.Docs0,"流程名称",t)})}GenerSorts(o){return Promise.resolve([])}Save_TextBox_X(o,N,a,c,P){return E(this,null,function*(){if(o===e.Link){const t=new C;t.FrmID=this.RefPKVal,t.MethodID="Link",t.Mark="Link",t.Name=a,t.MethodModel="Link",t.UrlExt=c,t.Tag1=c,t.Icon="icon-drop",t.SetPara("EnName","TS.CCBill.CollectionLink"),t.Idx=100,yield t.Insert();const r=F.UrlEn(t.GetParaString("EnName",""),t.No);return new p(w.GoToUrl,r)}if(o===e.QRCodeAddDict){const t=new C;t.FrmID=this.RefPKVal,t.MethodID=o,t.Mark=o,t.Name=a,t.MethodModel=o,t.SetPara("EnName","TS.CCBill.CollectionQRCodeAddDict"),t.Icon="icon-drop",t.Idx=100,yield t.Insert();const r=F.UrlEn(t.GetParaString("EnName",""),t.No);return new p(w.GoToUrl,r)}if(o===e.FlowNewEntity){const t=this.RefPKVal,r=new x;let l=yield r.Retrieve("FrmID",t,"MenuModel","Dict");if(l==0){alert("没有查询到菜单.");return}const h=r[0],d=new G(h.No);if(l=yield d.RetrieveFromDBSources(),l==0){let S="0";if(M.CCBPMRunModel!=U.Single)S=M.OrgNo;else{const D=new L;if(l=yield D.Retrieve("ParentNo","0"),l==0){alert("没有查询到流程根目录.");return}S=D[0].No}d.No=h.No,d.Name=h.Name,d.ParentNo=S,d.Insert()}const n=new B("BP.CCBill.WF_CCBill_Admin_Collection");n.AddPara("FlowName",a),n.AddPara("Name",a),n.AddPara("FrmID",t),n.AddPara("FlowDevModel",1),n.AddPara("ModuleNo",h.ModuleNo),n.AddPara("SortNo",d.No);const u=yield n.DoMethodReturnString("FlowNewEntity_Save"),f=F.UrlEn("TS.CCBill.CollectionFlowNewEntity",u);return new p(w.GoToUrl,f)}if(o===e.FlowEntityBatchStart){const t=this.RefPKVal,r=new x;if((yield r.Retrieve("FrmID",t,"MenuModel","Dict"))==0){alert("没有查询到菜单.");return}const h=r[0],d=new I("BP.Sys.MapData",t),n=new B("BP.CCBill.WF_CCBill_Admin_Collection");n.AddPara("SortNo",d.FK_FormTree),n.AddPara("FlowName",a),n.AddPara("Name",a),n.AddPara("FrmID",t),n.AddPara("FlowDevModel",1),n.AddPara("ModuleNo",h.ModuleNo),n.AddPara("IsCanBatch",1);const u=yield n.DoMethodReturnString("FlowEntityBatchStart_Save");if(u.indexOf("err@")==0){alert(u);return}const f=F.UrlEn("TS.CCBill.CollectionFlowNewEntity",u);return new p(w.GoToUrl,f)}if(o===e.Func){const t=new C;t.FrmID=this.RefPKVal,t.MethodID=a,t.Mark=o,t.Name=c,t.MethodModel=o,t.SetPara("EnName","TS.CCBill.CollectionFunc"),t.Icon="icon-energy",t.Idx=100,t.No=a+"_"+this.RefPKVal,yield t.Insert();const r=F.UrlEn(t.GetParaString("EnName",""),t.No);return new p(w.GoToUrl,r)}if(o===e.LinkCollection){const t=new C;t.FrmID=this.RefPKVal,t.MethodID=a,t.Mark=o,t.Name=c,t.MethodModel=o,t.SetPara("EnName","TS.CCBill.CollectionLink"),t.Icon="icon-energy",t.Idx=100,t.MyPK=A.GenerGUID(),yield t.Insert();const r=F.UrlEn(t.GetParaString("EnName",""),t.No);return new p(w.GoToUrl,r)}alert("没有判断的PageID:"+o)})}}export{e as CollectionModel,Wt as GPN_Collection};
