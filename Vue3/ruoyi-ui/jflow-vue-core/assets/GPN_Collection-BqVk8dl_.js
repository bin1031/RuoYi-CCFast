var B=Object.defineProperty;var M=(l,m,o)=>m in l?B(l,m,{enumerable:!0,configurable:!0,writable:!0,value:o}):l[m]=o;var i=(l,m,o)=>(M(l,typeof m!="symbol"?m+"":m,o),o);var E=(l,m,o)=>new Promise((d,n)=>{var s=r=>{try{t(o.next(r))}catch(w){n(w)}},C=r=>{try{t(o.throw(r))}catch(w){n(w)}},t=r=>r.done?d(r.value):Promise.resolve(r.value).then(s,C);t((o=o.apply(l,m)).next())});import{PageBaseGroupNew as x,GPNReturnObj as p,GPNReturnType as h}from"./PageBaseGroupNew-BOCbk3bG.js";import{H as S}from"./entry/index-B8LV66Yq-1711106914228.js";import{Menus as D}from"./Menu-wUwpz_Wy.js";import{Collection as u}from"./Collection-CzAMeGWV.js";import R from"./DBAccess-5fTp1u51.js";import y from"./BSEntity-NhA5yziU.js";import{F as T}from"./FrmDict-Bamgmba7.js";import{Methods as U}from"./Method-oc0T3bcg.js";import{GloComm as N}from"./GloComm-W7B2VZs4.js";import"./Group-D-E0jV6Y.js";import"./Page-VNcEBa-D.js";import"./EnumLab-mdeofZu2.js";import"./vue-DQhlw3Fp.js";import"./antd-bxgYqXvL.js";import"./EntityNoName-BfU375Wb.js";import"./DataType-DAH1XG6G.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-BIkSBShB.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Entities-B_wY8bsy.js";import"./UAC-CQQW0w-B.js";import"./Map-B3DQZdLL.js";import"./Attrs-BA5LgYJz.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-DeGrIgTa.js";import"./RefMethod-pkK99_Sa.js";import"./Config-B_WBn3-T.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Cc8NRwXN.js";import"./EnMapExt-25wET449.js";import"./PCenter-BB9kWRUk.js";import"./EntityMyPK-mZ7_lwI_.js";import"./PowerCenter-BACYOgJE.js";import"./FrmAdm-CbTLcyDM.js";import"./MapData-tZsSf4J0.js";import"./EnumLab-s73159Ri.js";import"./FrmTrack-FrdbTF7t.js";import"./SysEvent-DZMbma8h.js";import"./PG_Group2Method-B4xEoRv1.js";import"./PageBasePanelGroup-BCBXJEDz.js";import"./GroupMethod-pDkXM1Wo.js";import"./PageBaseGroupEdit-BS6iQcqG.js";import"./Help-B-ydULcp.js";import"./SearchFKEnum-BwqrN6zE.js";import"./GPE_ActiveDDL-BffXl0yz.js";import"./MapExt-lF73L-GZ.js";import"./MapAttr-D95kUl-i.js";import"./Events-BFY56zvK.js";import"./SFTable-C-uGSGg9.js";import"./SFDBSrc-DogFmeGs.js";import"./GPEActiveDDLSFTable-CX3QTwhE.js";import"./GPEActiveDDLSelfSetting-DcKPCdcm.js";import"./GPE_AutoFullDLL-C6cz3GO_.js";import"./GPEAutoFullDLL-DmG5azLr.js";import"./GPEAutoFullDDLSFTable-CyHym_lt.js";import"./DBRole-D4u8HgHL.js";import"./RecReadonly-iYJ92sJE.js";import"./GPE_FrmType-B-JnfJcU.js";class e{}i(e,"SearchCond","SearchCond"),i(e,"Link","Link"),i(e,"QRCodeAddDict","QRCodeAddDict"),i(e,"FlowNewEntity","FlowNewEntity"),i(e,"Func","Func"),i(e,"Bill","Bill"),i(e,"LinkCollection","LinkCollection"),i(e,"FlowEntityBatchStart","FlowEntityBatchStart");class vt extends x{constructor(){super("GPN_Collection");i(this,"DocsLink","暂未开放");i(this,"FlowNewEntity",`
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
    
  `);this.PageTitle="新建列表组件",this.ForEntityClassID="TS.CCBill.Collection"}Init(){return E(this,null,function*(){const o=this.RefPKVal,d=new T(o);yield d.Retrieve(),this.AddGroup("A","无需集合支持"),this.TextBox2_NameNo(e.Link,"自定义链接",this.DocsLink,"","链接名称","URL链接","我的链接"),this.TextBox1_Name(e.QRCodeAddDict,"扫码填报",this.DescQRCodeAddDict,"标签","扫码填报");const n=`新建${d.Name}流程`;this.TextBox1_Name(e.FlowNewEntity,"注册/新增实体类流程",this.FlowNewEntity,"流程名称",n),this.AddGroup("B","需要集合支持");const s=`SELECT No,Name FROM Frm_Method  WHERE MethodModel='Func' AND FrmID='${this.RefPKVal}' ORDER BY Idx  `;yield new U().Retrieve("MethodModel","Func","FrmID",this.RefPKVal),this.SelectItemsByList(e.Func,"实体方法",this.Desc100,!1,s),this.TextBox1_Name(e.Bill,"单据:批量发起(未解析)",this.Docs0,"单据名称","出入证明"),this.TextBox2_NameNo(e.LinkCollection,"自定义链接",this.Docs0,"","链接标签","URL链接","我的链接");const t=`批量发起:${d.Name}流程`;this.TextBox1_Name(e.FlowEntityBatchStart,"批量发起流程",this.Docs0,"流程名称",t)})}GenerSorts(o){return Promise.resolve([])}Save_TextBox_X(o,d,n,s,C){return E(this,null,function*(){if(o===e.Link){const t=new u;t.FrmID=this.RefPKVal,t.MethodID="Link",t.Mark="Link",t.Name=n,t.MethodModel="Link",t.UrlExt=s,t.Tag1=s,t.Icon="icon-drop",t.SetPara("EnName","TS.CCBill.CollectionLink"),t.Idx=100,yield t.Insert();const r=N.UrlEn(t.GetParaString("EnName",""),t.No);return new p(h.GoToUrl,r)}if(o===e.QRCodeAddDict){const t=new u;t.FrmID=this.RefPKVal,t.MethodID=o,t.Mark=o,t.Name=n,t.MethodModel=o,t.SetPara("EnName","TS.CCBill.CollectionQRCodeAddDict"),t.Icon="icon-drop",t.Idx=100,yield t.Insert();const r=N.UrlEn(t.GetParaString("EnName",""),t.No);return new p(h.GoToUrl,r)}if(o===e.FlowNewEntity){const t=this.RefPKVal,r=new D;if((yield r.Retrieve("FrmID",t,"MenuModel","Dict"))==0){alert("没有查询到菜单.");return}const P=r[0],c=new S("BP.CCBill.WF_CCBill_Admin_Collection");c.AddPara("FlowName",n),c.AddPara("Name",n),c.AddPara("FrmID",t),c.AddPara("FlowDevModel",1),c.AddPara("ModuleNo",P.ModuleNo);const a=yield c.DoMethodReturnString("FlowNewEntity_Save"),F=N.UrlEn("TS.CCBill.CollectionFlowNewEntity",a);return new p(h.GoToUrl,F)}if(o===e.FlowEntityBatchStart){const t=this.RefPKVal,r=new D;if((yield r.Retrieve("FrmID",t,"MenuModel","Dict"))==0){alert("没有查询到菜单.");return}const P=r[0],c=new y("BP.Sys.MapData",t),a=new S("BP.CCBill.WF_CCBill_Admin_Collection");a.AddPara("SortNo",c.FK_FormTree),a.AddPara("FlowName",n),a.AddPara("Name",n),a.AddPara("FrmID",t),a.AddPara("FlowDevModel",1),a.AddPara("ModuleNo",P.ModuleNo),a.AddPara("IsCanBatch",1);const F=yield a.DoMethodReturnString("FlowEntityBatchStart_Save");if(F.indexOf("err@")==0){alert(F);return}const f=N.UrlEn("TS.CCBill.CollectionFlowNewEntity",F);return new p(h.GoToUrl,f)}if(o===e.Func){const t=new u;t.FrmID=this.RefPKVal,t.MethodID=n,t.Mark=o,t.Name=s,t.MethodModel=o,t.SetPara("EnName","TS.CCBill.CollectionFunc"),t.Icon="icon-energy",t.Idx=100,t.No=n+"_"+this.RefPKVal,yield t.Insert();const r=N.UrlEn(t.GetParaString("EnName",""),t.No);return new p(h.GoToUrl,r)}if(o===e.LinkCollection){const t=new u;t.FrmID=this.RefPKVal,t.MethodID=n,t.Mark=o,t.Name=s,t.MethodModel=o,t.SetPara("EnName","TS.CCBill.CollectionLink"),t.Icon="icon-energy",t.Idx=100,t.MyPK=R.GenerGUID(),yield t.Insert();const r=N.UrlEn(t.GetParaString("EnName",""),t.No);return new p(h.GoToUrl,r)}alert("没有判断的PageID:"+o)})}}export{e as CollectionModel,vt as GPN_Collection};
