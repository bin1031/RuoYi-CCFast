var x=Object.defineProperty;var y=(m,s,o)=>s in m?x(m,s,{enumerable:!0,configurable:!0,writable:!0,value:o}):m[s]=o;var i=(m,s,o)=>y(m,typeof s!="symbol"?s+"":s,o);var D=(m,s,o)=>new Promise((h,n)=>{var c=e=>{try{t(o.next(e))}catch(l){n(l)}},S=e=>{try{t(o.throw(e))}catch(l){n(l)}},t=e=>e.done?h(e.value):Promise.resolve(e.value).then(c,S);t((o=o.apply(m,s)).next())});import{ba as T,G as u,l as p,W as B,C as I,B as U,H as E}from"./entry/index-B2V5RcSP-1740100844139.js";import{Menus as R}from"./Menu-Co31ShYT.js";import{Collection as P}from"./Collection-DIliUyME.js";import{D as A}from"./DBAccess-BTHnA1l4.js";import{F as _}from"./FrmBill-CKEda1Fg.js";import{Methods as G}from"./Method-ECKUp5xm.js";import{GloComm as f}from"./GloComm-C_Iy-CYN.js";import{FlowSort as k,FlowSorts as L}from"./FlowSort-BHHJnkWL.js";import"./vue-Gs2A-FTJ.js";import"./antd-BjVZPC8d.js";import"./PCenter-CkVNnPqZ.js";import"./PowerCenter-DKU_iFk-.js";import"./SFTable-Awmsd6-y.js";import"./SFDBSrc-BjcRSiKO.js";import"./SFPara-BhrArjH2.js";import"./SFColumn-DqF3OTnU.js";import"./MapAttr-CrtJErt9.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-DVlEo8rl.js";import"./FrmAdm-D7KAeHtQ.js";import"./MapData-DNHTzcwB.js";import"./EnumLab-CsLi93T0.js";import"./SysEvent-CI2zUwxW.js";import"./PG_Group2Method-FTVtr-pT.js";import"./PageBasePanelGroup-DMkcrzKT.js";import"./GroupMethod-B0j2jcdd.js";import"./FrmTrack-BF9AatgR.js";import"./SearchFKEnum-B5QCqziu.js";import"./GPE_ActiveDDL-Ctk43MRX.js";import"./PageBaseGroupEdit-GET5GMH3.js";import"./Help-D0bDMZWg.js";import"./MapExt-DeVhfmww.js";import"./GPEActiveDDLSFTable-BpFsvxPs.js";import"./GPEActiveDDLSelfSetting-BTyYtWah.js";import"./GPE_AutoFullDLL-BJEh6VO5.js";import"./GPEAutoFullDLL-ZKCvI1YM.js";import"./GPEAutoFullDDLSFTable-CoGThAz-.js";import"./DBRole-CfNoIvEZ.js";import"./GPE_FrmType-CjbVvdLV.js";import"./Flow-BSpq9yEr.js";import"./SelfCheck-sxbJV6d4.js";import"./ByEmpNo-qd-8zlis.js";import"./MapExtSearchCol-Dqx33_F7.js";import"./FlowAdm-DhSrhvgp.js";import"./Sort-DB3mDbRc.js";class r{}i(r,"SearchCond","SearchCond"),i(r,"Link","Link"),i(r,"QRCodeAddDict","QRCodeAddDict"),i(r,"FlowNewEntity","FlowNewEntity"),i(r,"Func","Func"),i(r,"Bill","Bill"),i(r,"LinkCollection","LinkCollection"),i(r,"FlowEntityBatchStart","FlowEntityBatchStart");class It extends T{constructor(){super("GPN_Collection");i(this,"DocsLink","暂未开放");i(this,"FlowNewEntity",`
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
    
  `);this.PageTitle="新建列表组件",this.ForEntityClassID="TS.CCBill.Collection"}Init(){return D(this,null,function*(){const o=this.RefPKVal,h=new _(o);yield h.Retrieve(),this.AddGroup("A","无需集合支持"),this.TextBox2_NameNo(r.Link,"自定义链接",this.DocsLink,"","链接名称","URL链接","我的链接"),this.TextBox1_Name(r.QRCodeAddDict,"扫码填报",this.DescQRCodeAddDict,"标签","扫码填报");const n=`新建${h.Name}流程`;this.TextBox1_Name(r.FlowNewEntity,"注册/新增实体类流程",this.FlowNewEntity,"流程名称",n),this.AddGroup("B","需要集合支持");const c=`SELECT No,Name FROM Frm_Method  WHERE MethodModel='Func' AND FrmID='${this.RefPKVal}' ORDER BY Idx  `;yield new G().Retrieve("MethodModel","Func","FrmID",this.RefPKVal),this.SelectItemsByList(r.Func,"实体方法",this.Desc100,!1,c),this.TextBox1_Name(r.Bill,"单据:批量发起(未解析)",this.Docs0,"单据名称","出入证明"),this.TextBox2_NameNo(r.LinkCollection,"自定义链接",this.Docs0,"","链接标签","URL链接","我的链接");const t=`批量发起:${h.Name}流程`;this.TextBox1_Name(r.FlowEntityBatchStart,"批量发起流程",this.Docs0,"流程名称",t)})}GenerSorts(o){return Promise.resolve([])}Save_TextBox_X(o,h,n,c,S){return D(this,null,function*(){if(o===r.Link){const t=new P;t.FrmID=this.RefPKVal,t.MethodID="Link",t.Mark="Link",t.Name=n,t.MethodModel="Link",t.UrlExt=c,t.Tag1=c,t.Icon="icon-drop",t.SetPara("EnName","TS.CCBill.CollectionLink"),t.No=n+"_"+this.RefPKVal,t.Idx=100,yield t.Insert();const e=f.UrlEn(t.GetParaString("EnName",""),t.No);return new u(p.GoToUrl,e)}if(o===r.QRCodeAddDict){const t=new P;t.FrmID=this.RefPKVal,t.MethodID=o,t.Mark=o,t.Name=n,t.MethodModel=o,t.SetPara("EnName","TS.CCBill.CollectionQRCodeAddDict"),t.Icon="icon-drop",t.Idx=100,t.No=n+"_"+this.RefPKVal,yield t.Insert();const e=f.UrlEn(t.GetParaString("EnName",""),t.No);return new u(p.GoToUrl,e)}if(o===r.FlowNewEntity){const t=this.RefPKVal,e=new R;let l=yield e.Retrieve("FrmID",t);if(l==0){alert("没有查询到菜单.");return}let N=null;if(l!=0){const w=e.filter(F=>F.MenuModel==="Bill"||F.MenuModel==="EntityNoName"||F.MenuModel==="Dict");if(w.length==0){alert("没有查询找到FrmID=["+t+"]菜单.");return}N=w[0]}const d=new k(N.No);if(l=yield d.RetrieveFromDBSources(),l==0){let w="0";if(B.CCBPMRunModel!=I.Single)w=B.OrgNo;else{const F=new L;if(l=yield F.Retrieve("ParentNo","0"),l==0){alert("没有查询到流程根目录.");return}w=F[0].No}d.No=N.No,d.Name=N.Name,d.ParentNo=w,d.Insert()}const a=new E("BP.CCBill.WF_CCBill_Admin_Collection");a.AddPara("FlowName",n),a.AddPara("Name",n),a.AddPara("FrmID",t),a.AddPara("FlowDevModel",1),a.AddPara("ModuleNo",N.ModuleNo),a.AddPara("SortNo",d.No);const C=yield a.DoMethodReturnString("FlowNewEntity_Save"),M=f.UrlEn("TS.CCBill.CollectionFlowNewEntity",C);return new u(p.GoToUrl,M)}if(o===r.FlowEntityBatchStart){const t=this.RefPKVal,e=new R;let l=yield e.Retrieve("FrmID",t,"MenuModel","Dict");if(l==0&&(l=yield e.Retrieve("FrmID",t,"MenuModel","EntityNoName"),l==0)){alert("没有查询到菜单.");return}const N=e[0],d=new U("BP.Sys.MapData",t),a=new E("BP.CCBill.WF_CCBill_Admin_Collection");a.AddPara("SortNo",d.FK_FormTree),a.AddPara("FlowName",n),a.AddPara("Name",n),a.AddPara("FrmID",t),a.AddPara("FlowDevModel",1),a.AddPara("ModuleNo",N.ModuleNo),a.AddPara("IsCanBatch",1);const C=yield a.DoMethodReturnString("FlowEntityBatchStart_Save");if(C.indexOf("err@")==0){alert(C);return}const M=f.UrlEn("TS.CCBill.CollectionFlowNewEntity",C);return new u(p.GoToUrl,M)}if(o===r.Func){const t=new P;t.FrmID=this.RefPKVal,t.MethodID=n,t.Mark=o,t.Name=c,t.MethodModel=o,t.SetPara("EnName","TS.CCBill.CollectionFunc"),t.Icon="icon-energy",t.Idx=100,t.No=n+"_"+this.RefPKVal,yield t.Insert();const e=f.UrlEn(t.GetParaString("EnName",""),t.No);return new u(p.GoToUrl,e)}if(o===r.LinkCollection){const t=new P;t.FrmID=this.RefPKVal,t.MethodID=n,t.Mark=o,t.Name=c,t.MethodModel=o,t.SetPara("EnName","TS.CCBill.CollectionLink"),t.Icon="icon-energy",t.Idx=100,t.No=A.GenerGUID(),yield t.Insert();const e=f.UrlEn(t.GetParaString("EnName",""),t.No);return new u(p.GoToUrl,e)}alert("没有判断的PageID:"+o)})}}export{r as CollectionModel,It as GPN_Collection};
