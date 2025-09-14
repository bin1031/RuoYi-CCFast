var A=Object.defineProperty;var O=(C,u,o)=>u in C?A(C,u,{enumerable:!0,configurable:!0,writable:!0,value:o}):C[u]=o;var n=(C,u,o)=>O(C,typeof u!="symbol"?u+"":u,o);var P=(C,u,o)=>new Promise((B,i)=>{var d=p=>{try{F(o.next(p))}catch(h){i(h)}},a=p=>{try{F(o.throw(p))}catch(h){i(h)}},F=p=>p.done?B(p.value):Promise.resolve(p.value).then(d,a);F((o=o.apply(C,u)).next())});import{P as G,K as l,G as m,k as c,b2 as E,bi as D,C as K,W as R,q as S}from"./entry/index-D6-ypoeZ-1757859415989.js";import{Cond as _}from"./Cond-BHauIZSC.js";import{Direction as w}from"./Direction-BTxj-QEI.js";import{Node as M}from"./Node-BWb0bjT_.js";import{CCRole as U}from"./CCRole-alhINNtP.js";import{a as x}from"./SelecterFree-Bw5sVVmW.js";import{SysEnumMain as I}from"./SysEnumMain-CQjv21rN.js";import{SFProc as L}from"./SFProc-I2k9UYRk.js";import V from"./HttpHandler-DkXtlwD4.js";import{b as y}from"./antd-Bb2oDYpU.js";import"./vue-Csu46N3s.js";import"./EntityNodeID-B5isxZ3h.js";import"./BtnLab-ClF4oTyE.js";import"./EnumLab-CLN2gIih.js";import"./FrmNode-DEt7mPes.js";import"./MapData-mJ2zUrpb.js";import"./EnumLab-CsLi93T0.js";import"./PageBaseGroupEdit-Cvrb-_w3.js";import"./Help-D0bDMZWg.js";import"./FoolTruckFrmNode-Dcp1I_q_.js";import"./GPE_FrmCtrlSln-CBDdu8Pl.js";import"./DeliveryWay-BAEDV0E6.js";import"./AccepterRoleBindStation-B5Up05kT.js";import"./GPE_ShenFenModel-CXe9sR8y.js";import"./NodeStation-38gs77oO.js";import"./AccepterRoleBindEmp-DBO_Mphd.js";import"./NodeEmp-DIcnJMY2.js";import"./AccepterRoleBindDeptStation-Bcu8lhuV.js";import"./NodeDept-BAMNLeWP.js";import"./AccepterRoleBindDept-DonLYhlN.js";import"./AccepterRoleBindSFTable-DpqaM_ny.js";import"./ARBindWebApi-CeTej7zO.js";import"./ARBindStationSpecDept-_ysGnvA3.js";import"./GPE_ARStaModel-B8rXr5xc.js";import"./ARStation-DUDfQi6k.js";import"./AR501-BHvRDEIe.js";import"./AccepterRoleMLeader-DiLz2T9D.js";import"./ARWebAPI-BNn243Qr.js";import"./RouteAttr2Emp-C-0srSfG.js";import"./GPE_TurnTo-DPH1XfCY.js";import"./GPE_TodolistModel-Djf99fbr.js";import"./GPE_TeamleaderConfirm-CZlqVZFe.js";import"./GPE_XieZuoOverRole-CZtcVLdv.js";import"./NodeToolbar-CIca64CA.js";import"./EntityOID-CCQ1mLTr.js";import"./SubFlow-BVfN3BSH.js";import"./GPE_OvertimeRole-CSs65k1z.js";import"./FrmNodeExt-D4sNVxKK.js";import"./GPE_FrmNodeEnableRole-CJS9h6pQ.js";import"./FrmNodeBatch-DDEu-0KD.js";import"./GPE_FrmTransfer-BqDV0oeq.js";import"./FrmTransferCustom-BC1THtli.js";import"./SysEvent-BdTuvumJ.js";import"./PushMsg-XuUMoYAL.js";import"./GPE_BlockModel-C-lFsD6f.js";import"./GPE_CCWriteRole-D0qfbKsw.js";import"./SysEnum-Cwww5Hb1.js";import"./SFParaSln-CjpMejvt.js";class r{}n(r,"CondByFrm","0"),n(r,"StandAloneFrm","1"),n(r,"CondStation","2"),n(r,"CondDept","3"),n(r,"CondBySQL","4"),n(r,"CondBySQLTemplate","5"),n(r,"CondByPara","6"),n(r,"CondByUrl","7"),n(r,"CondByWebApi","8"),n(r,"CondByWorkCheck","9"),n(r,"CondLeaderOfDept","10"),n(r,"CondEmp","11"),n(r,"CondByProc","12"),n(r,"CondByBuessUnit","13"),n(r,"CondByFrmDtl","14"),n(r,"Operator","100");class He extends G{constructor(){super("GPN_Cond");n(this,"CondByWorkCheck",`
  #### 帮助
  - 审核组件立场.
  `);n(this,"ByFrm",`
  #### 帮助
  - 按照表单的字段值来计算，是常用的一个方向条件，前提是您不是采用sdk模式开发的，是使用ccbpm内置的表单.
  - 场景: 请假流程的请假天数转向条件，合同审批流程的合同金额，作为转向条件.
  - 请选择一个表单，点击创建按钮.
  `);n(this,"ByCond100",`
  #### 帮助
  - 条件表达式包括 ( 、) 、AND、OR四个类型.
  - 用于链接条件，只有正确的配置好条件表达式，条件才可以工作.
  - 我们提供检查功能，来帮助您检查条件表达式是否正确.
  - 您可以拖动调整位置.
  #### 其它
  - 当有多个条件的时这些才有用.
  `);n(this,"BySQL",`
  #### 帮助
  - 按SQL表达式计算.
  - 设置一个查询SQL，返回一行一列，获取一个数值，如果大于0，条件=true, 否则=false.
  - 比如: SELECT count(*) from port_emp WHERE FK_Dept='@WebUser.DeptNo' or xxxx=@MyFieldName
  - 支持ccbpm表达式，可以获取当前登录人员的信息变量，也可以获取表单字段变量.
  `);n(this,"sqlTemplate",`
  #### 帮助
  - 按照SQL模板计算，与按SQL计算类似，我们把常用的SQL放入sql模板库存储起来.
  - 这里只是一个引用，不是copy，就是说当sql模板的配置信息变化后，这里跟着变化.
  - 支持ccbpm表达式，可以获取当前登录人员的信息变量，也可以获取表单字段变量.
  #### 其它
  - 请在系统管理里维护SQL模板.
  `);n(this,"CondByPara",`
  #### 帮助
  - 所谓的开发者参数，就是开发人员在执行流程过程中(发送、退回)，向接口传入的参数作为条件.
  - 比如: 发送方法
 #### 后端 DEMO
  //组织参数.
  Hashtable ht = new Hashtable();
  ht.Add("PrjNo", "项目编号"); 
  ht.Add("PrjName", "项目名称"); 
  ht.Add("JinE", 500000.00); //项目金额, 根据项目金额大小自动转向.
  //调用发送接口.
  BP.WF.Dev2Interface.Node_SendWork("001", 1002, ht, null);
  #### 前端Demo
  - 调用Toolkit的方法，把参数保存到系统中.
  -  Flow_SaveParas(100,'@JinE=100000.00')
  `);n(this,"CondByUrl",`
  #### 帮助
  - URL就是通过http协议，运行一个url，返回数据，根据数据内容作为条件的一种方式.
  - 返回值是 err@开头的字符串，说明系统是有异常。
  - 返回值 >0 条件 =true，否则为false.
  #### 配置参数
  - 配置格式: http://ccflow.org/xxx.jsp
  - 系统解析格式: http://ccflow.org/xxx.do?WorkID=xxxx&FK_Flow=001&FK_Node=101&UserNo=zhangsan&Token=xxx-xx-xxx
  - 系统会自动把当前环境已知的参数加里面去，开发人员可以通过 WorkID获取流程的实例的其它数据，可以通过UserNo，Token来校验合法性.
  `);n(this,"ByBuessUnit",`
    #### 帮助
   - 通过调用业务单元，根据业务单元返回的值，来判断方向条件.
   - 返回true,false或者1,0来决定方向条件是否通过.
#### 其他
- ccbpm提供了一个让后台开发人员使用的代码表达业务逻辑实现的方式，业务单元是其中的一种.
- 定义: 处理一段业务逻辑脚本，我们称为业务单元，比如：付款，出库. 
- 这个业务模块有通用性，可以被很多流程所调用，我们把它封装为一个业务单元.
- 这个代码块从一个基类上继承下来（BP.Sys.BuessUnitBase）.按照要求重写方法. 
- 在配置的时候，ccbpm通过基类的反射功能，放入到下拉框，方便流程设计人员进行选择配置.
#### DEMO.
- 定义一个子类，如下图:
![输入图片说明](./resource/WF/Admin/FrmLogic/MapData/FrmEvent/Img/UnitDemo.png "屏幕截图.png")  
- 在BP类里定义一个业务单元类，如下图中的：出库信息初始化 BuessUnitFrmND1407，继承自 BP.Sys.BuessUnitBase.
![输入图片说明](./resource/WF/Admin/FrmLogic/MapData/FrmEvent/Img/BuessUnitBase.Java.png "屏幕截图.png")  
- 在后台选择这个类配置到表单事件中.
`);n(this,"Event",`
#### 帮助
- 首先要写一个子类，从指定的基类上集成下来.
- 1. for c# 改基类为：BP.WF.FlowEventBase， 请参考文档尾部的代码模板.
- 2. for java 改基类为: bp.wf.FlowEventBase ， 请参考文档尾部的代码模板.
- 3. 在子类里重写这些事件，利用这些事件完成您的业务逻辑.
`);n(this,"ByProc",`
  #### 帮助
   - 该模式的条件是通过数据源的过程返回值来判断方向条件的。
   - 数据源的过程返回，true,false 或者1,0。来决定方向条件是否通过。
  #### 数据源概念.
   - 首先了解数据源概念，请打开=>数据源设计=>帮助。
  `);n(this,"WebApi",`
  #### 帮助
   - 返回值说明，"false"是不通过，"true"是通过。
   - WebAPI的输入格式：http://demo.ccflow.org/DataUser/GetEmps?id=51184
   - 接口地址支持固定参数，或者ccbpm内置参数，或者流程表单参数，比如：http://demo.ccflow.org/DataUser/GetEmps?id=@FK_Node
   #### 其它
   - 返回值是 err@开头的字符串，说明系统是有异常。
   - 返回值 >0 条件 =true, 否则为false。
  `);n(this,"ByStation",`
  #### 帮助
   - 按角色计算: 是否属于所选角色. 
  `);n(this,"ByLeaderOfDept",`
  #### 帮助
  - 按部门负责人计算：是否是所选部门的负责人.
  `);n(this,"ByEmp",`
  #### 帮助
  - 按人员计算：是否在所选人员中.
  `);n(this,"ByDept",`
  #### 帮助
  - 按部门计算：是否在所选部门中. 
  `);this.PageTitle="新建条件/表达式",this.ForEntityClassID="TS.WF.Cond"}Init(){return P(this,null,function*(){this.AddGroup("A","条件表达式"),this.AddBlank("Left","左括号",this.ByCond100),this.AddBlank("Right","右括号",this.ByCond100),this.AddBlank("AND","AND",this.ByCond100),this.AddBlank("OR","OR",this.ByCond100),this.AddGroup("B","内置表单条件");let o=this.RequestVal("FlowNo"),B=Number.parseInt(o+"01");if(this.RefMainEnName.includes("CCRole")==!0){const a=new U;a.MyPK=this.RefPKVal,a.RetrieveFromDBSources(),B=a.NodeID,o=a.FlowNo}else if(this.RefMainEnName.includes("NodeExt")==!0){B=this.RefPKVal;const a=new x(B);yield a.Retrieve(),o=a.FK_Flow}else{const a=new w;a.MyPK=this.RefPKVal,yield a.RetrieveFromDBSources(),B=a.Node,o=a.FK_Flow}const i="ND"+Number(o)+"Rpt";this.SelectItemsByList("CondByFrm","表单字段条件",this.ByFrm,!1,l.SQLOfCondByFrm(B,i)),this.SelectItemsByGroupList("CondByFrm.SelectField","选择字段",this.ByFrm,!1,()=>{const a=this.RequestVal("tb1","CondByFrm");return l.SQLOfCondSelectField(a)},()=>{const a=this.RequestVal("tb1","CondByFrm");return l.SQLOfCondByFrmSelectField(a,"'OID','FID','AtPara','GUID','WFState','WFSta'")}),this.SelectItemsByList("CondByFrmDtl","表单从表字段条件",this.ByFrm,!1,l.SQLOfCondByFrm(B,i)),this.SelectItemsByList("CondByFrmDtl.SelectDtl","选择从表","",!1,()=>{const a=this.RequestVal("tb1","CondByFrmDtl");return l.SQLOfDtls(a)}),this.SelectItemsByGroupList("CondByFrmDtl.SelectDtl.SelectField","选择字段",this.ByFrm,!1,()=>{const a=this.RequestVal("tb1","CondByFrmDtl.SelectDtl");return l.SQLOfCondSelectField(a)},()=>{const a=this.RequestVal("tb1","CondByFrmDtl.SelectDtl");return l.SQLOfCondByFrmSelectField(a,"'OID','AtPara','GUID','WFState','WFSta','RDT','Title','Rec','CDT'")}),this.TextBox1_Name(r.CondByWorkCheck,"审核组件的立场",this.CondByWorkCheck,"输入立场中文名称","同意","在审核组件中的立场配置."),this.AddGroup("C","组织结构条件"),this.SelectItemsByGroupList(r.CondStation,"按角色计算",this.ByStation,!0,l.srcStationTypes,l.srcStations),this.SelectItemsByTree(r.CondDept,"按部门计算",this.ByDept,!0,l.srcDepts,l.srcDeptRoot),this.SelectItemsByTree(r.CondLeaderOfDept,"按部门负责人计算",this.ByLeaderOfDept,!0,l.srcDepts,l.srcDeptRoot),this.SelectItemsByTreeEns(r.CondEmp,"按人员计算",this.ByEmp,!0,l.srcDeptLazily,"0",l.srcEmpLazily,"@No=账号@Name=名称@Tel=电话",!0),this.AddGroup("D","开发接口条件"),this.SelectItemsByList(r.CondByBuessUnit,"业务单元-BuessUnit",this.ByBuessUnit,!1,yield this.GenerBuessUnit()),this.SelectItemsByGroupList(r.CondByProc,"按自定义过程计算",this.ByProc,!1,l.srcDBSrc,l.srcSFProc),this.AddIcon("icon-energy",r.CondByProc),this.TextSQL(r.CondBySQL,"按SQL表达式计算",this.BySQL,"SQL表达式"," SELECT count(*) AS NUM FROM MyTable WHERE MyField='@WebUser.No' ","请设置一个SQL语句,返回是number"),this.AddIcon("icon-doc",r.CondBySQL),this.SelectItemsByList(r.CondBySQLTemplate,"按SQL模板条件计算",this.sqlTemplate,!1,l.CondTemplate),this.AddIcon("icon-cup",r.CondBySQLTemplate),this.TextBox1_Name(r.CondByPara,"按开发者参数计算",this.CondByPara,"参数","","请输入表达式,比如:Jine > 1000 "),this.AddIcon("icon-playlist",r.CondByPara),this.TextBox1_Name(r.CondByUrl,"按Url条件计算",this.CondByUrl,"URL","http://","请输入url地址."),this.AddIcon("icon-graph",r.CondByUrl),this.TextBox3_NameNoNote(r.CondByWebApi,"按WebApi返回值计算",this.WebApi,"","请输入webapi接口地址 ","判断值","备注(不为空)",""),this.AddIcon("icon-graph",r.CondByWebApi)})}GenerBuessUnit(){return P(this,null,function*(){const B=yield new V("BP.WF.HttpHandler.WF_Admin_AttrNode").DoMethodReturnJson("ActionDtl_Init");return JSON.stringify(B)})}Save_TextBox_X(o,B,i,d,a){return P(this,null,function*(){const F=this.RequestVal("RefPKVal");let p="",h=0,T=0;if(this.RefMainEnName.includes("CCRole")==!0){const t=new U(F);yield t.Init(),yield t.Retrieve(),p=t.FlowNo,h=t.NodeID,T=t.NodeID}else if(this.RefMainEnName.includes("NodeExt")==!0){const t=new x(F);yield t.Init(),yield t.Retrieve(),p=t.FK_Flow,h=t.NodeID,T=t.NodeID}else{const t=new w(F);yield t.Init(),yield t.Retrieve();const s=new M(t.Node);yield s.RetrieveFromDBSources(),s.CondModel!=0&&(s.CondModel=0,yield s.Update());const N=new w(F);yield N.Init(),yield N.Retrieve(),p=N.FK_Flow,h=N.Node,T=N.ToNode}if(o=="CondByFrm"||o=="CondByFrmDtl"||o=="CondByFrmDtl.SelectDtl")return;const e=new _;if(yield e.Init(),e.FK_Flow=p,e.FK_Node=h,e.ToNodeID=T,e.CondType=2,this.RefMainEnName.includes("CCRole")==!0&&(e.CondType=4),this.RefMainEnName.includes("NodeExt")==!0&&(e.CondType=1),e.DataFrom=o,e.DataFromText=this.GetPageName(o),e.Idx=100,e.RefPKVal=F,o==="Left"||o==="Right"||o==="AND"||o==="OR")return e.DataFrom=100,e.DataFromText="运算符",e.Note=o,o==="Left"&&(e.Note="("),o==="Right"&&(e.Note=")"),e.FK_Operator=e.Note,e.OperatorValue=e.Note,e.SetPara("EnName","TS.WF.Cond100"),yield e.Insert(),y.info("保存成功!!!"),new m(c.CloseAndReload);if(o==="CondByFrm.SelectField"){const t=new E(i);t.MyPK=i,yield t.Retrieve();let s="TS.WF.CondFrmString";if(e.Tag1=t.UIBindKey,t.LGType==1){s="TS.WF.CondFrmEnum";const f=new I;D.CCBPMRunModel==K.SAAS?f.No=R.OrgNo+"_"+t.UIBindKey:f.No=t.UIBindKey,(yield f.RetrieveFromDBSources())==1&&f.EnumType==1&&(s="TS.WF.CondFrmEnumString")}t.LGType>=2&&(s="TS.WF.CondFrmString"),t.LGType==0&&t.IsNum&&(s="TS.WF.CondFrmNum"),e.Note="",t.FK_MapData.includes("ND")&&t.FK_MapData.includes("Rpt")?e.DataFrom=r.CondByFrm:e.DataFrom=r.StandAloneFrm,e.FK_Attr=i,e.AttrKey=t.KeyOfEn,e.AttrName=d,e.FK_Operator="=",e.FK_OperatorT="等于",e.OperatorValue="0",e.OperatorValueT="未设置",e.Idx=100,e.SetPara("EnName",s),e.FrmID=this.RequestVal("tb1","CondByFrm"),e.FrmID.startsWith("ND")==!1&&(e.DataFrom=r.StandAloneFrm),e.FrmName=this.RequestVal("tb2","CondByFrm"),yield e.Insert();const N=S.UrlEn(s,e.MyPK);return new m(c.GoToUrl,N)}if(o==="CondByFrmDtl.SelectDtl.SelectField"){const t=new E(i);t.MyPK=i,yield t.Retrieve();let s="TS.WF.CondFrmString";if(e.Tag1=t.UIBindKey,t.LGType==1){s="TS.WF.CondFrmEnum";const f=new I;D.CCBPMRunModel==K.SAAS?f.No=R.OrgNo+"_"+t.UIBindKey:f.No=t.UIBindKey,(yield f.RetrieveFromDBSources())==1&&f.EnumType==1&&(s="TS.WF.CondFrmEnumString")}t.LGType>=2&&(s="TS.WF.CondFrmString"),t.LGType==0&&t.IsNum&&(s="TS.WF.CondFrmNum"),e.Note="",e.DataFrom=r.CondByFrmDtl,e.FK_Attr=i,e.AttrKey=t.KeyOfEn,e.AttrName=d,e.FK_Operator="=",e.FK_OperatorT="等于",e.OperatorValue="0",e.OperatorValueT="未设置",e.Idx=100,e.SetPara("EnName",s),e.FrmID=this.RequestVal("tb1","CondByFrmDtl.SelectDtl"),e.FrmName=this.RequestVal("tb2","CondByFrmDtl.SelectDtl"),yield e.Insert();const N=S.UrlEn(s,e.MyPK);return new m(c.GoToUrl,N)}if(o===r.CondByWorkCheck){e.Note="当立场=["+i+"]时.",e.FK_Operator=o,e.OperatorValue=i,e.Idx=100,e.SetPara("EnName","TS.WF.CondWorkCheckSelected"),e.AttrKey="",yield e.Insert(),y.info("保存成功");const t=S.UrlEn(e.GetParaString("EnName"),e.MyPK);return new m(c.GoToUrl,t)}if(o===r.CondBySQL){e.Note=a,e.FK_Operator=o,e.OperatorValue=d,e.Idx=100,e.SetPara("EnName","TS.WF.CondSQL"),e.FK_DBSrc=i,yield e.Insert(),y.info("保存成功");const t=S.UrlEn(e.GetParaString("EnName"),e.MyPK);return new m(c.GoToUrl,t)}if(o===r.CondByProc){e.Note=a,e.FK_Operator=o,e.OperatorValue=i,e.Idx=100,e.SetPara("EnName","TS.WF.CondProc");const t=new L(i);t.No=i,yield t.RetrieveFromDBSources(),e.Note="过程名称:"+d+",数据源编号:"+t.FK_SFDBSrc+","+t.FK_SFDBSrcText,e.FK_SFDBSrc=t.FK_SFDBSrc,yield e.Insert(),y.info("保存成功");const s=S.UrlEn(e.GetParaString("EnName"),e.MyPK);return new m(c.GoToUrl,s)}if(o===r.CondByBuessUnit){e.Note=a,e.FK_Operator=o,e.OperatorValue=i,e.Idx=100,e.SetPara("EnName","TS.WF.CondProc");const t=new L(i);t.No=i,yield t.RetrieveFromDBSources(),e.Note="过程名称:"+d+",数据源编号:"+t.FK_SFDBSrc+","+t.FK_SFDBSrcText,e.FK_SFDBSrc=t.FK_SFDBSrc,yield e.Insert(),y.info("保存成功");const s=S.UrlEn(e.GetParaString("EnName"),e.MyPK);return new m(c.GoToUrl,s)}if(o===r.CondByPara){if(!i){y.error("参数条件不能为空");return}if(i.split(" ").length<3){y.error("请检查设置的条件是否正确,操作符前后必须有空格");return}e.Note=i,e.FK_Operator=o,e.OperatorValue=i,e.Idx=100,e.SetPara("EnName","TS.WF.CondParas"),yield e.Insert(),y.info("保存成功");const t=S.UrlEn(e.GetParaString("EnName"),e.MyPK);return new m(c.GoToUrl,t)}if(o===r.CondByUrl){e.Note=i,e.FK_Operator=o,e.OperatorValue=i,e.Idx=100,e.SetPara("EnName","TS.WF.CondWebApi"),yield e.Insert(),y.info("保存成功");const t=S.UrlEn(e.GetParaString("EnName"),e.MyPK);return new m(c.GoToUrl,t)}if(o===r.CondByWebApi){e.Note=a,e.OperatorValue=i,e.Idx=100,e.SetPara("EnName","TS.WF.CondWebApi"),yield e.Insert();const t=S.UrlEn(e.GetParaString("EnName"),e.MyPK);return new m(c.GoToUrl,t)}if(o===r.CondStation){e.OperatorValue=i,e.OperatorValueT=d,e.Note=d,e.Idx=100,e.SetPara("EnName","TS.WF.CondStation"),yield e.Insert();const t=S.UrlEn(e.GetParaString("EnName"),e.MyPK);return new m(c.GoToUrl,t)}if(o===r.CondDept||o===r.CondLeaderOfDept){e.OperatorValue=i,e.OperatorValueT=d,e.Note=d,e.Idx=100,e.SetPara("EnName","TS.WF.CondDept"),yield e.Insert(),y.info("保存成功");const t=S.UrlEn(e.GetParaString("EnName"),e.MyPK);return new m(c.GoToUrl,t)}if(o===r.CondEmp){e.OperatorValue=i,e.OperatorValueT=d,e.Note=d,e.Idx=100,e.SetPara("EnName","TS.WF.CondEmp"),yield e.Insert();const t=S.UrlEn(e.GetParaString("EnName"),e.MyPK);return new m(c.GoToUrl,t)}y.error("没有判断的类型:"+e.DataFromText)})}GenerSorts(){return Promise.resolve([])}}export{r as DataFrom,He as GPN_Cond};
