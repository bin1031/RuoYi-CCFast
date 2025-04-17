var A=Object.defineProperty;var I=(c,s,o)=>s in c?A(c,s,{enumerable:!0,configurable:!0,writable:!0,value:o}):c[s]=o;var e=(c,s,o)=>I(c,typeof s!="symbol"?s+"":s,o);var y=(c,s,o)=>new Promise((N,m)=>{var d=l=>{try{a(o.next(l))}catch(t){m(t)}},S=l=>{try{a(o.throw(l))}catch(t){m(t)}},a=l=>l.done?N(l.value):Promise.resolve(l.value).then(d,S);a((o=o.apply(c,s)).next())});import{P as _,G as h,l as w,bk as x,C as R,W as P,H as U}from"./entry/index-UPvV1eud-1744855712139.js";import{Menus as k}from"./Menu-D7uPS5x5.js";import{Collection as f}from"./Collection-DT0aPGaP.js";import{D as G}from"./DBAccess-C4BVhNyY.js";import{F as L}from"./FrmBill-BEOdwExo.js";import{Methods as g}from"./Method-4v3IhUte.js";import{GloComm as C}from"./GloComm-C0mZ-cog.js";import{FlowSort as K}from"./FlowSort-A8OCD7U2.js";import{MySystem as O}from"./MySystem-DKKljf9g.js";import{b as V}from"./antd-CuKVyN6-.js";import"./vue-DEq9IAYv.js";import"./PCenter-B0Es-7kB.js";import"./PowerCenter-OzHxRqfA.js";import"./SFTable-BAPQE70w.js";import"./SFDBSrc-BXTNwHWr.js";import"./SFPara-De14j-ew.js";import"./SFColumn-BQ49BbaL.js";import"./DataBankBase-CesfW9TG.js";import"./MapAttr-CqupD4Td.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-CD3_17zK.js";import"./FrmAdm-DOiATmEm.js";import"./MapData-B1KZs4To.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-DO2ODVTE.js";import"./PG_Group2Method-CUML7HyE.js";import"./PageBasePanelGroup-Z91dWcWK.js";import"./GroupMethod-Q8rY37BA.js";import"./FrmTrack-D07gdNul.js";import"./SearchFKEnum-Bde0Pa0b.js";import"./GPE_ActiveDDL-CiKX0Nwk.js";import"./PageBaseGroupEdit-CMX21smB.js";import"./Help-D0bDMZWg.js";import"./MapExt-C0iHfkDs.js";import"./GPEActiveDDLSFTable-DjW17-cg.js";import"./GPEActiveDDLSelfSetting-Cjs4UQAA.js";import"./GPE_AutoFullDLL-ptQEG_f6.js";import"./GPEAutoFullDLL-DoDvmYOM.js";import"./GPEAutoFullDDLSFTable-DjapHg8Y.js";import"./DBRole-DgvEDy9N.js";import"./GPE_FrmType-GnrMTLW_.js";import"./Flow-D_sN3E8W.js";import"./SelfCheck-C_x5vOB0.js";import"./ByEmpNo-CUp3Ohn2.js";import"./MapExtSearchCol-A8N3F3Uf.js";import"./FlowAdm-Cnz5ooSh.js";import"./PG_Module2Menu-DRMHjhlh.js";import"./Module-BcYsGPOT.js";import"./FrameworkExt-CCcdiwaa.js";import"./BaseEntityExt-3AR52S3C.js";import"./ModuleLang-D--rFcsZ.js";import"./MapFrmFool-Xk8RYI5L.js";import"./GPE_PageLoadFullMainTable-CcFbxzYN.js";import"./PageLoadFull-B_TX-clC.js";import"./FrmPrintTemplate-91QHwomm.js";import"./FrmPrintDB-DCTl6GCo.js";import"./MapDataVer-4Kh5exb7.js";import"./AttrString-jfvt3mSl.js";import"./AttrHide-5-MOn-m1.js";import"./AttrEnum-BA3eLsBc.js";import"./AttrNum-CfA-_8mb.js";import"./AttrSFSQL-CJpespjD.js";import"./AttrDT-DWnQwyoj.js";import"./GPE_FrmReferencePanel-Y-MsO_Ei.js";import"./GPN_FrmExpImp-Bo1oP4fR.js";import"./Entity-BdGSpyl9.js";import"./Request-BRD9zhIr.js";import"./form-B9PcnH0C.js";import"./GroupField-D0KU8ulA.js";import"./EntityOID-Cl1gh9_h.js";import"./download-WakCkM30.js";import"./base64Conver-t-3tszFb.js";import"./BSEntities-D9ea5GkS.js";import"./Node-lxDFnwzE.js";import"./EntityNodeID-BP3E72PY.js";import"./GroupFieldLang-B5uBTnGG.js";import"./MapAttrLang-Cx4-YXdO.js";import"./MapDtlLang-K51hG-FP.js";import"./MapDtl-COisd0k8.js";import"./FrmAttachmentLang-BkUcPAQZ.js";import"./FrmAttachment-DV7TYEF6.js";import"./GPE_FrmBodySecret-BJeLCUXb.js";import"./GPE_FrmWorkModel-BJTedeeJ.js";import"./SysEnumLang-DEiqEwsr.js";import"./FrmOrg-B5_1OC-y.js";import"./MenuLang-BQi2u2Iz.js";import"./MySystemLang-CKYzFMY3.js";class r{}e(r,"SearchCond","SearchCond"),e(r,"Link","Link"),e(r,"QRCodeAddDict","QRCodeAddDict"),e(r,"FlowNewEntity","FlowNewEntity"),e(r,"Func","Func"),e(r,"Bill","Bill"),e(r,"LinkCollection","LinkCollection"),e(r,"FlowEntityBatchStart","FlowEntityBatchStart");class Mo extends _{constructor(){super("GPN_Collection");e(this,"DocsLink","暂未开放");e(this,"FlowNewEntity",`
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
    
  `);this.PageTitle="新建列表组件",this.ForEntityClassID="TS.CCBill.Collection"}Init(){return y(this,null,function*(){const o=this.RefPKVal,N=new L(o);yield N.Retrieve(),this.AddGroup("A","无需集合支持"),this.TextBox2_NameNo(r.Link,"自定义链接",this.DocsLink,"","链接名称","URL链接","我的链接"),this.TextBox1_Name(r.QRCodeAddDict,"扫码填报",this.DescQRCodeAddDict,"标签","扫码填报");const m=`新建${N.Name}流程`;this.TextBox1_Name(r.FlowNewEntity,"注册/新增实体类流程",this.FlowNewEntity,"流程名称",m),this.AddGroup("B","需要集合支持");const d=`SELECT No,Name FROM Frm_Method  WHERE MethodModel='Func' AND FrmID='${this.RefPKVal}' ORDER BY Idx  `;if(yield new g().Retrieve("MethodModel","Func","FrmID",this.RefPKVal),this.SelectItemsByList(r.Func,"实体方法",this.Desc100,!1,d),this.TextBox1_Name(r.Bill,"单据:批量发起(未解析)",this.Docs0,"单据名称","出入证明"),this.TextBox2_NameNo(r.LinkCollection,"自定义链接",this.Docs0,"","链接标签","URL链接","我的链接"),N.EntityType!=1){const a=`批量发起:${N.Name}流程`;this.TextBox1_Name(r.FlowEntityBatchStart,"批量发起流程",this.Docs0,"流程名称",a)}})}GenerSorts(o){return Promise.resolve([])}Save_TextBox_X(o,N,m,d,S){return y(this,null,function*(){if(o===r.Link){const t=new f;t.FrmID=this.RefPKVal,t.MethodID="Link",t.Mark="Link",t.Name=m,t.MethodModel="Link",t.UrlExt=d,t.Tag1=d,t.Icon="icon-drop",t.SetPara("EnName","TS.CCBill.CollectionLink"),t.No=m+"_"+this.RefPKVal,t.Idx=100,yield t.Insert();const p=C.UrlEn(t.GetParaString("EnName",""),t.No);return new h(w.GoToUrl,p)}if(o===r.QRCodeAddDict){const t=new f;t.FrmID=this.RefPKVal,t.MethodID=o,t.Mark=o,t.Name=m,t.MethodModel=o,t.SetPara("EnName","TS.CCBill.CollectionQRCodeAddDict"),t.Icon="icon-drop",t.Idx=100,t.No=m+"_"+this.RefPKVal,yield t.Insert();const p=C.UrlEn(t.GetParaString("EnName",""),t.No);return new h(w.GoToUrl,p)}let a=this.RefPKVal;a||(a=this.RequestVal("FrmID"));let l="";if(o===r.FlowNewEntity||o===r.FlowEntityBatchStart){const t=new k;if(yield t.Retrieve("FrmID",a),t.filter(i=>i.MenuModel==="Bill"||i.MenuModel==="EntityNoName"||i.MenuModel==="Dict").length==0){V.error("没有查询到关于FrmID="+a+"菜单.");return}const u=t[0];let D="",M="CCFast",T="";x.CCBPMRunModel!=R.Single&&(M="CCFast_"+P.OrgNo),l=u.SystemNo;const E=new O;E.No=l,yield E.Retrieve(),D=E.Name,T="低代码流程";const n=new K;if(n.No=l,(yield n.IsExits())==!1&&(n.No=M,(yield n.IsExits())==!1&&(n.Name=T,x.CCBPMRunModel==R.Single?n.ParentNo="1":n.ParentNo=P.OrgNo,n.OrgNo=P.OrgNo,yield n.Insert()),n.No=l,n.Name=D,x.CCBPMRunModel==R.Single?n.ParentNo=M:n.ParentNo=P.OrgNo,n.OrgNo=P.OrgNo,yield n.Insert()),o===r.FlowNewEntity){const i=new U("BP.CCBill.WF_CCBill_Admin_Collection");i.AddPara("FlowName",m),i.AddPara("Name",m),i.AddPara("FrmID",a),i.AddPara("FlowDevModel",1),i.AddPara("ModuleNo",u.ModuleNo),i.AddPara("SortNo",n.No);const F=yield i.DoMethodReturnString("FlowNewEntity_Save"),B=C.UrlEn("TS.CCBill.CollectionFlowNewEntity",F);return new h(w.GoToUrl,B)}if(o===r.FlowEntityBatchStart){const i=new U("BP.CCBill.WF_CCBill_Admin_Collection");i.AddPara("SortNo",n.No),i.AddPara("FlowName",m),i.AddPara("Name",m),i.AddPara("FrmID",a),i.AddPara("FlowDevModel",1),i.AddPara("ModuleNo",u.ModuleNo),i.AddPara("IsCanBatch",1);const F=yield i.DoMethodReturnString("FlowEntityBatchStart_Save");if(F.indexOf("err@")==0){alert(F);return}const B=C.UrlEn("TS.CCBill.CollectionFlowNewEntity",F);return new h(w.GoToUrl,B)}}if(o===r.Func){const t=new f;t.FrmID=this.RefPKVal,t.MethodID=m,t.Mark=o,t.Name=d,t.MethodModel=o,t.SetPara("EnName","TS.CCBill.CollectionFunc"),t.Icon="icon-energy",t.Idx=100,t.No=m+"_"+this.RefPKVal,yield t.Insert();const p=C.UrlEn(t.GetParaString("EnName",""),t.No);return new h(w.GoToUrl,p)}if(o===r.LinkCollection){const t=new f;t.FrmID=this.RefPKVal,t.MethodID=m,t.Mark=o,t.Name=d,t.MethodModel=o,t.SetPara("EnName","TS.CCBill.CollectionLink"),t.Icon="icon-energy",t.Idx=100,t.No=G.GenerGUID(),yield t.Insert();const p=C.UrlEn(t.GetParaString("EnName",""),t.No);return new h(w.GoToUrl,p)}alert("没有判断的PageID:"+o)})}}export{r as CollectionModel,Mo as GPN_Collection};
