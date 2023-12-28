var D=Object.defineProperty;var p=(s,a,e)=>a in s?D(s,a,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[a]=e;var r=(s,a,e)=>(p(s,typeof a!="symbol"?a+"":a,e),e);var E=(s,a,e)=>new Promise((d,i)=>{var c=o=>{try{t(e.next(o))}catch(u){i(u)}},F=o=>{try{t(e.throw(o))}catch(u){i(u)}},t=o=>o.done?d(o.value):Promise.resolve(o.value).then(c,F);t((e=e.apply(s,a)).next())});import{fc as M,eZ as h,ad as w,gj as S,d8 as f,H as x}from"./index-68beeb37.js";import{Collection as C}from"./Collection-f171cede.js";import y from"./BSEntity-04e1e554.js";import{F as R}from"./FrmDict-17d2954f.js";import"./FrmAdm-7d8517ae.js";import"./MapData-cb0a3315.js";import"./FrmBill-dba43189.js";import"./SysEvent-a3d35760.js";import"./ToolBarBtn-8fc1e0f8.js";import"./PG_Group2Method-7b34c320.js";import"./GroupMethod-e3ff8171.js";import"./Method-e85d4163.js";import"./GloComm-98065291.js";import"./FrmTrack-e5ed3376.js";import"./PageBaseGroupEdit-287607fe.js";import"./SearchFKEnum-f6bf4d18.js";import"./EntityOID-2501db27.js";import"./GPE_ActiveDDL-1138c9e5.js";import"./MapExt-1de51b77.js";import"./MapAttr-b9cf931d.js";import"./Events-141c34ea.js";import"./SFTable-39daafd0.js";import"./SFDBSrc-b5a81cac.js";import"./GPEActiveDDLSFTable-d0be86f5.js";import"./GPEActiveDDLSelfSetting-0c15df00.js";import"./GPE_AutoFullDLL-a0fb895d.js";import"./GPEAutoFullDLL-e6a8c184.js";import"./GPEAutoFullDDLSFTable-0fcf1dee.js";class n{}r(n,"SearchCond","SearchCond"),r(n,"Link","Link"),r(n,"QRCodeAddDict","QRCodeAddDict"),r(n,"FlowNewEntity","FlowNewEntity"),r(n,"Func","Func"),r(n,"Bill","Bill"),r(n,"LinkCollection","LinkCollection"),r(n,"FlowEntityBatchStart","FlowEntityBatchStart");class rt extends M{constructor(){super("GPN_Collection");r(this,"DocsLink","暂未开放");r(this,"FlowNewEntity",`
  #### 帮助
  - 比如：xxx登记、供应商申请、xx申请、入党申请、材料入库申请
  - 流程运行完毕后，就写入该条数据到实体列表中.
  #### 开发说明
  - 点击确定后，系统自动创建一个流程，并且开流程为绑定表单库的表单模式模式。
  - 该流程绑定的表单就是该实体表单
  - 用户发起流程实例就是直接在该表单上增加一笔记录，流程结束后，或者指定的节点结束后，该记录变为提交状态。
  `);r(this,"Docs0",`
  
  #### 帮助
   - 该模式的表单定义是自由的,每个节点上都可以定义不同的表单方案. 
   - 每个节点上都可以灵活定义个性化的表单,而不需要统一管理. 
        
        `);r(this,"Desc100","暂未开放");r(this,"DocSelfUrl",`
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
  `);r(this,"DescQRCodeAddDict",`
      扫码在手机上新建.
        `);r(this,"Docs1",`
  
   #### 帮助
    - 该表单是固定格式的表单,可以展现4列6列展现. 
    - 使用批量设置审核组件的状态,来满足不同的审批需要,审核组件有启用禁用只读三个状态. 
    - 用于简单的表单审批场景,第1个节点填写表单,第2个节点之后表单都是只读的,使用审核组件填写审核意见. 
    - 优点:开发效率高,展现简洁,学习成本低,业务人员可以入手. 
    - 缺点:展示样式固定.
        `);r(this,"Docs2",`
  
   #### 帮助
    - 该流程所有的节点都禁用了审核组件,审核信息写入到了审核分组里的字段里.
    - 流程在运动过程中,每个节点的人员都在当前节点上填写一些信息,走到最后一个节点才是完整的表单,所以整个表单就像累加起来的一样.
    - 我们把符合整个特征的流程,称为累加表单流程.
    
  `);r(this,"Docs3",`
   #### 帮助
   
    - 第三方软件向特定的表 WF_Task 中写入数据，每写入一条数据系统就会自动发起一条流程。
    - ccBPM就会读取这张表来完成流程的发起,发起成功后就把这条记录设置成已经发起的状态。
    - 详见设置以及该表的结构参考操作手册.
    
  `);this.PageTitle="新建列表组件",this.ForEntityClassID="TS.CCBill.Collection"}Init(){return E(this,null,function*(){const e=this.RefPKVal,d=new R(e);yield d.Retrieve(),this.AddGroup("A","无需集合支持"),this.TextBox2_NameNo(n.Link,"自定义链接",this.DocsLink,"","链接名称","URL链接","我的链接"),this.TextBox1_Name(n.QRCodeAddDict,"扫码填报",this.DescQRCodeAddDict,"标签","扫码填报");const i=`新建${d.Name}流程`;this.TextBox1_Name(n.FlowNewEntity,"注册/新增实体类流程",this.FlowNewEntity,"流程名称",i),this.AddGroup("B","需要集合支持");const c=`SELECT No,Name FROM Frm_Method 
    WHERE MethodModel='Func' 
    AND FrmID='${this.RefPKVal}' ORDER BY Idx
    `;this.SelectItemsByList(n.Func,"方法:(包含有参数与无参数的方法)",this.Desc100,!1,c),this.TextBox1_Name(n.Bill,"单据:批量发起(未解析)",this.Docs0,"单据名称","出入证明"),this.TextBox2_NameNo(n.LinkCollection,"自定义链接",this.Docs0,"","链接标签","URL链接","我的链接");const F=`批量发起:${d.Name}流程`;this.TextBox1_Name(n.FlowEntityBatchStart,"批量发起流程",this.Docs0,"流程名称",F)})}GenerSorts(e){return Promise.resolve([])}Save_TextBox_X(e,d,i,c,F){return E(this,null,function*(){if(e===n.Link){const t=new C;t.FrmID=this.RefPKVal,t.MethodID="Link",t.Mark="Link",t.Name=i,t.MethodModel="Link",t.UrlExt=c,t.Tag1=c,t.Icon="icon-drop",t.SetPara("EnName","TS.CCBill.CollectionLink"),t.Idx=100,yield t.Insert();const o="/src/WF/Comm/En.vue?EnName="+t.GetParaString("EnName","")+"&PKVal="+t.No;return new h(w.GoToUrl,o)}if(e===n.QRCodeAddDict){const t=new C;t.FrmID=this.RefPKVal,t.MethodID=e,t.Mark=e,t.Name=i,t.MethodModel=e,t.SetPara("EnName","TS.CCBill.CollectionQRCodeAddDict"),t.Icon="icon-drop",t.Idx=100,yield t.Insert();const o="/src/WF/Comm/En.vue?EnName="+t.GetParaString("EnName","")+"&PKVal="+t.No;return new h(w.GoToUrl,o)}if(e===n.FlowNewEntity){const t=this.RefPKVal,o=new S;if((yield o.Retrieve("UrlExt",t,"MenuModel","Dict"))==0){alert("没有查询到菜单.");return}const P=o[0],m=new x("BP.CCBill.WF_CCBill_Admin_Collection");m.AddPara("FlowName",i),m.AddPara("Name",i),m.AddPara("FrmID",t),m.AddPara("FlowDevModel",1),m.AddPara("ModuleNo",P.ModuleNo);const N="/src/WF/Comm/En.vue?EnName=TS.CCBill.CollectionFlowNewEntity&PKVal="+(yield m.DoMethodReturnString("FlowNewEntity_Save"));return new h(w.GoToUrl,N)}if(e===n.FlowEntityBatchStart){const t=this.RefPKVal,o=new S;if((yield o.Retrieve("UrlExt",t,"MenuModel","Dict"))==0){alert("没有查询到菜单.");return}const P=o[0],m=new y("BP.Sys.MapData",t),l=new x("BP.CCBill.WF_CCBill_Admin_Collection");l.AddPara("SortNo",m.FK_FormTree),l.AddPara("FlowName",i),l.AddPara("Name",i),l.AddPara("FrmID",t),l.AddPara("FlowDevModel",1),l.AddPara("ModuleNo",P.ModuleNo),l.AddPara("IsCanBatch",1);const N=yield l.DoMethodReturnString("FlowEntityBatchStart_Save");if(alert(N),N.indexOf("err@")==0){alert(N);return}const B="/src/WF/Comm/En.vue?EnName=TS.CCBill.CollectionFlowNewEntity&PKVal="+N;return new h(w.GoToUrl,B)}if(e===n.Func){const t=new C;t.FrmID=this.RefPKVal,t.MethodID=i,t.Mark=e,t.Name=c,t.MethodModel=e,t.SetPara("EnName","TS.CCBill.CollectionFunc"),t.Icon="icon-energy",t.Idx=100,t.MyPK=i+"_"+this.RefPKVal,yield t.Insert();const o="/src/WF/Comm/En.vue?EnName="+t.GetParaString("EnName","")+"&PKVal="+t.No;return new h(w.GoToUrl,o)}if(e===n.LinkCollection){const t=new C;t.FrmID=this.RefPKVal,t.MethodID=i,t.Mark=e,t.Name=c,t.MethodModel=e,t.SetPara("EnName","TS.CCBill.CollectionLink"),t.Icon="icon-energy",t.Idx=100,t.MyPK=f.GenerGUID(),yield t.Insert();const o="/src/WF/Comm/En.vue?EnName="+t.GetParaString("EnName","")+"&PKVal="+t.No;return new h(w.GoToUrl,o)}alert("没有判断的PageID:"+e)})}}export{n as CollectionModel,rt as GPN_Collection};
