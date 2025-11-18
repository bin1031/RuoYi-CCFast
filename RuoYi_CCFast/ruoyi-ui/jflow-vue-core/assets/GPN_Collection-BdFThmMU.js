var A=Object.defineProperty;var _=(c,s,o)=>s in c?A(c,s,{enumerable:!0,configurable:!0,writable:!0,value:o}):c[s]=o;var e=(c,s,o)=>_(c,typeof s!="symbol"?s+"":s,o);var x=(c,s,o)=>new Promise((p,a)=>{var d=l=>{try{m(o.next(l))}catch(t){a(t)}},S=l=>{try{m(o.throw(l))}catch(t){a(t)}},m=l=>l.done?p(l.value):Promise.resolve(l.value).then(d,S);m((o=o.apply(c,s)).next())});import{V as G,O as I,t as h,G as w,k as C,bj as E,l as D,W as F,H as U,D as k}from"./entry/index-DY8n7aG7-1763381859104.js";import{Menus as L}from"./Menu-C3lWDvkJ.js";import{Collection as f}from"./Collection-wgFtEEft.js";import{F as V}from"./FrmBill-D8mwQ4hy.js";import{Methods as g}from"./Method-CCOtlJ1L.js";import{FlowSort as K}from"./FlowSort-CNZ4yCFX.js";import{MySystem as O}from"./MySystem-C-kkW9Mq.js";import{b as v}from"./antd-BlWSGu0I.js";import"./vue-D0O2LKXO.js";import"./PCenter-Bb3FjHHO.js";import"./PowerCenter-GRFYe0tz.js";import"./FrmAdm-tv8bWx2s.js";import"./MapData-DQ4XLzVf.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-DNgdWQr-.js";import"./PG_Group2Method-COC1irgz.js";import"./PageBasePanelGroup-C5aa49Fw.js";import"./GroupMethod-BUKWAK4l.js";import"./SearchFKEnum-BMk627PD.js";import"./GPE_ActiveDDL-CzW47vld.js";import"./PageBaseGroupEdit-CLMTjP9h.js";import"./Help-D0bDMZWg.js";import"./MapExt-5x8moZ35.js";import"./GPEActiveDDLSelfSetting2025-DQVgj1DW.js";import"./GPE_AutoFullDLL-CfiTvMbw.js";import"./GPEAutoFullDLL-Chh4ZEtP.js";import"./GPEAutoFullDDLSFTable-DBOrMiks.js";import"./DBRole-Bel-TS5-.js";import"./GPE_FrmType-BAjW3DSx.js";import"./Flow-DFkrUoN9.js";import"./SelfCheck-4T_j56qJ.js";import"./ByEmpNo-SBAc2-Lc.js";import"./MapExtSearchCol-BjzLcRaY.js";import"./FlowAdm-IbA2Nax_.js";import"./PG_Module2Menu-BpAjRhig.js";import"./Module-CZT5NQJH.js";import"./FrameworkExt-CCcdiwaa.js";import"./BaseEntityExt-3AR52S3C.js";import"./ModuleLang-BWbmvxvT.js";import"./MapFrmFool-D4Xy3wDm.js";import"./FrmPrintTemplate-D2raV6gU.js";import"./FrmPrintDB-CrW8pHpy.js";import"./MapDataVer-B7wScqlA.js";import"./AttrString-D9X9RzIP.js";import"./AttrHide-DrdwE54A.js";import"./AttrEnum-JUmEXqzO.js";import"./AttrNum-BWUbnjAH.js";import"./AttrSFSQL-D-YQW08d.js";import"./AttrDT-CzNNcDlt.js";import"./GPE_FrmReferencePanel-vM8t5DHT.js";import"./GPN_FrmExpImp-yEZWtjNo.js";import"./Entity-DtURphYK.js";import"./Request-CyuxwI1e.js";import"./GroupField-2ceeE4zT.js";import"./EntityOID-CyI5ppN8.js";import"./download-fH9o8ovm.js";import"./base64Conver-t-3tszFb.js";import"./BSEntities-BjO1Cakh.js";import"./Node-C1DQI_xo.js";import"./EntityNodeID-YbvEcpvC.js";import"./GroupFieldLang-CnF24XSO.js";import"./MapAttrLang-CkRQHRjN.js";import"./MapDtlLang-C_-WdxEC.js";import"./MapDtl-Bj7iML_z.js";import"./FrmAttachmentLang-B1mmA9Xa.js";import"./FrmAttachment-jPG-OUlQ.js";import"./GPE_FrmBodySecret-B_5GOQnj.js";import"./GPE_FrmWorkModel-BWmUTEag.js";import"./SysEnumLang-CUcm1onr.js";import"./GroupMethodLang-OP-KpCER.js";import"./MethodLang-7ssuHMky.js";import"./GPE_GenerDBSrcSearch-Dmyx8j5I.js";import"./GenerDBSrc-CEKu2Zmi.js";import"./FrmOrg-BptKAybF.js";import"./MenuLang-C0FB_ehP.js";import"./MySystemLang-RWZMBr15.js";class r{}e(r,"SearchCond","SearchCond"),e(r,"Link","Link"),e(r,"QRCodeAddDict","QRCodeAddDict"),e(r,"FlowNewEntity","FlowNewEntity"),e(r,"Func","Func"),e(r,"Bill","Bill"),e(r,"LinkCollection","LinkCollection"),e(r,"FlowEntityBatchStart","FlowEntityBatchStart");class No extends G{constructor(){super("GPN_Collection");e(this,"DocsLink","暂未开放");e(this,"FlowNewEntity",`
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
    
  `);this.PageTitle="新建列表组件",this.ForEntityClassID="TS.CCBill.Collection"}Init(){return x(this,null,function*(){const o=this.RefPKVal,p=new V(o);yield p.Retrieve(),this.AddGroup("A","无需集合支持"),this.TextBox2_NameNo(r.Link,"自定义链接",this.DocsLink,"","链接名称","URL链接","我的链接"),this.TextBox1_Name(r.QRCodeAddDict,"扫码填报",this.DescQRCodeAddDict,"标签","扫码填报");const a=`新建${p.Name}流程`;this.TextBox1_Name(r.FlowNewEntity,"注册/新增实体类流程",this.FlowNewEntity,"流程名称",a),this.AddGroup("B","需要集合支持");const d=I.SQLOfGpnCollection(this.RefPKVal);if(yield new g().Retrieve("MethodModel","Func","FrmID",this.RefPKVal),this.SelectItemsByList(r.Func,"实体方法",this.Desc100,!1,d),this.TextBox1_Name(r.Bill,"单据:批量发起(未解析)",this.Docs0,"单据名称","出入证明"),this.TextBox2_NameNo(r.LinkCollection,"自定义链接",this.Docs0,"","链接标签","URL链接","我的链接"),p.EntityType!=1){const m=`批量发起:${p.Name}流程`;this.TextBox1_Name(r.FlowEntityBatchStart,"批量发起流程",this.Docs0,"流程名称",m)}})}GenerSorts(o){return Promise.resolve([])}Save_TextBox_X(o,p,a,d,S){return x(this,null,function*(){if(o===r.Link){const t=new f;t.FrmID=this.RefPKVal,t.MethodID="Link",t.Mark="Link",t.Name=a,t.MethodModel="Link",t.UrlExt=d,t.Tag1=d,t.Icon="icon-drop",t.SetPara("EnName","TS.CCBill.CollectionLink"),t.No=a+"_"+this.RefPKVal,t.Idx=100,yield t.Insert();const N=h.UrlEn(t.GetParaString("EnName",""),t.No);return new w(C.GoToUrl,N)}if(o===r.QRCodeAddDict){const t=new f;t.FrmID=this.RefPKVal,t.MethodID=o,t.Mark=o,t.Name=a,t.MethodModel=o,t.SetPara("EnName","TS.CCBill.CollectionQRCodeAddDict"),t.Icon="icon-drop",t.Idx=100,t.No=a+"_"+this.RefPKVal,yield t.Insert();const N=h.UrlEn(t.GetParaString("EnName",""),t.No);return new w(C.GoToUrl,N)}let m=this.RefPKVal;m||(m=this.RequestVal("FrmID"));let l="";if(o===r.FlowNewEntity||o===r.FlowEntityBatchStart){const t=new L;if(yield t.Retrieve("FrmID",m),t.filter(i=>i.MenuModel==="Bill"||i.MenuModel==="EntityNoName"||i.MenuModel==="Dict").length==0){v.error("没有查询到关于FrmID="+m+"菜单.");return}const u=t[0];let R="",M="CCFast",T="";E.CCBPMRunModel!=D.Single&&(M="CCFast_"+F.OrgNo),l=u.SystemNo;const B=new O;B.No=l,yield B.Retrieve(),R=B.Name,T="低代码流程";const n=new K;if(n.No=l,(yield n.IsExits())==!1&&(n.No=M,(yield n.IsExits())==!1&&(n.Name=T,E.CCBPMRunModel==D.Single?n.ParentNo="1":n.ParentNo=F.OrgNo,n.OrgNo=F.OrgNo,yield n.Insert()),n.No=l,n.Name=R,E.CCBPMRunModel==D.Single?n.ParentNo=M:n.ParentNo=F.OrgNo,n.OrgNo=F.OrgNo,yield n.Insert()),o===r.FlowNewEntity){const i=new U("BP.CCBill.WF_CCBill_Admin_Collection");i.AddPara("FlowName",a),i.AddPara("Name",a),i.AddPara("FrmID",m),i.AddPara("FlowDevModel",1),i.AddPara("ModuleNo",u.ModuleNo),i.AddPara("SortNo",n.No);const P=yield i.DoMethodReturnString("FlowNewEntity_Save"),y=h.UrlEn("TS.CCBill.CollectionFlowNewEntity",P);return new w(C.GoToUrl,y)}if(o===r.FlowEntityBatchStart){const i=new U("BP.CCBill.WF_CCBill_Admin_Collection");i.AddPara("SortNo",n.No),i.AddPara("FlowName",a),i.AddPara("Name",a),i.AddPara("FrmID",m),i.AddPara("FlowDevModel",1),i.AddPara("ModuleNo",u.ModuleNo),i.AddPara("IsCanBatch",1);const P=yield i.DoMethodReturnString("FlowEntityBatchStart_Save");if(P.indexOf("err@")==0){alert(P);return}const y=h.UrlEn("TS.CCBill.CollectionFlowNewEntity",P);return new w(C.GoToUrl,y)}}if(o===r.Func){const t=new f;t.FrmID=this.RefPKVal,t.MethodID=a,t.Mark=o,t.Name=d,t.MethodModel=o,t.SetPara("EnName","TS.CCBill.CollectionFunc"),t.Icon="icon-energy",t.Idx=100,t.No=a+"_"+this.RefPKVal,yield t.Insert();const N=h.UrlEn(t.GetParaString("EnName",""),t.No);return new w(C.GoToUrl,N)}if(o===r.LinkCollection){const t=new f;t.FrmID=this.RefPKVal,t.MethodID=a,t.Mark=o,t.Name=d,t.MethodModel=o,t.SetPara("EnName","TS.CCBill.CollectionLink"),t.Icon="icon-energy",t.Idx=100,t.No=k.GenerGUID(),yield t.Insert();const N=h.UrlEn(t.GetParaString("EnName",""),t.No);return new w(C.GoToUrl,N)}alert("没有判断的PageID:"+o)})}}export{r as CollectionModel,No as GPN_Collection};
