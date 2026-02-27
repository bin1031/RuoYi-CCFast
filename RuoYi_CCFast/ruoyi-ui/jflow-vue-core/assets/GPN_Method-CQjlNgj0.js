var G=Object.defineProperty;var _=(h,N,o)=>N in h?G(h,N,{enumerable:!0,configurable:!0,writable:!0,value:o}):h[N]=o;var e=(h,N,o)=>_(h,typeof N!="symbol"?N+"":N,o);var u=(h,N,o)=>new Promise((P,c)=>{var S=m=>{try{t(o.next(m))}catch(B){c(B)}},E=m=>{try{t(o.throw(m))}catch(B){c(B)}},t=m=>m.done?P(m.value):Promise.resolve(m.value).then(S,E);t((o=o.apply(h,N)).next())});import{X as M,H as p,D as T,r as D,G as a,k as s,cd as R,l as I,W as f}from"./entry/index-D1KiW6Ye-1772173619516.js";import{GroupMethods as V}from"./GroupMethod-B6JlDYW7.js";import{Method as W}from"./Method-Cy8oGRVC.js";import{MapData as x}from"./MapData-LaKCjg3t.js";import{FlowSort as g}from"./FlowSort-CJhokLb4.js";import{MySystem as k}from"./MySystem-B0b6noZQ.js";import{Menus as y}from"./Menu-DgDx9NPD.js";import{FrmSort as b}from"./FrmSort-CJt-GZy0.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./PCenter-lBIa8GRF.js";import"./PowerCenter-BpNmIED5.js";import"./EnumLab-CsLi93T0.js";import"./FlowAdm-0c_vLlVP.js";import"./PG_Module2Menu-xOyjBHt-.js";import"./PageBasePanelGroup-D8t1ppBa.js";import"./Module-DNvyPcQk.js";import"./TreeEnsDBView-CB4McCAg.js";import"./GenerDBSrc-BZCNG-GA.js";import"./FrameworkExt-CCcdiwaa.js";import"./BaseEntityExt-3AR52S3C.js";import"./ModuleLang-CjkvzyLE.js";import"./MapFrmFool-DqJjT9c6.js";import"./FrmPrintTemplate-BTucurzA.js";import"./FrmPrintDB-C6endRZK.js";import"./MapDataVer-D0IwoXe1.js";import"./AttrString-oxhu3Lq_.js";import"./AttrHide-CjSkWPnK.js";import"./AttrEnum-Dx5hXUaO.js";import"./AttrNum-Bjmv6xiR.js";import"./AttrSFSQL-D92oyK9f.js";import"./AttrDT-CR6qCVaL.js";import"./GPE_FrmReferencePanel-IyD9TL1S.js";import"./MapExt-BqYiDMSK.js";import"./PageBaseGroupEdit-XA5NiGIs.js";import"./Help-D0bDMZWg.js";import"./GPN_FrmExpImp-DwZcVmDZ.js";import"./Entity-B3g17D0i.js";import"./Request-j_r_8a0J.js";import"./GroupField-CtnAntNI.js";import"./EntityOID-DrWiFFKy.js";import"./download-BqABmCsN.js";import"./base64Conver-t-3tszFb.js";import"./BSEntities-ChBcQIFY.js";import"./BtnLab-B_NsLuN3.js";import"./EntityNodeID-BY6_fOZc.js";import"./GroupFieldLang-Dow2f21o.js";import"./MapAttrLang-Dboae2_c.js";import"./MapDtlLang-BAlpwo5h.js";import"./MapDtl-Cv0K0k9Z.js";import"./FrmAttachmentLang-AMG5ByMj.js";import"./FrmAttachment-BZKq_RtW.js";import"./SysEvent-BQ5C-aip.js";import"./GPE_FrmBodySecret-Bsoygj2d.js";import"./GPE_FrmWorkModel-DpiY5Zgc.js";import"./GPE_FrmType-BDpeQFC4.js";import"./SysEnumLang-BFjWqXvG.js";import"./GroupMethodLang-YF5yugmT.js";import"./MethodLang-EqypikT4.js";import"./GPE_GenerDBSrcSearch-B2Q2vwxP.js";import"./FrmOrg-DfE18tEs.js";import"./MenuLang-D9zM318R.js";import"./MySystemLang-BTswRQlt.js";class i{}e(i,"Link","Link"),e(i,"Func","Func"),e(i,"Bill","Bill"),e(i,"FrmBBS","FrmBBS"),e(i,"DataVer","DataVer"),e(i,"DictLog","DictLog"),e(i,"QRCode","QRCode"),e(i,"DBList","DBList"),e(i,"Toolbar","Toolbar"),e(i,"ImpFromFile","ImpFromFile"),e(i,"PrintRTF","PrintRTF"),e(i,"PrintHtml","PrintHtml"),e(i,"PrintPDF","PrintPDF"),e(i,"PrintZip","PrintZip"),e(i,"FlowBaseData","FlowBaseData"),e(i,"RefFlowTrack","RefFlowTrack"),e(i,"FlowEtc","FlowEtc"),e(i,"FlowSingle","FlowSingle"),e(i,"FlowNewEntity","FlowNewEntity"),e(i,"SingleDictGenerWorkFlows","SingleDictGenerWorkFlows");class Jt extends M{constructor(){super("GPN_Method");e(this,"SingleDictGenerWorkFlows",`
  #### 帮助
  - 一个实体发起的所有流程
  - 比如：在一个学生身上发起的：请假流程、入党申请流程、基本资料变更流程。
  - 比如：在一个固定资产身发起的：领用流程、维修流程、折旧流程、移交流程。
  - 所有的流程都组合一个表显示出来。
  `);e(this,"Desc100","暂未开放");e(this,"Docs0",`
  #### 帮助
   - 用于解决不能实现的，对实体的操作个性化较强的功能。
   - 比如：您输入的url为外部链接: http://ccbpm.cn/MyUrl.htm
   - 比如：您需要打开系统内部的一个vue文件: /src/WF/Comm/En.vue 这个文件必须位于项目内部。
   - 系统将解析为: http://ccbpm.cn/MyUrl.htm?WorkID=xxxx&FrmID=xxxx&UserNo=xxxx&Token=xxxx。
  #### 效果图
  ![输入图片说明](./resource/CCFast/CCBill/Method/Img/Link.png "屏幕截图.png")      
  `);e(this,"Docs1",`
  #### 帮助
  - 对一个实体记录，执行相关的操作。
  - 例如：执行一段SQL或者Javascript脚本。
  #### 无参数的方法效果
  ![输入图片说明](./resource/CCFast/CCBill/Method/Img/Func.png "屏幕截图.png")    
  #### 有参数的方法效果
  ![输入图片说明](./resource/CCFast/CCBill/Method/Img/Func2.png "屏幕截图.png")    
  `);e(this,"Docs2",`
  #### 帮助
   - 单据就是依赖于实体存在流水性质的记账凭证。
   - 比如：出门证、介绍信、证明函。
   - 比如：出库单、入库单。
  `);e(this,"Docs3",`
  #### 帮助
  - 一个实体里只有一个该组件菜单。
  - 应用场景：填写客户跟踪信息、实体跟踪记录、实体留言记录、多个人对一个实体的操作记录。
  #### 效果图
  ![输入图片说明](./resource/CCFast/CCBill/Method/Img/FrmBBS.png "屏幕截图.png")     
  `);e(this,"Docs4",`
  #### 帮助
  - 类似于数据库的备份。
  - 可以在一定的事件对当前的实体进行数据备份，可以恢复数据到指定的数据备份。
  #### 效果图
  ![输入图片说明](./resource/CCFast/CCBill/Method/Img/DataVer.png "屏幕截图.png") 
  `);e(this,"Docs5",`
  #### 帮助
  - 操作日志，留存操作痕迹。
  #### 效果图
  ![输入图片说明](./resource/CCFast/CCBill/Method/Img/DictLog.png "屏幕截图.png") 
  `);e(this,"Docs6",`
  #### 帮助
  - 该二维码是一个用于数据扫描查看的二维码。
  -  用户扫一扫就可以在手机上查看该表单的信息。
  -  如果您需要填报二维码，请在菜单新建【表单填报二维码】。
  #### 效果图
  ![输入图片说明](./resource/CCFast/CCBill/Method/Img/QRCode.png "屏幕截图.png") 
  `);e(this,"Docs13",`
  #### 帮助
  - 写一个sql语句，返回一个列表
  `);e(this,"Docs7",`
  #### 帮助
  - ccfrom提供三种打印模式，以模版类型划分，分别是：rtf、vstoExcel、vstoWord。
  - rtf不需要安装插件，需要通过替换标记生成vsto文件。
  - vstoWord、vstoExcel需要安装插件才能完成。

  #### 打印模版设置
  - 三种模式的打印，必须首先设置打印模版。
  - 设置步骤: 表单设计器=》表单属性=》打印模版。
  #### 运行图1
  ![输入图片说明](./resource/CCFast/CCBill/Method/Img/ToolbarRuning.png "屏幕截图.png") 
  #### 效果图2
  ![输入图片说明](./resource/CCFast/CCBill/Method/Img/ToolbarSetting.png "屏幕截图.png")    
  `);e(this,"Docs8",`
  #### 帮助
  - 无
  `);e(this,"Docs9",`
  #### 帮助
  - 无
  `);e(this,"Docs10",`
  #### 帮助
  -无
  `);e(this,"Docs11",`
  #### 帮助
  - 比如：基础资料变更、法人变更、企业变更、状态变更。
  - 操作当前一行数据（一个实体的基础数据变更)。
  - 流程结束后，系统就会把这些字段同步到实体中去。
  - <a target="_blank" href="https://www.bilibili.com/video/BV11dQqYDEf3/">流程与实体的关系</a>
  #### 开发说明
  - 点击确定后，系统自动创建一个极简模式流程。
  - 此流程的表单，是从当前实体表单中复制而来的。
  - 您可以根据自己的需要新增与删除字段。
  - 可以在方法属性里，设置数据同步方式与同步内容。
  #### 效果图
  ![输入图片说明](./resource/CCFast/CCBill/Method/Img/FlowBaseData.png "屏幕截图.png")    
  `);e(this,"DocsFlowHostBill",`
  #### 应用场景
  - 一个单据(合同)，需要绑定到一个流程上做审批，在流程运行过程中对表单数据的修改，即可反映到单据上，既修改的数据就是单据的记录。
  - 单据为流程运动提供审批数据，流程在运动过程中，影响单据的BillState的状态。
  - 单据是宿主，流程是寄生虫，一个宿主可以有多个寄生虫。
  - 单据在一个时间点，只能把数据提供给一个寄生虫使用。
  - ccbpm把上述模式称为【宿主流程】。
  - 流程发起后，单据的BillState不能修改，属于审批状态，流程走完以后，设置归档状态。
  - 流程没有完成，就不能再发起，只能发起一次。
  - 流程运动过程中退回，要更新单据的 BillState 状态，设置为退回。
  #### 设计实现
  - 该流程是绑定独立表单，该表单就是单据。
  - 在表单与节点的关系中，设置 WhoIsPK 是父流程ID或单据OID。
  - 启动流程的时候，系统就会设置 WF_GenerWorkFlow 的 PWorkID= 单据的OID，PFlowNo=单据的FrmID，PNodeID=0，PEmpNo=@WebUser.No
  - 该流程不能被独立发起。
  - 流程运动过程中影响单据的状态Frm_GenerBill 的 BillState。
  `);e(this,"DocsFlowSingleCopyData",`
    #### 应用场景
    - 一个单据(合同)，需要绑定一个流程上做审批，在流程运行过程中对表单数据的修改，即可反映到单据上，既修改的数据就是单据的记录。
    - ccbpm把上述模式称为应用单据数据审批模式。
    #### 设计实现
    - 该流程是绑定独立表单，该表单就是单据。
    - 在表单与节点的关系中，设置 WhoIsPK 是父流程ID或单据OID。
    - 启动流程的时候，系统就会设置 PWorkID= 单据的OID，PFlowNo=单据的FrmID，PNodeID=0，PEmpNo=@WebUser.No
    `);e(this,"Docs12",`
  #### 帮助
  - 比如：物业费缴纳、维修流程、派车流程、处罚流程、嘉奖流程、三好学生评定。
  - 流程运行完毕后，就作为业务查询数据。
  - 启动流程的时候，单据数据copy到开始节点上。
  #### 开发说明
  - 点击确定后，系统自动创建一个极简模式的流程。
  - 此流程的表单，是从当前实体表单中复制而来的。
  - 您可以根据自己的需要新增与删除字段。
  - <a href=https://www.bilibili.com/video/BV12P4y1p74h/>流程与实体的关系</a>
    
  `);e(this,"DocsFlowSingle",`
  #### 帮助
  - 在一个单据中，仅仅发起一次的流程，我们成为单次流程。
  - 比如：合同，发起审核流程，注销流程。
  - 创建单次流程系统为当前表单设置为如下字段,其中XXX是流程编号。
  - WFStateXXXX，状态。
  - FlowStarterXXXX，发起人名称。
  - FlowStartRDT，发起日期。
  - FlowEndNodeIDXXX，结束节点。
  - FlowEndNodeNameXXX，节点名称。
  - WorkIDXXX，工作ID。
  - 流程在运行过程中会更新这些字段。
  #### 1.数据引用模式
  - 创建的流程类型为绑定单表单流程，绑定的表单就是当前的表单。
  - 把当前的低代码开发的表单绑定到每个节点上。
  - 表单与节点的关系属性里设置，WhoIsPK 为 父流程节点ID或者单据OID。
   #### 2.数据复制模式
  - 创建的是极简模式的流程，开始节点表单的内容(字段)是从当前实体或者单据复制过去的。
  - 启动流程的时候，把当前的表单数据复制到开始节点表单上去,流程运转的数据与当前实体或者单据无关系。
  #### 开发说明
  - <a href=https://www.bilibili.com/video/BV12P4y1p74h/>流程与实体的关系</a>
  `);this.PageTitle="新建实体方法",this.ForEntityClassID="TS.CCBill.Method"}Init(){return u(this,null,function*(){this.AddGroup("A","常规组件","icon-doc"),this.TextBox2_NameNo(i.Link,"自定义链接",this.Docs0,"","URL链接","链接名称","我的链接"),this.TextBox2_NameNo(i.Func,"方法",this.Docs1,"Func_","方法ID","方法名称","缴纳班费"),this.TextBox1_Name(i.FrmBBS,"BBS/评论/日志组件",this.Docs3,"名称","评论"),this.TextBox1_Name(i.DataVer,"数据快照",this.Docs4,"名称","数据快照"),this.TextBox1_Name(i.DictLog,"操作日志",this.Docs5,"名称","操作日志"),this.TextBox1_Name(i.QRCode,"二维码",this.Docs6,"名称","二维码"),this.TextBox1_Name(i.DBList,"数据列表",this.Docs13,"名称","数据列表"),this.AddGroup("C","新建流程","icon-plane"),this.TextBox1_Name(i.FlowBaseData,"基础数据变更流程",this.Docs11,"流程名称","基础数据变更流程"),this.TextBox1_Name(i.FlowEtc,"多次业务流程",this.Docs12,"流程名称","多次业务流程");const o=new x(this.params.PKVal);yield o.Retrieve(),o.EntityType!=5&&this.TextBox1_Name("FlowHostBill","寄宿流程",this.DocsFlowHostBill,"流程名称","寄宿流程"),this.AddBlank("RefFlow","关联流程","请使用创建后导入模式实现"),this.TextBox1_Name(i.SingleDictGenerWorkFlows,"实体流程汇总列表(综合流程列表)",this.SingleDictGenerWorkFlows,"流程名称","流程列表"),this.AddGroup("E","引入流程(开发中)","icon-plane"),this.AddBlank("RefFlow1","寄宿流程","请使用创建后导入模式实现."),this.AddBlank("RefFlow2","多次业务流程","请使用创建后导入模式实现."),this.AddIcon("icon-link","Link"),this.AddIcon("icon-film","Func"),this.AddIcon("icon-bubbles","FrmBBS"),this.AddIcon("icon-docs","DataVer"),this.AddIcon("icon-film","DictLog"),this.AddIcon("icon-frame","QRCode"),this.AddIcon("icon-list","DBList"),this.AddIcon("icon-print","PrintRTF"),this.AddIcon("icon-print","PrintVSTOExcel"),this.AddIcon("icon-print","PrintVSTOWord"),this.AddIcon("icon-doc","NewBill"),this.AddIcon("icon-doc","RefBill"),this.AddIcon("icon-plane","FlowBaseData"),this.AddIcon("icon-plane","FlowEtc"),this.AddIcon("icon-plane","FlowSingle"),this.AddIcon("icon-plane","SingleDictGenerWorkFlows")})}FlowFrmModel(){return u(this,null,function*(){return JSON.stringify([{No:"RefBill",Name:"实体表单引用模式"},{No:"DataCopy",Name:"实体数据复制模式"}])})}RefBillAttrs(){return u(this,null,function*(){const o=this.RequestVal("tb1","RefBill"),P=new p("BP.CCBill.WF_CCBill_Admin_Method");return P.AddPara("FrmID",o),yield P.DoMethodReturnString("GPN_Menthd_RefBill_BillAttrs")})}GenerSorts(){return u(this,null,function*(){const o=new V;return yield o.Retrieve("FrmID",this.PKVal,"Idx"),o})}Save_TextBox_X(o,P,c,S,E){return u(this,null,function*(){const t=new W;if(t.GroupID=P,t.GroupIDT=this.GetSortName(P),t.FrmID=this.PKVal,t.Icon=this.GetPageIcon(o),t.IsEnable=!0,t.Idx=100,t.Name=c,t.MethodModel=o,o===i.Link){t.Name=c,t.Docs=S,t.No=T.GenerGUID(),t.SetPara("EnName","TS.CCBill.MethodLink"),yield t.Insert();const r=D.UrlEn("TS.CCBill.MethodLink",t.No);return new a(s.GoToUrl,r)}if(o===i.Func){t.Name=c,t.Docs=S,t.No=T.GenerGUID(),t.SetPara("EnName","TS.CCBill.MethodFunc"),t.MethodID=S,yield t.Insert();const r=D.UrlEn("TS.CCBill.MethodFunc",t.No);return new a(s.GoToUrl,r)}if(o==="NewBill"){const r=new x;if(r.No=S,(yield r.RetrieveFromDBSources())!=0)return new a(s.Error,"表单ID["+c+"]已经存在.")}if(o=="RefBill.DictID.DictName"){const r=this.RequestVal("FrmID"),d=this.RequestVal("tb2","RefBill"),n=this.RequestVal("tb1","RefBill"),F=this.RequestVal("tb1","RefBill.DictID"),C=this.RequestVal("tb1","RefBill.DictID.DictName");t.Name=n,t.MethodModel="DictRefBill",t.No=r+"_"+d,t.Tag1=d,t.Tag2=n,t.SetPara("EnName","TS.CCBill.MethodDictRefBill"),t.SetPara("RefDictNo",F),t.SetPara("RefDictName",C),t.MethodID="DictRefBill",yield t.Insert();const l=D.UrlEn("TS.CCBill.MethodDictRefBill",t.No);return new a(s.GoToUrl,l)}if(o=="NewBill.SelectAttrs.Group"){const r=this.RequestVal("FrmID"),d=this.RequestVal("tb2","NewBill"),n=this.RequestVal("tb1","NewBill"),F=this.RequestVal("tb3","NewBill"),C=this.RequestVal("tb1","NewBill.SelectAttrs.Group"),l=new p("BP.WF.HttpHandler.WF_Admin_CCFormDesigner");l.AddUrlData(),l.AddPara("FK_FrmSort",C),l.AddPara("TB_No",d),l.AddPara("TB_Name",n),l.AddPara("TB_PTable",F),l.AddPara("DDL_PTableModel",0),l.AddPara("EntityType",1),l.AddPara("SelectAttrs",this.RequestVal("tb1","NewBill.SelectAttrs")),l.AddPara("DictFrmID",r),yield l.DoMethodReturnString("NewFrmGuide_Create"),t.Name=n,t.MethodModel="DictRefBill",t.No=r+"_"+d,t.Tag1=d,t.Tag2=n,t.SetPara("EnName","TS.CCBill.MethodDictRefBill"),t.SetPara("RefDictNo",r+"No"),t.SetPara("RefDictName",r+"Name"),t.MethodID="DictRefBill",yield t.Insert();const w=D.UrlEn("TS.CCBill.MethodDictRefBill",t.No);return new a(s.GoToUrl,w)}if(o===i.FrmBBS||o===i.DBList||o===i.DictLog||o===i.QRCode||o==i.DataVer){if(t.No=this.PKVal+"_"+o,yield t.IsExits()){if(o!=i.DBList)return new a(s.Message,"该组件已经存在,不可重复添加。");t.No=T.GenerGUID(),t.MethodID=o}t.Name=c,o===i.FrmBBS&&(t.Icon="icon-film"),o===i.DictLog&&(t.Icon="icon-eye"),o===i.QRCode&&(t.Icon="icon-frame"),o===i.DataVer&&(t.Icon="icon-camera"),o===i.DBList&&(t.Icon="icon-drop"),t.SetPara("EnName","TS.CCBill.Method"+o),yield t.Insert();const r=D.UrlEn(t.GetParaString("EnName",""),t.No);return new a(s.GoToUrl,r)}if(o===i.PrintHtml||o===i.PrintPDF||o==="PrintVSTOWord"||o==="PrintVSTOExcel"||o===i.PrintRTF||o==i.PrintZip){if(t.No=this.PKVal+"_"+o,(o===i.PrintRTF||o=="PrintVSTOWord"||o=="PrintVSTOExcel")&&(yield t.IsExits())==!0)t.No=T.GenerGUID();else if((yield t.IsExits())==!0)return new a(s.Message,"该组件已经存在,不可重复添加。");t.Name=c,o===i.PrintHtml&&(t.Icon="icon-printer"),o===i.PrintPDF&&(t.Icon="icon-printer"),o===i.PrintRTF&&(t.Icon="icon-printer"),o==="PrintVSTOWord"&&(t.Icon="icon-printer"),o==="PrintVSTOExcel"&&(t.Icon="icon-printer"),o===i.PrintZip&&(t.Icon="icon-cloud-download"),t.Tag1=o,o=="PrintRTF"||o==="PrintVSTOWord"||o==="PrintVSTOExcel"?t.SetPara("EnName","TS.CCBill.MethodPrintRTF"):t.SetPara("EnName","TS.CCBill.MethodPrint"),yield t.Insert();const r="/src/WF/Comm/En.vue?EnName=TS.CCBill.MethodFlowBaseData&PKVal="+t.No;return new a(s.GoToUrl,r)}let m=this.RefPKVal;m||(m=this.RequestVal("FrmID"));let B="";if(o===i.FlowBaseData||o===i.FlowEtc||o==="FlowHostBill"||o==="FlowSingleCopyData"){const r=new y;yield r.Retrieve("FrmID",m);const d=r.filter(w=>w.MenuModel==="Bill"||w.MenuModel==="EntityNoName"||w.MenuModel==="Dict");let n="",F="CCFast",C="";if(d.length>=1){R.CCBPMRunModel!=I.Single&&(F="CCFast_"+f.OrgNo),B=d[0].SystemNo;const w=new k;w.No=B,yield w.Retrieve(),n=w.Name,C="低代码流程"}else{const w=new x;w.No=m,yield w.Retrieve(),B=w.FK_FormTree;const A=new b;A.No=B,yield A.Retrieve(),n=A.Name,F=R.CCBPMRunModel!=I.Single&&f.OrgNo||"1"}const l=new g;l.No=B,(yield l.IsExits())==!1&&(l.No=F,(yield l.IsExits())==!1&&F.startsWith("CCFast")&&(l.Name=C,R.CCBPMRunModel==I.Single?l.ParentNo="1":l.ParentNo=f.OrgNo,l.OrgNo=f.OrgNo,yield l.Insert()),l.No=B,l.Name=n,R.CCBPMRunModel==I.Single?l.ParentNo=F:l.ParentNo=f.OrgNo,l.OrgNo=f.OrgNo,yield l.Insert())}if(o===i.FlowBaseData){const r=c,d=P,n=new p("BP.CCBill.WF_CCBill_Admin_Method");n.AddPara("SortNo",B),n.AddPara("FlowName",r),n.AddPara("Name",r),n.AddPara("FrmID",m),n.AddPara("FlowDevModel",1),n.AddPara("GroupID",d),n.AddPara("ModuleNo","");const F=yield n.DoMethodReturnString("FlowBaseData_Save"),C=D.UrlEn("TS.CCBill.MethodFlowBaseData",F);return new a(s.GoToUrl,C)}if(o==i.RefFlowTrack){if(t.No=this.PKVal+"_"+o,yield t.IsExits())return new a(s.Message,"该组件已经存在,不可重复添加。");t.Name=c,t.Icon="icon-doc",t.SetPara("EnName","TS.CCBill.Method"+o),yield t.Insert();const r=D.UrlEn(t.GetParaString("EnName",""),t.No);return new a(s.GoToUrl,r)}if(o===i.FlowEtc||o==="FlowHostBill"||o==="FlowSingleCopyData"){const r=c,d=P,n=new p("BP.CCBill.WF_CCBill_Admin_Method");n.AddPara("SortNo",B),n.AddPara("FlowName",r),n.AddPara("Name",r),n.AddPara("FrmID",m),n.AddPara("FlowDevModel",o==="FlowHostBill"?3:1),n.AddPara("GroupID",d),n.AddPara("ModuleNo",""),n.AddPara("FlowModel",o);const F=yield n.DoMethodReturnString("FlowEtc_Save"),C=D.UrlEn("TS.CCBill.Method"+o,F);return new a(s.GoToUrl,C)}if(o===i.SingleDictGenerWorkFlows){if(t.No=this.PKVal+"_"+o,(yield t.IsExits())==!0)return new a(s.Message,"该组件已经存在,不可重复添加。");t.Name=c,t.MethodID=i.SingleDictGenerWorkFlows,t.MethodModel=i.SingleDictGenerWorkFlows,t.RefMethodType=1,t.Icon="icon-drop",t.SetPara("EnName","TS.CCBill.MethodSingleDictGenerWorkFlow"),yield t.Insert();const r="/src/WF/Comm/En.vue?EnName=TS.CCBill.MethodSingleDictGenerWorkFlow&PKVal="+t.No;return new a(s.GoToUrl,r)}})}}export{Jt as GPN_Method,i as MethodModel};
