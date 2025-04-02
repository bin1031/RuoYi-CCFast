var A=Object.defineProperty;var I=(c,s,o)=>s in c?A(c,s,{enumerable:!0,configurable:!0,writable:!0,value:o}):c[s]=o;var e=(c,s,o)=>I(c,typeof s!="symbol"?s+"":s,o);var y=(c,s,o)=>new Promise((N,a)=>{var d=l=>{try{m(o.next(l))}catch(t){a(t)}},S=l=>{try{m(o.throw(l))}catch(t){a(t)}},m=l=>l.done?N(l.value):Promise.resolve(l.value).then(d,S);m((o=o.apply(c,s)).next())});import{P as _,G as h,l as w,bk as x,C as R,W as P,H as U}from"./entry/index-DdcqAyfM-1743557192760.js";import{Menus as k}from"./Menu-y_h7HwLx.js";import{Collection as f}from"./Collection-CgPU_VuV.js";import{D as G}from"./DBAccess-DOVxkPkU.js";import{F as L}from"./FrmBill-BWLPpOBc.js";import{Methods as g}from"./Method-DRv3U_NA.js";import{GloComm as C}from"./GloComm-CEzuEPaV.js";import{FlowSort as K}from"./FlowSort-DztfJ5tJ.js";import{MySystem as O}from"./MySystem-BrTK8Yv-.js";import{b as V}from"./antd-sjPPzB7V.js";import"./vue-B6GVRDGm.js";import"./PCenter-Y1Rk_qMf.js";import"./PowerCenter-BpMqVGE8.js";import"./SFTable-BP5VkBdf.js";import"./SFDBSrc-nn98xxDy.js";import"./SFPara-BRsfx97o.js";import"./SFColumn-CixwXqkD.js";import"./MapAttr-DY6loZFI.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-CD3_17zK.js";import"./FrmAdm-jRQreKIU.js";import"./MapData-B4DpqbPE.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-CPTdXj4m.js";import"./PG_Group2Method-DtgIM72O.js";import"./PageBasePanelGroup-DEB8zMy9.js";import"./GroupMethod-C_289eGS.js";import"./FrmTrack-BRSzEjix.js";import"./SearchFKEnum-Bpcm2h3O.js";import"./GPE_ActiveDDL-Bk65U8dY.js";import"./PageBaseGroupEdit-Cp8ZmZHV.js";import"./Help-D0bDMZWg.js";import"./MapExt-CnYZs2m2.js";import"./GPEActiveDDLSFTable-B9Dpli62.js";import"./GPEActiveDDLSelfSetting-IgnzNPo-.js";import"./GPE_AutoFullDLL-CXhzK6ri.js";import"./GPEAutoFullDLL-BSOVJRUO.js";import"./GPEAutoFullDDLSFTable-Clp0tfMV.js";import"./DBRole-DgFoK1Dc.js";import"./GPE_FrmType-CUVO-Gpx.js";import"./Flow-L5KwW88X.js";import"./SelfCheck-Cn44ovEU.js";import"./ByEmpNo-p69v14TL.js";import"./MapExtSearchCol-BON0fM0Y.js";import"./FlowAdm-Muhey9Zd.js";import"./PG_Module2Menu-CI4aUZ9T.js";import"./Module-CUCr-cQI.js";import"./FrameworkExt-CCcdiwaa.js";import"./BaseEntityExt-3AR52S3C.js";import"./ModuleLang-DXtxQkj5.js";import"./MapFrmFool-mhPCa_BE.js";import"./GPE_PageLoadFullMainTable-8dEX7MsG.js";import"./PageLoadFull-VbjSWZ5v.js";import"./FrmPrintTemplate-CbF-sexH.js";import"./FrmPrintDB-CGLFGg1M.js";import"./MapDataVer-BSJeqb-f.js";import"./AttrString-Dg4JCjHn.js";import"./AttrHide-Bm1-ysOY.js";import"./AttrEnum-DJscm6Mi.js";import"./AttrNum-ClPEL-XQ.js";import"./AttrSFSQL-BnI_jcyA.js";import"./AttrDT-CsiPxYqk.js";import"./GPE_FrmReferencePanel-CuDQbv41.js";import"./GPN_FrmExpImp-RIKbPJrO.js";import"./Entity-CsELGegm.js";import"./Request-C8nEau1K.js";import"./form-hYZfruMU.js";import"./GroupField-CzaeOWzb.js";import"./EntityOID-B7nOucJI.js";import"./download-C224kWc0.js";import"./base64Conver-t-3tszFb.js";import"./BSEntities-BW_DkkU4.js";import"./Node-DB0jIem5.js";import"./EntityNodeID-CgnoLyS4.js";import"./GroupFieldLang-DlrNrIlu.js";import"./MapAttrLang-DPEaE43r.js";import"./MapDtlLang-inyPrx9I.js";import"./MapDtl-B2_EWuf7.js";import"./FrmAttachmentLang-DBaZows1.js";import"./FrmAttachment-BiscZbDI.js";import"./GPE_FrmBodySecret-D87XNH5K.js";import"./GPE_FrmWorkModel-CoKQast_.js";import"./SysEnumLang-Ba6dghBZ.js";import"./FrmOrg-DRmjjwOE.js";import"./MenuLang-BVi3oPFh.js";import"./MySystemLang-BbtRwoyS.js";class r{}e(r,"SearchCond","SearchCond"),e(r,"Link","Link"),e(r,"QRCodeAddDict","QRCodeAddDict"),e(r,"FlowNewEntity","FlowNewEntity"),e(r,"Func","Func"),e(r,"Bill","Bill"),e(r,"LinkCollection","LinkCollection"),e(r,"FlowEntityBatchStart","FlowEntityBatchStart");class uo extends _{constructor(){super("GPN_Collection");e(this,"DocsLink","暂未开放");e(this,"FlowNewEntity",`
  #### 帮助
  - 比如：xxx登记、供应商申请、xx申请、入党申请、材料入库申请
  - 流程运行完毕后，就写入该条数据到实体列表中.
  #### 开发说明
  - 点击确定后，系统自动创建一个流程，并且开流程为绑定表单库的表单模式模式。
  - 该流程绑定的表单就是该实体表单
  - 用户发起流程实例就是直接在该表单上增加一笔记录，流程结束后，或者指定的节点结束后，该记录变为提交状态。
  `);e(this,"Docs0",`
  
  #### 帮助
   - 该模式的表单定义是自由的,每个节点上都可以定义不同的表单方案. 
   - 每个节点上都可以灵活定义个性化的表单,而不需要统一管理. 
        
        `);e(this,"Desc100","暂未开放");e(this,"DocSelfUrl",`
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
  `);e(this,"DescQRCodeAddDict",`
      扫码在手机上新建.
        `);e(this,"Docs1",`
  
   #### 帮助
    - 该表单是固定格式的表单,可以展现4列6列展现. 
    - 使用批量设置审核组件的状态,来满足不同的审批需要,审核组件有启用禁用只读三个状态. 
    - 用于简单的表单审批场景,第1个节点填写表单,第2个节点之后表单都是只读的,使用审核组件填写审核意见. 
    - 优点:开发效率高,展现简洁,学习成本低,业务人员可以入手. 
    - 缺点:展示样式固定.
  `);e(this,"Docs2",`
  
   #### 帮助
    - 该流程所有的节点都禁用了审核组件,审核信息写入到了审核分组里的字段里.
    - 流程在运动过程中,每个节点的人员都在当前节点上填写一些信息,走到最后一个节点才是完整的表单,所以整个表单就像累加起来的一样.
    - 我们把符合整个特征的流程,称为累加表单流程.
    
  `);e(this,"Docs3",`
   #### 帮助
   
    - 第三方软件向特定的表 WF_Task 中写入数据，每写入一条数据系统就会自动发起一条流程。
    - ccBPM就会读取这张表来完成流程的发起,发起成功后就把这条记录设置成已经发起的状态。
    - 详见设置以及该表的结构参考操作手册.
    
  `);this.PageTitle="新建列表组件",this.ForEntityClassID="TS.CCBill.Collection"}Init(){return y(this,null,function*(){const o=this.RefPKVal,N=new L(o);yield N.Retrieve(),this.AddGroup("A","无需集合支持"),this.TextBox2_NameNo(r.Link,"自定义链接",this.DocsLink,"","链接名称","URL链接","我的链接"),this.TextBox1_Name(r.QRCodeAddDict,"扫码填报",this.DescQRCodeAddDict,"标签","扫码填报");const a=`新建${N.Name}流程`;this.TextBox1_Name(r.FlowNewEntity,"注册/新增实体类流程",this.FlowNewEntity,"流程名称",a),this.AddGroup("B","需要集合支持");const d=`SELECT No,Name FROM Frm_Method  WHERE MethodModel='Func' AND FrmID='${this.RefPKVal}' ORDER BY Idx  `;if(yield new g().Retrieve("MethodModel","Func","FrmID",this.RefPKVal),this.SelectItemsByList(r.Func,"实体方法",this.Desc100,!1,d),this.TextBox1_Name(r.Bill,"单据:批量发起(未解析)",this.Docs0,"单据名称","出入证明"),this.TextBox2_NameNo(r.LinkCollection,"自定义链接",this.Docs0,"","链接标签","URL链接","我的链接"),N.EntityType!=1){const m=`批量发起:${N.Name}流程`;this.TextBox1_Name(r.FlowEntityBatchStart,"批量发起流程",this.Docs0,"流程名称",m)}})}GenerSorts(o){return Promise.resolve([])}Save_TextBox_X(o,N,a,d,S){return y(this,null,function*(){if(o===r.Link){const t=new f;t.FrmID=this.RefPKVal,t.MethodID="Link",t.Mark="Link",t.Name=a,t.MethodModel="Link",t.UrlExt=d,t.Tag1=d,t.Icon="icon-drop",t.SetPara("EnName","TS.CCBill.CollectionLink"),t.No=a+"_"+this.RefPKVal,t.Idx=100,yield t.Insert();const p=C.UrlEn(t.GetParaString("EnName",""),t.No);return new h(w.GoToUrl,p)}if(o===r.QRCodeAddDict){const t=new f;t.FrmID=this.RefPKVal,t.MethodID=o,t.Mark=o,t.Name=a,t.MethodModel=o,t.SetPara("EnName","TS.CCBill.CollectionQRCodeAddDict"),t.Icon="icon-drop",t.Idx=100,t.No=a+"_"+this.RefPKVal,yield t.Insert();const p=C.UrlEn(t.GetParaString("EnName",""),t.No);return new h(w.GoToUrl,p)}let m=this.RefPKVal;m||(m=this.RequestVal("FrmID"));let l="";if(o===r.FlowNewEntity||o===r.FlowEntityBatchStart){const t=new k;if(yield t.Retrieve("FrmID",m),t.filter(i=>i.MenuModel==="Bill"||i.MenuModel==="EntityNoName"||i.MenuModel==="Dict").length==0){V.error("没有查询到关于FrmID="+m+"菜单.");return}const u=t[0];let D="",M="CCFast",T="";x.CCBPMRunModel!=R.Single&&(M="CCFast_"+P.OrgNo),l=u.SystemNo;const E=new O;E.No=l,yield E.Retrieve(),D=E.Name,T="低代码流程";const n=new K;if(n.No=l,(yield n.IsExits())==!1&&(n.No=M,(yield n.IsExits())==!1&&(n.Name=T,x.CCBPMRunModel==R.Single?n.ParentNo="1":n.ParentNo=P.OrgNo,n.OrgNo=P.OrgNo,yield n.Insert()),n.No=l,n.Name=D,x.CCBPMRunModel==R.Single?n.ParentNo=M:n.ParentNo=P.OrgNo,n.OrgNo=P.OrgNo,yield n.Insert()),o===r.FlowNewEntity){const i=new U("BP.CCBill.WF_CCBill_Admin_Collection");i.AddPara("FlowName",a),i.AddPara("Name",a),i.AddPara("FrmID",m),i.AddPara("FlowDevModel",1),i.AddPara("ModuleNo",u.ModuleNo),i.AddPara("SortNo",n.No);const F=yield i.DoMethodReturnString("FlowNewEntity_Save"),B=C.UrlEn("TS.CCBill.CollectionFlowNewEntity",F);return new h(w.GoToUrl,B)}if(o===r.FlowEntityBatchStart){const i=new U("BP.CCBill.WF_CCBill_Admin_Collection");i.AddPara("SortNo",n.No),i.AddPara("FlowName",a),i.AddPara("Name",a),i.AddPara("FrmID",m),i.AddPara("FlowDevModel",1),i.AddPara("ModuleNo",u.ModuleNo),i.AddPara("IsCanBatch",1);const F=yield i.DoMethodReturnString("FlowEntityBatchStart_Save");if(F.indexOf("err@")==0){alert(F);return}const B=C.UrlEn("TS.CCBill.CollectionFlowNewEntity",F);return new h(w.GoToUrl,B)}}if(o===r.Func){const t=new f;t.FrmID=this.RefPKVal,t.MethodID=a,t.Mark=o,t.Name=d,t.MethodModel=o,t.SetPara("EnName","TS.CCBill.CollectionFunc"),t.Icon="icon-energy",t.Idx=100,t.No=a+"_"+this.RefPKVal,yield t.Insert();const p=C.UrlEn(t.GetParaString("EnName",""),t.No);return new h(w.GoToUrl,p)}if(o===r.LinkCollection){const t=new f;t.FrmID=this.RefPKVal,t.MethodID=a,t.Mark=o,t.Name=d,t.MethodModel=o,t.SetPara("EnName","TS.CCBill.CollectionLink"),t.Icon="icon-energy",t.Idx=100,t.No=G.GenerGUID(),yield t.Insert();const p=C.UrlEn(t.GetParaString("EnName",""),t.No);return new h(w.GoToUrl,p)}alert("没有判断的PageID:"+o)})}}export{r as CollectionModel,uo as GPN_Collection};
