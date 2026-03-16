import"./wf-app-BffwM3uj.js";import{CM as e,Fk as t,Ik as n,Ko as r,Sj as i,TM as a,Xh as o,_A as s,aM as c,am as l,bA as u,jh as d,lm as f,od as p,xj as m}from"./mobile-app-B7PGQM-Z.js";import"./ModuleLang-B8ODXMuC.js";import"./MenuLang-baWoM5kk.js";import"./MySystemLang-BnKOmp8q.js";import{t as h}from"./MySystem-D3U12KYr.js";var g=class{static Link=`Link`;static Func=`Func`;static Bill=`Bill`;static FrmBBS=`FrmBBS`;static DataVer=`DataVer`;static DictLog=`DictLog`;static QRCode=`QRCode`;static DBList=`DBList`;static Toolbar=`Toolbar`;static ImpFromFile=`ImpFromFile`;static PrintRTF=`PrintRTF`;static PrintHtml=`PrintHtml`;static PrintPDF=`PrintPDF`;static PrintZip=`PrintZip`;static FlowBaseData=`FlowBaseData`;static RefFlowTrack=`RefFlowTrack`;static FlowEtc=`FlowEtc`;static FlowSingle=`FlowSingle`;static FlowNewEntity=`FlowNewEntity`;static SingleDictGenerWorkFlows=`SingleDictGenerWorkFlows`},_=class extends i{constructor(){super(`GPN_Method`),this.PageTitle=`新建实体方法`,this.ForEntityClassID=`TS.CCBill.Method`}async Init(){this.AddGroup(`A`,`常规组件`,`icon-doc`),this.TextBox2_NameNo(g.Link,`自定义链接`,this.Docs0,``,`URL链接`,`链接名称`,`我的链接`),this.TextBox2_NameNo(g.Func,`方法`,this.Docs1,`Func_`,`方法ID`,`方法名称`,`缴纳班费`),this.TextBox1_Name(g.FrmBBS,`BBS/评论/日志组件`,this.Docs3,`名称`,`评论`),this.TextBox1_Name(g.DataVer,`数据快照`,this.Docs4,`名称`,`数据快照`),this.TextBox1_Name(g.DictLog,`操作日志`,this.Docs5,`名称`,`操作日志`),this.TextBox1_Name(g.QRCode,`二维码`,this.Docs6,`名称`,`二维码`),this.TextBox1_Name(g.DBList,`数据列表`,this.Docs13,`名称`,`数据列表`),this.AddGroup(`C`,`新建流程`,`icon-plane`),this.TextBox1_Name(g.FlowBaseData,`基础数据变更流程`,this.Docs11,`流程名称`,`基础数据变更流程`),this.TextBox1_Name(g.FlowEtc,`多次业务流程`,this.Docs12,`流程名称`,`多次业务流程`);let e=new d(this.params.PKVal);await e.Retrieve(),e.EntityType!=5&&this.TextBox1_Name(`FlowHostBill`,`寄宿流程`,this.DocsFlowHostBill,`流程名称`,`寄宿流程`),this.AddBlank(`RefFlow`,`关联流程`,`请使用创建后导入模式实现`),this.TextBox1_Name(g.SingleDictGenerWorkFlows,`实体流程汇总列表(综合流程列表)`,this.SingleDictGenerWorkFlows,`流程名称`,`流程列表`),this.AddGroup(`E`,`引入流程(开发中)`,`icon-plane`),this.AddBlank(`RefFlow1`,`寄宿流程`,`请使用创建后导入模式实现.`),this.AddBlank(`RefFlow2`,`多次业务流程`,`请使用创建后导入模式实现.`),this.AddIcon(`icon-link`,`Link`),this.AddIcon(`icon-film`,`Func`),this.AddIcon(`icon-bubbles`,`FrmBBS`),this.AddIcon(`icon-docs`,`DataVer`),this.AddIcon(`icon-film`,`DictLog`),this.AddIcon(`icon-frame`,`QRCode`),this.AddIcon(`icon-list`,`DBList`),this.AddIcon(`icon-print`,`PrintRTF`),this.AddIcon(`icon-print`,`PrintVSTOExcel`),this.AddIcon(`icon-print`,`PrintVSTOWord`),this.AddIcon(`icon-doc`,`NewBill`),this.AddIcon(`icon-doc`,`RefBill`),this.AddIcon(`icon-plane`,`FlowBaseData`),this.AddIcon(`icon-plane`,`FlowEtc`),this.AddIcon(`icon-plane`,`FlowSingle`),this.AddIcon(`icon-plane`,`SingleDictGenerWorkFlows`)}async FlowFrmModel(){return JSON.stringify([{No:`RefBill`,Name:`实体表单引用模式`},{No:`DataCopy`,Name:`实体数据复制模式`}])}async RefBillAttrs(){let e=this.RequestVal(`tb1`,`RefBill`),t=new n(`BP.CCBill.WF_CCBill_Admin_Method`);return t.AddPara(`FrmID`,e),await t.DoMethodReturnString(`GPN_Menthd_RefBill_BillAttrs`)}async GenerSorts(){let e=new f;return await e.Retrieve(`FrmID`,this.PKVal,`Idx`),e}async Save_TextBox_X(i,f,_,v,y){let b=new l;if(b.GroupID=f,b.GroupIDT=this.GetSortName(f),b.FrmID=this.PKVal,b.Icon=this.GetPageIcon(i),b.IsEnable=!0,b.Idx=100,b.Name=_,b.MethodModel=i,i===g.Link){b.Name=_,b.Docs=v,b.No=u.GenerGUID(),b.SetPara(`EnName`,`TS.CCBill.MethodLink`),await b.Insert();let e=s.UrlEn(`TS.CCBill.MethodLink`,b.No);return new m(c.GoToUrl,e)}if(i===g.Func){b.Name=_,b.Docs=v,b.No=u.GenerGUID(),b.SetPara(`EnName`,`TS.CCBill.MethodFunc`),b.MethodID=v,await b.Insert();let e=s.UrlEn(`TS.CCBill.MethodFunc`,b.No);return new m(c.GoToUrl,e)}if(i===`NewBill`){let e=new d;if(e.No=v,await e.RetrieveFromDBSources()!=0)return new m(c.Error,`表单ID[`+_+`]已经存在.`)}if(i==`RefBill.DictID.DictName`){let e=this.RequestVal(`FrmID`),t=this.RequestVal(`tb2`,`RefBill`),n=this.RequestVal(`tb1`,`RefBill`),r=this.RequestVal(`tb1`,`RefBill.DictID`),i=this.RequestVal(`tb1`,`RefBill.DictID.DictName`);b.Name=n,b.MethodModel=`DictRefBill`,b.No=e+`_`+t,b.Tag1=t,b.Tag2=n,b.SetPara(`EnName`,`TS.CCBill.MethodDictRefBill`),b.SetPara(`RefDictNo`,r),b.SetPara(`RefDictName`,i),b.MethodID=`DictRefBill`,await b.Insert();let a=s.UrlEn(`TS.CCBill.MethodDictRefBill`,b.No);return new m(c.GoToUrl,a)}if(i==`NewBill.SelectAttrs.Group`){let e=this.RequestVal(`FrmID`),t=this.RequestVal(`tb2`,`NewBill`),r=this.RequestVal(`tb1`,`NewBill`),i=this.RequestVal(`tb3`,`NewBill`),a=this.RequestVal(`tb1`,`NewBill.SelectAttrs.Group`),o=new n(`BP.WF.HttpHandler.WF_Admin_CCFormDesigner`);o.AddUrlData(),o.AddPara(`FK_FrmSort`,a),o.AddPara(`TB_No`,t),o.AddPara(`TB_Name`,r),o.AddPara(`TB_PTable`,i),o.AddPara(`DDL_PTableModel`,0),o.AddPara(`EntityType`,1),o.AddPara(`SelectAttrs`,this.RequestVal(`tb1`,`NewBill.SelectAttrs`)),o.AddPara(`DictFrmID`,e),await o.DoMethodReturnString(`NewFrmGuide_Create`),b.Name=r,b.MethodModel=`DictRefBill`,b.No=e+`_`+t,b.Tag1=t,b.Tag2=r,b.SetPara(`EnName`,`TS.CCBill.MethodDictRefBill`),b.SetPara(`RefDictNo`,e+`No`),b.SetPara(`RefDictName`,e+`Name`),b.MethodID=`DictRefBill`,await b.Insert();let l=s.UrlEn(`TS.CCBill.MethodDictRefBill`,b.No);return new m(c.GoToUrl,l)}if(i===g.FrmBBS||i===g.DBList||i===g.DictLog||i===g.QRCode||i==g.DataVer){if(b.No=this.PKVal+`_`+i,await b.IsExits()){if(i!=g.DBList)return new m(c.Message,`该组件已经存在,不可重复添加。`);b.No=u.GenerGUID(),b.MethodID=i}b.Name=_,i===g.FrmBBS&&(b.Icon=`icon-film`),i===g.DictLog&&(b.Icon=`icon-eye`),i===g.QRCode&&(b.Icon=`icon-frame`),i===g.DataVer&&(b.Icon=`icon-camera`),i===g.DBList&&(b.Icon=`icon-drop`),b.SetPara(`EnName`,`TS.CCBill.Method`+i),await b.Insert();let e=s.UrlEn(b.GetParaString(`EnName`,``),b.No);return new m(c.GoToUrl,e)}if(i===g.PrintHtml||i===g.PrintPDF||i===`PrintVSTOWord`||i===`PrintVSTOExcel`||i===g.PrintRTF||i==g.PrintZip){if(b.No=this.PKVal+`_`+i,(i===g.PrintRTF||i==`PrintVSTOWord`||i==`PrintVSTOExcel`)&&await b.IsExits()==1)b.No=u.GenerGUID();else if(await b.IsExits()==1)return new m(c.Message,`该组件已经存在,不可重复添加。`);b.Name=_,i===g.PrintHtml&&(b.Icon=`icon-printer`),i===g.PrintPDF&&(b.Icon=`icon-printer`),i===g.PrintRTF&&(b.Icon=`icon-printer`),i===`PrintVSTOWord`&&(b.Icon=`icon-printer`),i===`PrintVSTOExcel`&&(b.Icon=`icon-printer`),i===g.PrintZip&&(b.Icon=`icon-cloud-download`),b.Tag1=i,i==`PrintRTF`||i===`PrintVSTOWord`||i===`PrintVSTOExcel`?b.SetPara(`EnName`,`TS.CCBill.MethodPrintRTF`):b.SetPara(`EnName`,`TS.CCBill.MethodPrint`),await b.Insert();let e=`/src/WF/Comm/En.vue?EnName=TS.CCBill.MethodFlowBaseData&PKVal=`+b.No;return new m(c.GoToUrl,e)}let x=this.RefPKVal;x||=this.RequestVal(`FrmID`);let S=``;if(i===g.FlowBaseData||i===g.FlowEtc||i===`FlowHostBill`||i===`FlowSingleCopyData`){let n=new p;await n.Retrieve(`FrmID`,x);let i=n.filter(e=>e.MenuModel===`Bill`||e.MenuModel===`EntityNoName`||e.MenuModel===`Dict`),s=``,c=`CCFast`,l=``;if(i.length>=1){a.CCBPMRunModel!=e.Single&&(c=`CCFast_`+t.OrgNo),S=i[0].SystemNo;let n=new h;n.No=S,await n.Retrieve(),s=n.Name,l=`低代码流程`}else{let n=new d;n.No=x,await n.Retrieve(),S=n.FK_FormTree;let i=new r;i.No=S,await i.Retrieve(),s=i.Name,c=a.CCBPMRunModel==e.Single?`1`:t.OrgNo||`1`}let u=new o;u.No=S,await u.IsExits()==0&&(u.No=c,await u.IsExits()==0&&c.startsWith(`CCFast`)&&(u.Name=l,a.CCBPMRunModel==e.Single?u.ParentNo=`1`:u.ParentNo=t.OrgNo,u.OrgNo=t.OrgNo,await u.Insert()),u.No=S,u.Name=s,a.CCBPMRunModel==e.Single?u.ParentNo=c:u.ParentNo=t.OrgNo,u.OrgNo=t.OrgNo,await u.Insert())}if(i===g.FlowBaseData){let e=_,t=f,r=new n(`BP.CCBill.WF_CCBill_Admin_Method`);r.AddPara(`SortNo`,S),r.AddPara(`FlowName`,e),r.AddPara(`Name`,e),r.AddPara(`FrmID`,x),r.AddPara(`FlowDevModel`,1),r.AddPara(`GroupID`,t),r.AddPara(`ModuleNo`,``);let i=await r.DoMethodReturnString(`FlowBaseData_Save`),a=s.UrlEn(`TS.CCBill.MethodFlowBaseData`,i);return new m(c.GoToUrl,a)}if(i==g.RefFlowTrack){if(b.No=this.PKVal+`_`+i,await b.IsExits())return new m(c.Message,`该组件已经存在,不可重复添加。`);b.Name=_,b.Icon=`icon-doc`,b.SetPara(`EnName`,`TS.CCBill.Method`+i),await b.Insert();let e=s.UrlEn(b.GetParaString(`EnName`,``),b.No);return new m(c.GoToUrl,e)}if(i===g.FlowEtc||i===`FlowHostBill`||i===`FlowSingleCopyData`){let e=_,t=f,r=new n(`BP.CCBill.WF_CCBill_Admin_Method`);r.AddPara(`SortNo`,S),r.AddPara(`FlowName`,e),r.AddPara(`Name`,e),r.AddPara(`FrmID`,x),r.AddPara(`FlowDevModel`,i===`FlowHostBill`?3:1),r.AddPara(`GroupID`,t),r.AddPara(`ModuleNo`,``),r.AddPara(`FlowModel`,i);let a=await r.DoMethodReturnString(`FlowEtc_Save`),o=s.UrlEn(`TS.CCBill.Method`+i,a);return new m(c.GoToUrl,o)}if(i===g.SingleDictGenerWorkFlows){if(b.No=this.PKVal+`_`+i,await b.IsExits()==1)return new m(c.Message,`该组件已经存在,不可重复添加。`);b.Name=_,b.MethodID=g.SingleDictGenerWorkFlows,b.MethodModel=g.SingleDictGenerWorkFlows,b.RefMethodType=1,b.Icon=`icon-drop`,b.SetPara(`EnName`,`TS.CCBill.MethodSingleDictGenerWorkFlow`),await b.Insert();let e=`/src/WF/Comm/En.vue?EnName=TS.CCBill.MethodSingleDictGenerWorkFlow&PKVal=`+b.No;return new m(c.GoToUrl,e)}}SingleDictGenerWorkFlows=`
  #### 帮助
  - 一个实体发起的所有流程
  - 比如：在一个学生身上发起的：请假流程、入党申请流程、基本资料变更流程。
  - 比如：在一个固定资产身发起的：领用流程、维修流程、折旧流程、移交流程。
  - 所有的流程都组合一个表显示出来。
  `;Desc100=`暂未开放`;Docs0=`
  #### 帮助
   - 用于解决不能实现的，对实体的操作个性化较强的功能。
   - 比如：您输入的url为外部链接: http://ccbpm.cn/MyUrl.htm
   - 比如：您需要打开系统内部的一个vue文件: /src/WF/Comm/En.vue 这个文件必须位于项目内部。
   - 系统将解析为: http://ccbpm.cn/MyUrl.htm?WorkID=xxxx&FrmID=xxxx&UserNo=xxxx&Token=xxxx。
  #### 效果图
  ![输入图片说明](./resource/CCFast/CCBill/Method/Img/Link.png "屏幕截图.png")      
  `;Docs1=`
  #### 帮助
  - 对一个实体记录，执行相关的操作。
  - 例如：执行一段SQL或者Javascript脚本。
  #### 无参数的方法效果
  ![输入图片说明](./resource/CCFast/CCBill/Method/Img/Func.png "屏幕截图.png")    
  #### 有参数的方法效果
  ![输入图片说明](./resource/CCFast/CCBill/Method/Img/Func2.png "屏幕截图.png")    
  `;Docs2=`
  #### 帮助
   - 单据就是依赖于实体存在流水性质的记账凭证。
   - 比如：出门证、介绍信、证明函。
   - 比如：出库单、入库单。
  `;Docs3=`
  #### 帮助
  - 一个实体里只有一个该组件菜单。
  - 应用场景：填写客户跟踪信息、实体跟踪记录、实体留言记录、多个人对一个实体的操作记录。
  #### 效果图
  ![输入图片说明](./resource/CCFast/CCBill/Method/Img/FrmBBS.png "屏幕截图.png")     
  `;Docs4=`
  #### 帮助
  - 类似于数据库的备份。
  - 可以在一定的事件对当前的实体进行数据备份，可以恢复数据到指定的数据备份。
  #### 效果图
  ![输入图片说明](./resource/CCFast/CCBill/Method/Img/DataVer.png "屏幕截图.png") 
  `;Docs5=`
  #### 帮助
  - 操作日志，留存操作痕迹。
  #### 效果图
  ![输入图片说明](./resource/CCFast/CCBill/Method/Img/DictLog.png "屏幕截图.png") 
  `;Docs6=`
  #### 帮助
  - 该二维码是一个用于数据扫描查看的二维码。
  -  用户扫一扫就可以在手机上查看该表单的信息。
  -  如果您需要填报二维码，请在菜单新建【表单填报二维码】。
  #### 效果图
  ![输入图片说明](./resource/CCFast/CCBill/Method/Img/QRCode.png "屏幕截图.png") 
  `;Docs13=`
  #### 帮助
  - 写一个sql语句，返回一个列表
  `;Docs7=`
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
  `;Docs8=`
  #### 帮助
  - 无
  `;Docs9=`
  #### 帮助
  - 无
  `;Docs10=`
  #### 帮助
  -无
  `;Docs11=`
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
  `;DocsFlowHostBill=`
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
  `;DocsFlowSingleCopyData=`
    #### 应用场景
    - 一个单据(合同)，需要绑定一个流程上做审批，在流程运行过程中对表单数据的修改，即可反映到单据上，既修改的数据就是单据的记录。
    - ccbpm把上述模式称为应用单据数据审批模式。
    #### 设计实现
    - 该流程是绑定独立表单，该表单就是单据。
    - 在表单与节点的关系中，设置 WhoIsPK 是父流程ID或单据OID。
    - 启动流程的时候，系统就会设置 PWorkID= 单据的OID，PFlowNo=单据的FrmID，PNodeID=0，PEmpNo=@WebUser.No
    `;Docs12=`
  #### 帮助
  - 比如：物业费缴纳、维修流程、派车流程、处罚流程、嘉奖流程、三好学生评定。
  - 流程运行完毕后，就作为业务查询数据。
  - 启动流程的时候，单据数据copy到开始节点上。
  #### 开发说明
  - 点击确定后，系统自动创建一个极简模式的流程。
  - 此流程的表单，是从当前实体表单中复制而来的。
  - 您可以根据自己的需要新增与删除字段。
  - <a href=https://www.bilibili.com/video/BV12P4y1p74h/>流程与实体的关系</a>
    
  `;DocsFlowSingle=`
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
  `};export{_ as GPN_Method,g as MethodModel};