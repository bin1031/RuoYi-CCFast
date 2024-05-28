var R=Object.defineProperty;var y=(c,s,o)=>s in c?R(c,s,{enumerable:!0,configurable:!0,writable:!0,value:o}):c[s]=o;var n=(c,s,o)=>(y(c,typeof s!="symbol"?s+"":s,o),o);var E=(c,s,o)=>new Promise((N,a)=>{var m=e=>{try{t(o.next(e))}catch(l){a(l)}},S=e=>{try{t(o.throw(e))}catch(l){a(l)}},t=e=>e.done?N(e.value):Promise.resolve(e.value).then(m,S);t((o=o.apply(c,s)).next())});import{aX as T,aq as w,ar as F,W as D,C as U,aB as A,H as M}from"./entry/index-BMprQAxk-1716860382361.js";import{Menus as x}from"./Menu-DT8sMggw.js";import{Collection as P}from"./Collection-CL88Toku.js";import I from"./DBAccess-CX4JAwUY.js";import{F as _}from"./FrmDict-juV6Fjfa.js";import{Methods as k}from"./Method-Dsi6iNVV.js";import{GloComm as u}from"./GloComm-n4PI6Zjh.js";import{FlowSort as G,FlowSorts as L}from"./FlowSort-Dzx-e-0K.js";import"./vue-BELWaG5H.js";import"./antd-Bp9C0Vyj.js";import"./PCenter-BJkYP7wC.js";import"./PowerCenter-D085IZe2.js";import"./FrmAdm-CEthAUHd.js";import"./MapData-Dz24oSb1.js";import"./EnumLab-s73159Ri.js";import"./FrmTrack-Bi4qlqtw.js";import"./SysEvent-Bx_XxiEg.js";import"./PG_Group2Method-GilhrrX2.js";import"./PageBasePanelGroup-CKGka-my.js";import"./GroupMethod-cQ6hlxMz.js";import"./PageBaseGroupEdit-2OXnnMC6.js";import"./Help-B-ydULcp.js";import"./SearchFKEnum-Dw26_Ln0.js";import"./GPE_ActiveDDL-5AjvQhtW.js";import"./GPEActiveDDLSFTable-DVXHqQC9.js";import"./GPEActiveDDLSelfSetting-BNHSxJqv.js";import"./GPE_AutoFullDLL-CyIBoLVM.js";import"./GPEAutoFullDLL-CtHhAGxh.js";import"./GPEAutoFullDDLSFTable-Bo5seo2I.js";import"./DBRole-Dh68p_2o.js";import"./RecReadonly-Dq_M1tz9.js";import"./GPE_FrmType-BTpHfvZZ.js";import"./FlowAdm-Cbw4Fps1.js";import"./Sort-C7rqUCts.js";class r{}n(r,"SearchCond","SearchCond"),n(r,"Link","Link"),n(r,"QRCodeAddDict","QRCodeAddDict"),n(r,"FlowNewEntity","FlowNewEntity"),n(r,"Func","Func"),n(r,"Bill","Bill"),n(r,"LinkCollection","LinkCollection"),n(r,"FlowEntityBatchStart","FlowEntityBatchStart");class St extends T{constructor(){super("GPN_Collection");n(this,"DocsLink","暂未开放");n(this,"FlowNewEntity",`
  #### 帮助
  - 比如：xxx登记、供应商申请、xx申请、入党申请、材料入库申请
  - 流程运行完毕后，就写入该条数据到实体列表中.
  #### 开发说明
  - 点击确定后，系统自动创建一个流程，并且开流程为绑定表单库的表单模式模式。
  - 该流程绑定的表单就是该实体表单
  - 用户发起流程实例就是直接在该表单上增加一笔记录，流程结束后，或者指定的节点结束后，该记录变为提交状态。
  `);n(this,"Docs0",`
  
  #### 帮助
   - 该模式的表单定义是自由的,每个节点上都可以定义不同的表单方案. 
   - 每个节点上都可以灵活定义个性化的表单,而不需要统一管理. 
        
        `);n(this,"Desc100","暂未开放");n(this,"DocSelfUrl",`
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
  `);n(this,"DescQRCodeAddDict",`
      扫码在手机上新建.
        `);n(this,"Docs1",`
  
   #### 帮助
    - 该表单是固定格式的表单,可以展现4列6列展现. 
    - 使用批量设置审核组件的状态,来满足不同的审批需要,审核组件有启用禁用只读三个状态. 
    - 用于简单的表单审批场景,第1个节点填写表单,第2个节点之后表单都是只读的,使用审核组件填写审核意见. 
    - 优点:开发效率高,展现简洁,学习成本低,业务人员可以入手. 
    - 缺点:展示样式固定.
        `);n(this,"Docs2",`
  
   #### 帮助
    - 该流程所有的节点都禁用了审核组件,审核信息写入到了审核分组里的字段里.
    - 流程在运动过程中,每个节点的人员都在当前节点上填写一些信息,走到最后一个节点才是完整的表单,所以整个表单就像累加起来的一样.
    - 我们把符合整个特征的流程,称为累加表单流程.
    
  `);n(this,"Docs3",`
   #### 帮助
   
    - 第三方软件向特定的表 WF_Task 中写入数据，每写入一条数据系统就会自动发起一条流程。
    - ccBPM就会读取这张表来完成流程的发起,发起成功后就把这条记录设置成已经发起的状态。
    - 详见设置以及该表的结构参考操作手册.
    
  `);this.PageTitle="新建列表组件",this.ForEntityClassID="TS.CCBill.Collection"}Init(){return E(this,null,function*(){const o=this.RefPKVal,N=new _(o);yield N.Retrieve(),this.AddGroup("A","无需集合支持"),this.TextBox2_NameNo(r.Link,"自定义链接",this.DocsLink,"","链接名称","URL链接","我的链接"),this.TextBox1_Name(r.QRCodeAddDict,"扫码填报",this.DescQRCodeAddDict,"标签","扫码填报");const a=`新建${N.Name}流程`;this.TextBox1_Name(r.FlowNewEntity,"注册/新增实体类流程",this.FlowNewEntity,"流程名称",a),this.AddGroup("B","需要集合支持");const m=`SELECT No,Name FROM Frm_Method  WHERE MethodModel='Func' AND FrmID='${this.RefPKVal}' ORDER BY Idx  `;yield new k().Retrieve("MethodModel","Func","FrmID",this.RefPKVal),this.SelectItemsByList(r.Func,"实体方法",this.Desc100,!1,m),this.TextBox1_Name(r.Bill,"单据:批量发起(未解析)",this.Docs0,"单据名称","出入证明"),this.TextBox2_NameNo(r.LinkCollection,"自定义链接",this.Docs0,"","链接标签","URL链接","我的链接");const t=`批量发起:${N.Name}流程`;this.TextBox1_Name(r.FlowEntityBatchStart,"批量发起流程",this.Docs0,"流程名称",t)})}GenerSorts(o){return Promise.resolve([])}Save_TextBox_X(o,N,a,m,S){return E(this,null,function*(){if(o===r.Link){const t=new P;t.FrmID=this.RefPKVal,t.MethodID="Link",t.Mark="Link",t.Name=a,t.MethodModel="Link",t.UrlExt=m,t.Tag1=m,t.Icon="icon-drop",t.SetPara("EnName","TS.CCBill.CollectionLink"),t.Idx=100,yield t.Insert();const e=u.UrlEn(t.GetParaString("EnName",""),t.No);return new w(F.GoToUrl,e)}if(o===r.QRCodeAddDict){const t=new P;t.FrmID=this.RefPKVal,t.MethodID=o,t.Mark=o,t.Name=a,t.MethodModel=o,t.SetPara("EnName","TS.CCBill.CollectionQRCodeAddDict"),t.Icon="icon-drop",t.Idx=100,yield t.Insert();const e=u.UrlEn(t.GetParaString("EnName",""),t.No);return new w(F.GoToUrl,e)}if(o===r.FlowNewEntity){const t=this.RefPKVal,e=new x;let l=yield e.Retrieve("FrmID",t,"MenuModel","Dict");if(l==0){alert("没有查询到菜单.");return}const h=e[0],d=new G(h.No);if(l=yield d.RetrieveFromDBSources(),l==0){let p="0";if(D.CCBPMRunModel!=U.Single)p=D.OrgNo;else{const B=new L;if(l=yield B.Retrieve("ParentNo","0"),l==0){alert("没有查询到流程根目录.");return}p=B[0].No}d.No=h.No,d.Name=h.Name,d.ParentNo=p,d.Insert()}const i=new M("BP.CCBill.WF_CCBill_Admin_Collection");i.AddPara("FlowName",a),i.AddPara("Name",a),i.AddPara("FrmID",t),i.AddPara("FlowDevModel",1),i.AddPara("ModuleNo",h.ModuleNo),i.AddPara("SortNo",d.No);const C=yield i.DoMethodReturnString("FlowNewEntity_Save"),f=u.UrlEn("TS.CCBill.CollectionFlowNewEntity",C);return new w(F.GoToUrl,f)}if(o===r.FlowEntityBatchStart){const t=this.RefPKVal,e=new x;if((yield e.Retrieve("FrmID",t,"MenuModel","Dict"))==0){alert("没有查询到菜单.");return}const h=e[0],d=new A("BP.Sys.MapData",t),i=new M("BP.CCBill.WF_CCBill_Admin_Collection");i.AddPara("SortNo",d.FK_FormTree),i.AddPara("FlowName",a),i.AddPara("Name",a),i.AddPara("FrmID",t),i.AddPara("FlowDevModel",1),i.AddPara("ModuleNo",h.ModuleNo),i.AddPara("IsCanBatch",1);const C=yield i.DoMethodReturnString("FlowEntityBatchStart_Save");if(C.indexOf("err@")==0){alert(C);return}const f=u.UrlEn("TS.CCBill.CollectionFlowNewEntity",C);return new w(F.GoToUrl,f)}if(o===r.Func){const t=new P;t.FrmID=this.RefPKVal,t.MethodID=a,t.Mark=o,t.Name=m,t.MethodModel=o,t.SetPara("EnName","TS.CCBill.CollectionFunc"),t.Icon="icon-energy",t.Idx=100,t.No=a+"_"+this.RefPKVal,yield t.Insert();const e=u.UrlEn(t.GetParaString("EnName",""),t.No);return new w(F.GoToUrl,e)}if(o===r.LinkCollection){const t=new P;t.FrmID=this.RefPKVal,t.MethodID=a,t.Mark=o,t.Name=m,t.MethodModel=o,t.SetPara("EnName","TS.CCBill.CollectionLink"),t.Icon="icon-energy",t.Idx=100,t.MyPK=I.GenerGUID(),yield t.Insert();const e=u.UrlEn(t.GetParaString("EnName",""),t.No);return new w(F.GoToUrl,e)}alert("没有判断的PageID:"+o)})}}export{r as CollectionModel,St as GPN_Collection};
