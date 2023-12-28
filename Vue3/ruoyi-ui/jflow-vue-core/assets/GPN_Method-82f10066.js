var g=Object.defineProperty;var M=(d,m,o)=>m in d?g(d,m,{enumerable:!0,configurable:!0,writable:!0,value:o}):d[m]=o;var r=(d,m,o)=>(M(d,typeof m!="symbol"?m+"":m,o),o);var E=(d,m,o)=>new Promise((h,l)=>{var N=n=>{try{t(o.next(n))}catch(i){l(i)}},T=n=>{try{t(o.throw(n))}catch(i){l(i)}},t=n=>n.done?h(n.value):Promise.resolve(n.value).then(N,T);t((o=o.apply(d,m)).next())});import{fc as A,d8 as _,eZ as F,ad as P,gj as p,H as x,gZ as U}from"./index-68beeb37.js";import{GroupMethods as R,GroupMethodAttr as W}from"./GroupMethod-e3ff8171.js";import{Method as y}from"./Method-e85d4163.js";import G from"./BSEntity-04e1e554.js";class e{}r(e,"Link","Link"),r(e,"Func","Func"),r(e,"Bill","Bill"),r(e,"FrmBBS","FrmBBS"),r(e,"DataVer","DataVer"),r(e,"DictLog","DictLog"),r(e,"QRCode","QRCode"),r(e,"Toolbar","Toolbar"),r(e,"ImpFromFile","ImpFromFile"),r(e,"PrintRTF","PrintRTF"),r(e,"PrintHtml","PrintHtml"),r(e,"PrintPDF","PrintPDF"),r(e,"PrintZip","PrintZip"),r(e,"FlowBaseData","FlowBaseData"),r(e,"FlowEtc","FlowEtc"),r(e,"FlowNewEntity","FlowNewEntity"),r(e,"SingleDictGenerWorkFlows","SingleDictGenerWorkFlows");class H extends A{constructor(){super("GPN_Method");r(this,"SingleDictGenerWorkFlows",`
  #### 帮助
  - 一个实体发起的所有流程
  - 比如：在一个学生身上发起的，请假流程、入党申请流程、基本资料变更流程.
  - 比如：在一个固定资产身发起的：领用流程、维修流程、折旧流程、移交流程.
  - 所有的流程都组合一个表显示出来
  `);r(this,"Desc100","暂未开放");r(this,"DocSelfUrl",`
 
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

  `);r(this,"Docs0",`
  
  #### 帮助
   - 用于解决不能实现的对实体的操作个性化较强的功能。
   - 比如：您输入的url为: http://ccbpm.cn/MyUrl.htm
   - 系统将解析为: http://ccbpm.cn/MyUrl.htm?WorkID=xxxx&FrmID=xxxx&UserNo=xxxx&Token=xxxx
   - 该链接显示在查询工具栏上。
  #### 效果图
  ![输入图片说明](/src/CCFast/CCBill/Method/Img/Link.png "屏幕截图.png")      
        `);r(this,"Docs1",`
   
  #### 帮助
  - 对一个实体记录，执行相关的操作。
  - 执行一段SQL, Javascript, Url, 类。
  #### 无参数的方法效果
  ![输入图片说明](/src/CCFast/CCBill/Method/Img/Func.png "屏幕截图.png")    
  #### 有参数的方法效果
  ![输入图片说明](/src/CCFast/CCBill/Method/Img/Func2.png "屏幕截图.png")    
        `);r(this,"Docs2",`
  
  #### 帮助
   - 单据就是依赖与实体存在流水性质的记账凭证。
   - 比如：出门证、介绍信、证明函。
   - 比如：出库单、入库单。
   - 创建单据后，不需要审批，或者简单的审批就可以设置为入库状态的数据。
    
  `);r(this,"Docs3",`
   
  #### 帮助
  - 一个实体里只有一个该组件菜单
  - 应用场景：填写客户跟踪信息、实体跟踪记录、实体留言记录、多个人对一个实体的操作记录。
  #### 效果图
  ![输入图片说明](/src/CCFast/CCBill/Method/Img/FrmBBS.png "屏幕截图.png")     
  `);r(this,"Docs4",`
   
  #### 帮助
  - 类似与数据库的备份
  - 可以在一定的事件对当前的实体进行数据备份，可以恢复到数据到指定的数据备份。
  #### 效果图
  ![输入图片说明](/src/CCFast/CCBill/Method/Img/DataVer.png "屏幕截图.png") 
    
  `);r(this,"Docs5",`
   
  #### 帮助
  - 操作日志，留存操作痕迹。
  #### 效果图
  ![输入图片说明](/src/CCFast/CCBill/Method/Img/DictLog.png "屏幕截图.png") 
    
  `);r(this,"Docs6",`
   
  #### 帮助
  - 该二维码是一个用于数据扫描查看的二维码。
  -  用户扫一扫就可以在手机上查看该表单的信息。
  -  如果您需要填报二维码，请在菜单新建【表单填报二维码】。
  #### 效果图
  ![输入图片说明](/src/CCFast/CCBill/Method/Img/QRCode.png "屏幕截图.png") 
    
  `);r(this,"Docs7",`
   
  #### 帮助
  - 第工具栏按钮权限属于实体组件的一部分。
  - 按照节点属性的设置习惯，我们把其放入了实体属性里设置。
  #### 运行图
  ![输入图片说明](/src/CCFast/CCBill/Method/Img/ToolbarRuning.png "屏幕截图.png") 
  #### 效果图
  ![输入图片说明](/src/CCFast/CCBill/Method/Img/ToolbarSetting.png "屏幕截图.png")    
  `);r(this,"Docs8",`
   
  #### 帮助
  -
  `);r(this,"Docs9",`
   
  #### 帮助
  - 
    
  `);r(this,"Docs10",`
   
  #### 帮助
  - 
    
  `);r(this,"Docs11",`
   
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
  ![输入图片说明](/src/CCFast/CCBill/Method/Img/FlowBaseData.png "屏幕截图.png")    
  `);r(this,"Docs12",`
   
  #### 帮助
  - 比如：物业费缴纳、维修流程、派车流程、处罚流程、嘉奖流程、三好学生评定。
  - 流程运行完毕后，就作为业务查询数据。
  #### 开发说明
  - 点击确定后，系统自动创建一个流程，并且开流程为极简模式。
  - 此流程的表单，是从当前实体表单中复制而来的。
  - 您可以根据自己的需要新增与删除字段。
  - <a href=https://www.bilibili.com/video/BV12P4y1p74h/>流程与实体的关系</a>
    
  `);this.PageTitle="新建实体方法",this.ForEntityClassID="TS.CCBill.Method"}Init(){this.AddGroup("A","常规组件"),this.TextBox2_NameNo(e.Link,"自定义链接",this.Docs0,"","URL链接","链接名称","我的链接"),this.TextBox2_NameNo(e.Func,"方法",this.Docs1,"Func_","方法ID","方法名称","缴纳班费"),this.TextBox3_NameNoNote(e.Bill,"单据:缴费单、维修单、报销单不需流程审批.",this.Docs2,"Bill_","表单编号","表单名称","存储表","缴费单"),this.TextBox1_Name(e.FrmBBS,"BBS/评论/日志组件",this.Docs3,"名称","评论"),this.TextBox1_Name(e.DataVer,"数据快照",this.Docs4,"名称","数据快照"),this.TextBox1_Name(e.DictLog,"操作日志",this.Docs5,"名称","操作日志"),this.TextBox1_Name(e.QRCode,"二维码(扫码手机上查看)",this.Docs6,"名称","二维码"),this.AddGroup("B","实体组件"),this.TextBox1_Name(e.PrintRTF,"RTF模板打印",this.Docs7,"名称","打印"),this.TextBox1_Name(e.PrintHtml,"Html打印",this.Docs7,"名称","打印"),this.TextBox1_Name(e.PrintPDF,"PDF打印",this.Docs7,"名称","PDF打印"),this.TextBox1_Name(e.PrintZip,"打包下载",this.Docs7,"名称","打包下载"),this.AddGroup("C","流程类"),this.TextBox1_Name(e.FlowBaseData,"(实体)修改基础数据流程",this.Docs11,"流程名称","学生信息变更流程"),this.TextBox1_Name(e.FlowEtc,"(实体)其他业务流程",this.Docs12,"流程名称","行政处罚流程"),this.TextBox1_Name(e.SingleDictGenerWorkFlows,"实体流程汇总列表(综合流程列表)",this.SingleDictGenerWorkFlows,"流程名称","流程列表")}GenerSorts(){return E(this,null,function*(){const o=new R;return yield o.Retrieve(W.FrmID,this.PKVal,"Idx"),o})}Save_TextBox_X(o,h,l,N,T){return E(this,null,function*(){const t=new y;if(t.GroupID=h,t.GroupIDT=this.GetSortName(h),t.FrmID=this.PKVal,t.Icon="icon-drop",t.IsEnable=!0,t.Idx=100,t.Name=l,t.MethodModel=o,o===e.Link){t.Name=l,t.Docs=N,t.No=_.GenerGUID(),t.SetPara("EnName","TS.CCBill.MethodLink"),yield t.Insert();const n="/src/WF/Comm/En.vue?EnName="+t.GetParaString("EnName","")+"&PKVal="+t.No;return new F(P.GoToUrl,n)}if(o===e.Func){t.Name=l,t.Docs=N,t.No=_.GenerGUID(),t.SetPara("EnName","TS.CCBill.MethodFunc"),yield t.Insert();const n="/src/WF/Comm/En.vue?EnName="+t.GetParaString("EnName","")+"&PKVal="+t.No;return new F(P.GoToUrl,n)}if(o===e.Bill){const n=this.PKVal,i=N,B=l,u=T,w=new p;if((yield w.Retrieve("UrlExt",n,"MenuModel","Dict"))==0){alert("没有查询到菜单.");return}const C=w[0],a=C.ModuleNo;let s=new x("BP.WF.HttpHandler.WF_Admin_CCFormDesigner");s.AddUrlData(),s.AddPara("FK_FrmSort",C.SystemNo),s.AddPara("TB_No",i),s.AddPara("TB_Name",B),s.AddPara("TB_PTable",u),s.AddPara("DDL_PTableModel",0),s.AddPara("EntityType",1);const D=yield s.DoMethodReturnString("NewFrmGuide_Create");alert(D),s=new x("BP.CCBill.WF_CCBill_Admin_Method"),s.AddPara("DictFrmID",n),s.AddPara("BillFrmID",l);const I=s.DoMethodReturnString("Bill_Save");alert(I),t.MethodModel="Bill",t.Mark="Search",t.FrmID=n,t.UrlExt=i,t.Tag1=i,t.Icon="icon-note",t.Idx=0,t.IsEnable=1,t.SetPara("EnName","TS.CCBill.MethodBill"),t.No=n+"_"+i,yield t.Insert();const c=new U;c.ModuleNo=a,c.SystemNo=C.SystemNo,c.Name=B,c.UrlExt="../CCBill/SearchBill.htm?FrmID="+i+"&From=Dict&PFrmID="+n,c.MenuModel=e.Bill,c.Icon="icon-note",c.Mark="BillDictSearch",c.Tag1=i,c.FrmID=n,c.Idx=1,c.IsEnable=1,c.No=t.No,yield c.Insert();const f="/src/WF/Comm/En.vue?EnName="+t.GetParaString("EnName","")+"&PKVal="+t.No;return new F(P.GoToUrl,f)}if(o===e.FrmBBS||o===e.DictLog||o===e.QRCode||o==e.DataVer){if(t.No=this.PKVal+"_"+o,(yield t.IsExits())==!0){alert("该组件已经存在,不可重复添加.");return}t.Name=l,o===e.FrmBBS&&(t.Icon="icon-film"),o===e.DictLog&&(t.Icon="icon-eye"),o===e.QRCode&&(t.Icon="icon-frame"),o===e.DataVer&&(t.Icon="icon-camera"),t.SetPara("EnName","TS.CCBill.Method"+o),yield t.Insert();const n="/src/WF/Comm/En.vue?EnName="+t.GetParaString("EnName","")+"&PKVal="+t.No;return new F(P.GoToUrl,n)}if(o===e.PrintHtml||o===e.PrintPDF||o===e.PrintRTF||o==e.PrintZip){if(t.No=this.PKVal+"_"+o,(yield t.IsExits())==!0){alert("该组件已经存在,不可重复添加.");return}t.Name=l,o===e.PrintHtml&&(t.Icon="icon-printer"),o===e.PrintPDF&&(t.Icon="icon-printer"),o===e.PrintRTF&&(t.Icon="icon-printer"),o===e.PrintZip&&(t.Icon="icon-cloud-download"),t.SetPara("EnName","TS.CCBill.MethodPrint"),yield t.Insert();const n="/src/WF/Comm/En.vue?EnName=MethodFlowBaseData&PKVal="+t.No;return new F(P.GoToUrl,n)}if(o===e.FlowBaseData){const n=l,i=this.RefPKVal,B=h,u=new p;if((yield u.Retrieve("UrlExt",i,"MenuModel","Dict"))==0){alert("没有查询到菜单.");return}const S=u[0],C=new G("BP.Sys.MapData",i),a=new x("BP.CCBill.WF_CCBill_Admin_Method");a.AddPara("SortNo",C.FK_FormTree),a.AddPara("FlowName",n),a.AddPara("Name",n),a.AddPara("FrmID",i),a.AddPara("FlowDevModel",1),a.AddPara("GroupID",B),a.AddPara("ModuleNo",S.ModuleNo);const s=yield a.DoMethodReturnString("FlowBaseData_Save");alert(s);const D="/src/WF/Comm/En.vue?EnName=TS.CCBill.MethodFlowEtc&PKVal="+s;return new F(P.GoToUrl,D)}if(o===e.FlowEtc){const n=l,i=this.RefPKVal,B=h,u=new p;if((yield u.Retrieve("UrlExt",i,"MenuModel","Dict"))==0){alert("没有查询到菜单.");return}const S=u[0],C=new G("BP.Sys.MapData",i),a=new x("BP.CCBill.WF_CCBill_Admin_Method");a.AddPara("SortNo",C.FK_FormTree),a.AddPara("FlowName",n),a.AddPara("Name",n),a.AddPara("FrmID",i),a.AddPara("FlowDevModel",1),a.AddPara("GroupID",B),a.AddPara("ModuleNo",S.ModuleNo);const s=yield a.DoMethodReturnString("FlowEtc_Save");alert(s);const D="/src/WF/Comm/En.vue?EnName=TS.CCBill.MethodFlowEtc&PKVal="+s;return new F(P.GoToUrl,D)}if(o===e.FlowNewEntity){alert("未实现.");return}if(o===e.SingleDictGenerWorkFlows){if(t.No=this.RefPKVal+"_"+o,(yield t.IsExits())==!0){alert("该组件已经存在,不可重复添加.");return}t.Name=l,t.MethodID=e.SingleDictGenerWorkFlows,t.MethodModel=e.SingleDictGenerWorkFlows,t.RefMethodType=1,t.Icon="icon-drop",t.SetPara("EnName","TS.CCBill.MethodSingleDictGenerWorkFlow"),t.Insert();const n="/src/WF/Comm/En.vue?EnName=TS.CCBill.MethodSingleDictGenerWorkFlow&PKVal="+t.No;return new F(P.GoToUrl,n)}alert("没有判断的PageID:"+o)})}}export{H as GPN_Method,e as MethodModel};
