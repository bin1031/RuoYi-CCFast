var R=Object.defineProperty;var p=(D,B,i)=>B in D?R(D,B,{enumerable:!0,configurable:!0,writable:!0,value:i}):D[B]=i;var o=(D,B,i)=>p(D,typeof B!="symbol"?B+"":B,i);var P=(D,B,i)=>new Promise((c,s)=>{var w=r=>{try{t(i.next(r))}catch(l){s(l)}},T=r=>{try{t(i.throw(r))}catch(l){s(l)}},t=r=>r.done?c(r.value):Promise.resolve(r.value).then(w,T);t((i=i.apply(D,B)).next())});import{ba as A,aR as f,G as d,l as F,B as I,H as u}from"./entry/index-ETNacvIp-1735630793213.js";import{GroupMethods as x,GroupMethodAttr as E}from"./GroupMethod-Zgynf_-P.js";import{Method as G}from"./Method-BJwR5utM.js";import{D as C}from"./DBAccess-BHQ0U-35.js";import{GloComm as N}from"./GloComm-D1DvRoAG.js";import{MapData as _}from"./MapData-K2O7pI_N.js";import"./vue-Gs2A-FTJ.js";import"./antd-CYjn0DaE.js";import"./PCenter-CxofTPnb.js";import"./PowerCenter-BJQ_kGK9.js";import"./SFTable-CAzEMmvh.js";import"./SFDBSrc-D0vphJWE.js";import"./SFPara-D9in35Yl.js";import"./SFColumn-C6oyQB22.js";import"./MapAttr-BpV4KZOP.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-BTToeB0W.js";import"./FrmTrack-DucIIQay.js";import"./EnumLab-CsLi93T0.js";class e{}o(e,"Link","Link"),o(e,"Func","Func"),o(e,"Bill","Bill"),o(e,"FrmBBS","FrmBBS"),o(e,"DataVer","DataVer"),o(e,"DictLog","DictLog"),o(e,"QRCode","QRCode"),o(e,"DBList","DBList"),o(e,"Toolbar","Toolbar"),o(e,"ImpFromFile","ImpFromFile"),o(e,"PrintRTF","PrintRTF"),o(e,"PrintHtml","PrintHtml"),o(e,"PrintPDF","PrintPDF"),o(e,"PrintZip","PrintZip"),o(e,"FlowBaseData","FlowBaseData"),o(e,"RefFlowTrack","RefFlowTrack"),o(e,"FlowEtc","FlowEtc"),o(e,"FlowSingle","FlowSingle"),o(e,"FlowNewEntity","FlowNewEntity"),o(e,"SingleDictGenerWorkFlows","SingleDictGenerWorkFlows");class Y extends A{constructor(){super("GPN_Method");o(this,"SingleDictGenerWorkFlows",`
  #### 帮助
  - 一个实体发起的所有流程
  - 比如：在一个学生身上发起的，请假流程、入党申请流程、基本资料变更流程.
  - 比如：在一个固定资产身发起的：领用流程、维修流程、折旧流程、移交流程.
  - 所有的流程都组合一个表显示出来
  `);o(this,"Desc100","暂未开放");o(this,"DocSelfUrl",`
 
 自定义URL菜单， 您可以使用右上角的下拉框选择自己要定义的菜单类型.
  #### 帮助
   - 菜单连接： http://ccbpm.cn/MyUrl.htm  
   - 菜单连接： http://ccbpm.cn/MyUrl.htm  
   - 链接： /WF/Comm/Search.htm?EnsName=TS.ZS.Projcets 查询
   - 链接： /WF/Comm/Group.htm?EnsName=TS.ZS.Projcets  分析
   - 链接： /WF/MyFlow.htm?FK_Flow=001 发起指定的流程. 
  #### 帮助
   -  可以使用相对路径，也可以使用绝对路径。
   -  用户输入的Url:  http://ccbpm.cn/MyUrl.htm
   -  打开的Url : http://ccbpm.cn/MyUrl.htm?UserNo=xxxx&Token=xxxx。
   -  SID就类似于token, UserNo就是当前登录用户的编号。
   -  <img src="SelfUrl.png" class="HelpImg" />
</fieldset>

  `);o(this,"Docs0",`
  
  #### 帮助
   - 用于解决不能实现的对实体的操作个性化较强的功能。
   - 比如：您输入的url为外部链接: http://ccbpm.cn/MyUrl.htm
   - 比如：您需要打开系统内部的一个vue文件: /src/WF/Comm/En.vue 这个文件必须位于项目内部
   - 系统将解析为: http://ccbpm.cn/MyUrl.htm?WorkID=xxxx&FrmID=xxxx&UserNo=xxxx&Token=xxxx
   - 该链接显示在查询工具栏上。
  #### 效果图
  ![输入图片说明](./resource/CCFast/CCBill/Method/Img/Link.png "屏幕截图.png")      
        `);o(this,"Docs1",`
  #### 帮助
  - 对一个实体记录，执行相关的操作。
  - 执行一段SQL, Javascript, Url, 类。
  #### 无参数的方法效果
  ![输入图片说明](./resource/CCFast/CCBill/Method/Img/Func.png "屏幕截图.png")    
  #### 有参数的方法效果
  ![输入图片说明](./resource/CCFast/CCBill/Method/Img/Func2.png "屏幕截图.png")    
        `);o(this,"Docs2",`
  
  #### 帮助
   - 单据就是依赖与实体存在流水性质的记账凭证。
   - 比如：出门证、介绍信、证明函。
   - 比如：出库单、入库单。
   - 创建单据后，不需要审批，或者简单的审批就可以设置为入库状态的数据。
    
  `);o(this,"Docs3",`
   
  #### 帮助
  - 一个实体里只有一个该组件菜单
  - 应用场景：填写客户跟踪信息、实体跟踪记录、实体留言记录、多个人对一个实体的操作记录。
  #### 效果图
  ![输入图片说明](./resource/CCFast/CCBill/Method/Img/FrmBBS.png "屏幕截图.png")     
  `);o(this,"Docs4",`
   
  #### 帮助
  - 类似与数据库的备份
  - 可以在一定的事件对当前的实体进行数据备份，可以恢复到数据到指定的数据备份。
  #### 效果图
  ![输入图片说明](./resource/CCFast/CCBill/Method/Img/DataVer.png "屏幕截图.png") 
    
  `);o(this,"Docs5",`
   
  #### 帮助
  - 操作日志，留存操作痕迹。
  #### 效果图
  ![输入图片说明](./resource/CCFast/CCBill/Method/Img/DictLog.png "屏幕截图.png") 
    
  `);o(this,"Docs6",`
   
  #### 帮助
  - 该二维码是一个用于数据扫描查看的二维码。
  -  用户扫一扫就可以在手机上查看该表单的信息。
  -  如果您需要填报二维码，请在菜单新建【表单填报二维码】。
  #### 效果图
  ![输入图片说明](./resource/CCFast/CCBill/Method/Img/QRCode.png "屏幕截图.png") 
    
  `);o(this,"Docs7",`
  #### 帮助
  - ccfrom提供三种打印模式,以模版类型划分，分别是:rtf, vstoExcel,vstoWord.
  - rtf 不需要安装插件,需要通过替换标记生成vsto文件.
  - vstoWord,vstoExcel需要安装插件才能完成.

  #### 打印模版设置.
  - 三种模式的打印，必须首先设置打印模版.
  - 设置步骤: 表单设计器=》表单属性=》打印模版.

  #### 运行图1
  ![输入图片说明](./resource/CCFast/CCBill/Method/Img/ToolbarRuning.png "屏幕截图.png") 
  #### 效果图2
  ![输入图片说明](./resource/CCFast/CCBill/Method/Img/ToolbarSetting.png "屏幕截图.png")    
  `);o(this,"Docs8",`
  #### 帮助
  -
  `);o(this,"Docs9",`
  #### 帮助
  `);o(this,"Docs10",`
  #### 帮助
  `);o(this,"Docs11",`
   
  #### 帮助
  - 比如:基础资料变更、法人变更、企业变更、状态变更。
  - 就是对当前按选择一行（一个实体的基础数据变更)。
  - 流程结束后，系统就会把这些字段同步到实体中去。
  - <a href=https://www.bilibili.com/video/BV12P4y1p74h/>流程与实体的关系</a>
  #### 开发说明
  - 点击确定后，系统自动创建一个流程，并且开流程为极简模式。
  - 此流程的表单，是从当前实体表单中复制而来的。
  - 您可以根据自己的需要新增与删除字段。
  - 可以在方法属性里，设置数据同步方式与同步内容。
  #### 效果图
  ![输入图片说明](./resource/CCFast/CCBill/Method/Img/FlowBaseData.png "屏幕截图.png")    
  `);o(this,"DocsFlowHostBill",`
  #### 应用场景.
  - 一个单据(合同),需要绑定一个流程上做审批,在流程运行过程中对表单数据的修改,即可反映到单据上,既修改的数据就是单据的记录.
  - 单据为流程运动提供审批数据， 流程在运动过程中，影响单据的BillState的状态.
  - 单据是宿主, 流程寄生虫. 一个宿主可以有多个寄生虫.
  - 单据在一个时间点，只能把数据提供给一个寄生虫使用.
    - ccbpm把上述模式称为【宿主流程】.

  - 流程发起后，单据的BillState不能修改，属于审批状态，流程走完以后，设置归档状态。
  - 流程没有完成，就不能发起，只能发起一次。
  - 该流程运动过程中退回，要更新单据的 BillState 状态, 设置为退回.
  #### 设计实现.
  - 该流程是绑定独立表单, 该表单就是的单据.
  - 在表单与节点的关系中, 设置 WhoIsPK 是父流程ID或单据OID.
  - 启动流程的时候，系统就会设置 WF_GenerWorkFlow 的 PWorkID= 单据的OID, PFlowNo=单据的FrmID, PNodeID=0, PEmpNo=@WebUser.No
  - 该流程不能被独立发起.
  - 流程运动过程中影响单据的状态Frm_GenerBill 的 BillState.
  - 流程与宿主流程的规则，记录在
  `);o(this,"DocsFlowSingleCopyData",`
    #### 应用场景.
    - 一个单据(合同),需要绑定一个流程上做审批,在流程运行过程中对表单数据的修改,即可反映到单据上,既修改的数据就是单据的记录.
    - ccbpm把上述模式称为应用单据数据审批模式.
    #### 设计实现.
    - 该流程是绑定独立表单，该表单就是的单据.
    - 在表单与节点的关系中，设置 WhoIsPK 是父流程ID或单据OID.
    - 启动流程的时候，系统就会设置 PWorkID= 单据的OID, PFlowNo=单据的FrmID, PNodeID=0, PEmpNo=@WebUser.No
    `);o(this,"Docs12",`
   
  #### 帮助
  - 比如：物业费缴纳、维修流程、派车流程、处罚流程、嘉奖流程、三好学生评定。
  - 流程运行完毕后，就作为业务查询数据。
  - 启动流程的时候，单据数据copy到开始节点上.

  #### 开发说明
  - 点击确定后，系统自动创建一个流程，并且开流程为极简模式。
  - 此流程的表单，是从当前实体表单中复制而来的。
  - 您可以根据自己的需要新增与删除字段。
  - <a href=https://www.bilibili.com/video/BV12P4y1p74h/>流程与实体的关系</a>
    
  `);o(this,"DocsFlowSingle",`
   
  #### 帮助
  - 在一个单据中，仅仅发起一次的流程，我们成为单次流程。
  - 比如：合同，发起审核流程，注销流程。
  - 创建单次流程系统为当前表单设置为如下字段,其中XXX是流程编号.
  - WFStateXXXX, 状态.
  - FlowStarterXXXX, 发起人名称.
  - FlowStartRDT, 发起日期.
  - FlowEndNodeIDXXX, 结束节点.
  - FlowEndNodeNameXXX, 节点名称.
  - WorkIDXXX, 工作ID.
  - 流程在运行过程中会更新这些字段.
  #### 1.数据引用模式
  - 创建的流程类型为绑定单表单流程，绑定的表单就是当前的表单.
  - 把当前的低代码开发的表单绑定到每个节点上.
  - 表单与节点的关系属性里设置, WhoIsPK 为 父流程节点ID或者单据OID.
   #### 2.数据复制模式
  - 创建的是极简模式的流程，开始节点表单的内容(字段)是从当前实体或者单据复制过去的.
  - 启动流程的时候，把当前的表单数据复制到开始节点表单上去,流程运转的数据与当前实体或者单据无关系.
  #### 开发说明
  - <a href=https://www.bilibili.com/video/BV12P4y1p74h/>流程与实体的关系</a>
  `);this.PageTitle="新建实体方法",this.ForEntityClassID="TS.CCBill.Method"}Init(){this.AddGroup("A","常规组件","icon-doc"),this.TextBox2_NameNo(e.Link,"自定义链接",this.Docs0,"","URL链接","链接名称","我的链接"),this.TextBox2_NameNo(e.Func,"方法",this.Docs1,"Func_","方法ID","方法名称","缴纳班费"),this.TextBox1_Name(e.FrmBBS,"BBS/评论/日志组件",this.Docs3,"名称","评论"),this.TextBox1_Name(e.DataVer,"数据快照",this.Docs4,"名称","数据快照"),this.TextBox1_Name(e.DictLog,"操作日志",this.Docs5,"名称","操作日志"),this.TextBox1_Name(e.QRCode,"二维码",this.Docs6,"名称","二维码"),this.TextBox1_Name(e.DBList,"数据列表",this.Docs6,"名称","数据列表"),this.AddGroup("D","关联单据","icon-doc"),this.TextBox2_NameNo("NewBill","新建单据",this.HelpTodo,"Bill_","编号","名称","维修单");const i=this.RequestVal("FrmID"),c=`SELECT OID as No, Lab as Name FROM Sys_GroupField WHERE FrmID='${i}' AND  (CtrlID = '' OR CtrlID IS NULL) `,s=` SELECT MyPK AS No, Name, GroupID FROM Sys_MapAttr WHERE FK_MapData='${i}' 
    AND UIContralType <=4 AND KeyOfEn NOT IN ('OID','Rec','RDT','FID','Title','BillNo','BillState','FlowStarter',
    'FlowEmps',
    'FlowStartRDT','WFState','Emps')
    AND UIVisible=1 ORDER BY GroupID,Idx
    `;this.SelectItemsByGroupList("NewBill.SelectAttrs","选择字段",this.HelpUn,!0,c,s),this.SelectItemsByList("NewBill.SelectAttrs.Group","选择目录",this.HelpUn,!1,f.srcFrmTree),this.SelectItemsByGroupList("RefBill","关联单据",this.Desc100,!1,f.srcFrmTree,f.srcFrmListBill),this.SelectItemsByList("RefBill.DictID","选择关联字段ID",this.HelpUn,!1,this.RefBillAttrs),this.SelectItemsByList("RefBill.DictID.DictName","选择关联字段Name",this.HelpUn,!1,this.RefBillAttrs),this.AddGroup("C","流程类","icon-plane"),this.TextBox1_Name(e.FlowBaseData,"基础数据变更流程",this.Docs11,"流程名称","基础数据变更流程"),this.TextBox1_Name(e.FlowEtc,"多次业务流程",this.Docs12,"流程名称","多次业务流程"),this.TextBox1_Name("FlowHostBill","寄宿流程",this.DocsFlowHostBill,"流程名称","寄宿流程"),this.AddBlank("RefFlow","关联流程","请使用创建后导入模式实现."),this.TextBox1_Name(e.SingleDictGenerWorkFlows,"实体流程汇总列表(综合流程列表)",this.SingleDictGenerWorkFlows,"流程名称","流程列表"),this.AddIcon("icon-link","Link"),this.AddIcon("icon-film","Func"),this.AddIcon("icon-bubbles","FrmBBS"),this.AddIcon("icon-docs","DataVer"),this.AddIcon("icon-film","DictLog"),this.AddIcon("icon-frame","QRCode"),this.AddIcon("icon-list","DBList"),this.AddIcon("icon-print","PrintRTF"),this.AddIcon("icon-print","PrintVSTOExcel"),this.AddIcon("icon-print","PrintVSTOWord"),this.AddIcon("icon-doc","NewBill"),this.AddIcon("icon-doc","RefBill"),this.AddIcon("icon-plane","FlowBaseData"),this.AddIcon("icon-plane","FlowEtc"),this.AddIcon("icon-plane","FlowSingle"),this.AddIcon("icon-plane","SingleDictGenerWorkFlows")}FlowFrmModel(){return P(this,null,function*(){return JSON.stringify([{No:"RefBill",Name:"实体表单引用模式"},{No:"DataCopy",Name:"实体数据复制模式"}])})}RefBillAttrs(){return P(this,null,function*(){const i=this.RequestVal("tb1","RefBill"),c=new u("BP.CCBill.WF_CCBill_Admin_Method");return c.AddPara("FrmID",i),yield c.DoMethodReturnString("GPN_Menthd_RefBill_BillAttrs")})}GenerSorts(){return P(this,null,function*(){const i=new x;return yield i.Retrieve(E.FrmID,this.PKVal,"Idx"),i})}Save_TextBox_X(i,c,s,w,T){return P(this,null,function*(){const t=new G;if(t.GroupID=c,t.GroupIDT=this.GetSortName(c),t.FrmID=this.PKVal,t.Icon=this.GetPageIcon(i),t.IsEnable=!0,t.Idx=100,t.Name=s,t.MethodModel=i,i===e.Link){t.Name=s,t.Docs=w,t.No=C.GenerGUID(),t.SetPara("EnName","TS.CCBill.MethodLink"),yield t.Insert();const r=N.UrlEn("TS.CCBill.MethodLink",t.No);return new d(F.GoToUrl,r)}if(i===e.Func){t.Name=s,t.Docs=w,t.No=C.GenerGUID(),t.SetPara("EnName","TS.CCBill.MethodFunc"),t.MethodID=w,yield t.Insert();const r=N.UrlEn("TS.CCBill.MethodFunc",t.No);return new d(F.GoToUrl,r)}if(i==="NewBill"){const r=new _;if(r.No=w,(yield r.RetrieveFromDBSources())!=0)return new d(F.Error,"表单ID["+s+"]已经存在.")}if(i=="RefBill.DictID.DictName"){const r=this.RequestVal("FrmID"),l=this.RequestVal("tb2","RefBill"),h=this.RequestVal("tb1","RefBill"),m=this.RequestVal("tb1","RefBill.DictID"),n=this.RequestVal("tb1","RefBill.DictID.DictName");t.Name=h,t.MethodModel="DictRefBill",t.No=r+"_"+l,t.Tag1=l,t.Tag2=h,t.SetPara("EnName","TS.CCBill.MethodDictRefBill"),t.SetPara("RefDictNo",m),t.SetPara("RefDictName",n),t.MethodID="DictRefBill",yield t.Insert();const a=N.UrlEn("TS.CCBill.MethodDictRefBill",t.No);return new d(F.GoToUrl,a)}if(i=="NewBill.SelectAttrs.Group"){const r=this.RequestVal("FrmID"),l=this.RequestVal("tb2","NewBill"),h=this.RequestVal("tb1","NewBill"),m=this.RequestVal("tb3","NewBill"),n=this.RequestVal("tb1","NewBill.SelectAttrs.Group"),a=new u("BP.WF.HttpHandler.WF_Admin_CCFormDesigner");a.AddUrlData(),a.AddPara("FK_FrmSort",n),a.AddPara("TB_No",l),a.AddPara("TB_Name",h),a.AddPara("TB_PTable",m),a.AddPara("DDL_PTableModel",0),a.AddPara("EntityType",1),a.AddPara("SelectAttrs",this.RequestVal("tb1","NewBill.SelectAttrs")),a.AddPara("DictFrmID",r),yield a.DoMethodReturnString("NewFrmGuide_Create"),t.Name=h,t.MethodModel="DictRefBill",t.No=r+"_"+l,t.Tag1=l,t.Tag2=h,t.SetPara("EnName","TS.CCBill.MethodDictRefBill"),t.SetPara("RefDictNo",r+"No"),t.SetPara("RefDictName",r+"Name"),t.MethodID="DictRefBill",yield t.Insert();const S=N.UrlEn("TS.CCBill.MethodDictRefBill",t.No);return new d(F.GoToUrl,S)}if(i===e.FrmBBS||i===e.DBList||i===e.DictLog||i===e.QRCode||i==e.DataVer){if(t.No=this.PKVal+"_"+i,yield t.IsExits()){if(i!=e.DBList){alert("该组件已经存在,不可重复添加.");return}t.No=C.GenerGUID(),t.MethodID=i}t.Name=s,i===e.FrmBBS&&(t.Icon="icon-film"),i===e.DictLog&&(t.Icon="icon-eye"),i===e.QRCode&&(t.Icon="icon-frame"),i===e.DataVer&&(t.Icon="icon-camera"),i===e.DBList&&(t.Icon="icon-drop"),t.SetPara("EnName","TS.CCBill.Method"+i),yield t.Insert();const r=N.UrlEn(t.GetParaString("EnName",""),t.No);return new d(F.GoToUrl,r)}if(i===e.PrintHtml||i===e.PrintPDF||i==="PrintVSTOWord"||i==="PrintVSTOExcel"||i===e.PrintRTF||i==e.PrintZip){if(t.No=this.PKVal+"_"+i,(i===e.PrintRTF||i=="PrintVSTOWord"||i=="PrintVSTOExcel")&&(yield t.IsExits())==!0)t.No=C.GenerGUID();else if((yield t.IsExits())==!0){alert("该组件已经存在,不可重复添加.");return}t.Name=s,i===e.PrintHtml&&(t.Icon="icon-printer"),i===e.PrintPDF&&(t.Icon="icon-printer"),i===e.PrintRTF&&(t.Icon="icon-printer"),i==="PrintVSTOWord"&&(t.Icon="icon-printer"),i==="PrintVSTOExcel"&&(t.Icon="icon-printer"),i===e.PrintZip&&(t.Icon="icon-cloud-download"),t.Tag1=i,i=="PrintRTF"||i==="PrintVSTOWord"||i==="PrintVSTOExcel"?t.SetPara("EnName","TS.CCBill.MethodPrintRTF"):t.SetPara("EnName","TS.CCBill.MethodPrint"),yield t.Insert();const r="/src/WF/Comm/En.vue?EnName=TS.CCBill.MethodFlowBaseData&PKVal="+t.No;return new d(F.GoToUrl,r)}if(i===e.FlowBaseData){const r=s;let l=this.RefPKVal;(l==null||l==null)&&(l=this.RequestVal("FrmID"));const h=c;(l==null||l=="")&&(l=this.PKVal);const m=new I("BP.Sys.MapData",l);m.No=l,yield m.Retrieve();const n=new u("BP.CCBill.WF_CCBill_Admin_Method");n.AddPara("SortNo",m.data.FK_FormTree),n.AddPara("FlowName",r),n.AddPara("Name",r),n.AddPara("FrmID",l),n.AddPara("FlowDevModel",1),n.AddPara("GroupID",h),n.AddPara("ModuleNo","");const a=yield n.DoMethodReturnString("FlowBaseData_Save"),S=N.UrlEn("TS.CCBill.MethodFlowBaseData",a);return new d(F.GoToUrl,S)}if(i==e.RefFlowTrack){if(t.No=this.PKVal+"_"+i,yield t.IsExits()){alert("该组件已经存在,不可重复添加.");return}t.Name=s,t.Icon="icon-doc",t.SetPara("EnName","TS.CCBill.Method"+i),yield t.Insert();const r=N.UrlEn(t.GetParaString("EnName",""),t.No);return new d(F.GoToUrl,r)}if(i===e.FlowEtc||i==="FlowHostBill"||i==="FlowSingleCopyData"){const r=s;let l=this.RefPKVal;(l==null||l==null)&&(l=this.RequestVal("FrmID"));const h=c;(l==null||l=="")&&(l=this.PKVal);const m=new I("BP.Sys.MapData",l);m.No=l,yield m.Retrieve();const n=new u("BP.CCBill.WF_CCBill_Admin_Method");n.AddPara("SortNo",m.FK_FormTree),n.AddPara("FlowName",r),n.AddPara("Name",r),n.AddPara("FrmID",l),n.AddPara("FlowDevModel",i==="FlowHostBill"?3:1),n.AddPara("GroupID",h),n.AddPara("ModuleNo",""),n.AddPara("FlowModel",i);const a=yield n.DoMethodReturnString("FlowEtc_Save"),S=N.UrlEn("TS.CCBill.Method"+i,a);return new d(F.GoToUrl,S)}if(i===e.SingleDictGenerWorkFlows){if(t.No=this.PKVal+"_"+i,(yield t.IsExits())==!0){alert("该组件已经存在,不可重复添加.");return}t.Name=s,t.MethodID=e.SingleDictGenerWorkFlows,t.MethodModel=e.SingleDictGenerWorkFlows,t.RefMethodType=1,t.Icon="icon-drop",t.SetPara("EnName","TS.CCBill.MethodSingleDictGenerWorkFlow"),t.Insert();const r="/src/WF/Comm/En.vue?EnName=TS.CCBill.MethodSingleDictGenerWorkFlow&PKVal="+t.No;return new d(F.GoToUrl,r)}})}}export{Y as GPN_Method,e as MethodModel};
