var A=Object.defineProperty;var _=(C,y,r)=>y in C?A(C,y,{enumerable:!0,configurable:!0,writable:!0,value:r}):C[y]=r;var i=(C,y,r)=>_(C,typeof y!="symbol"?y+"":y,r);var D=(C,y,r)=>new Promise((F,s)=>{var n=S=>{try{B(r.next(S))}catch(f){s(f)}},N=S=>{try{B(r.throw(S))}catch(f){s(f)}},B=S=>S.done?F(S.value):Promise.resolve(S.value).then(n,N);B((r=r.apply(C,y)).next())});import{X as L,y as l,G as d,k as c,bj as E,cd as K,l as R,W as O,r as p}from"./entry/index-D1KiW6Ye-1772173619516.js";import{Cond as M}from"./Cond-fzVhKTWb.js";import{Direction as P}from"./Direction-B0v-QWis.js";import{N as V}from"./BtnLab-B_NsLuN3.js";import{CCRole as x}from"./CCRole-C1cKolZk.js";import{a as G}from"./SelecterFree-o3_-PUZE.js";import{SysEnumMain as W}from"./SysEnumMain-DmWjZSJe.js";import{SFProc as U}from"./SFProc-RK3sTA09.js";import k from"./HttpHandler-BXXYgg3R.js";import{b as u}from"./antd-CUTIsBG-.js";import"./vue-B_nnECRD.js";import"./EntityNodeID-BY6_fOZc.js";import"./EnumLab-CLN2gIih.js";import"./FrmNode-dlyu7g5U.js";import"./MapData-LaKCjg3t.js";import"./EnumLab-CsLi93T0.js";import"./PageBaseGroupEdit-XA5NiGIs.js";import"./Help-D0bDMZWg.js";import"./FoolTruckFrmNode-3yEC_Tnt.js";import"./GPE_FrmCtrlSln-D4TZeOAu.js";import"./Flow-TIiSVH0F.js";import"./DeliveryWay-BzbkZky6.js";import"./AccepterRoleBindStation-DbQ11FhG.js";import"./GPE_ShenFenModel-COjynCMR.js";import"./NodeStation-ORT2WcNv.js";import"./AccepterRoleBindEmp-Bd9Q4atj.js";import"./NodeEmp-DoKXbZtp.js";import"./AccepterRoleBindDeptStation-BT3b3vCX.js";import"./NodeDept-q8TL2loO.js";import"./AccepterRoleBindDept-DnPTf4PS.js";import"./ARBindWebApi-AV23uzx1.js";import"./ARBindStationSpecDept-95lPhIoD.js";import"./GPE_ARStaModel-C2GP017u.js";import"./ARStation-BeGR9P83.js";import"./AR501-hxIow5pw.js";import"./AccepterRoleMLeader-DwY6KIUN.js";import"./RouteAttr2Emp-C1YdLgV3.js";import"./AccepterRoleMLeader2-cNFHbes6.js";import"./GPE_TurnTo-DFxzq5z8.js";import"./GPE_TodolistModel-CY4MmnmA.js";import"./GPE_TeamleaderConfirm-CdoMqxyc.js";import"./GPE_XieZuoOverRole-IyuBNdLk.js";import"./NodeToolbar-j8p_1pUy.js";import"./EntityOID-DrWiFFKy.js";import"./SubFlow-CnrSFXcP.js";import"./GPE_OvertimeRole-CgfkgipC.js";import"./FrmNodeExt-C421G_dD.js";import"./GPE_FrmNodeEnableRole-GPqdXEun.js";import"./FrmNodeBatch-CMSTrJ9P.js";import"./GPE_FrmTransfer-8tpAbOUL.js";import"./FrmTransferCustom-DebFa7ng.js";import"./PushMsg-Dbg-92RJ.js";import"./GPE_BlockModel-DvixhAVD.js";import"./GPE_CCWriteRole-D8XfL1Uk.js";import"./SysEvent-BQ5C-aip.js";import"./PageBaseGenerList-BdgZ5cNc.js";import"./GenerDBSrc-BZCNG-GA.js";import"./GPE_NodeCheckStandard-Cd3dpTcz.js";import"./MapExt-BqYiDMSK.js";import"./SysEnum-COPXk5Gf.js";import"./SFParaSln-BD4mcBOz.js";class o{}i(o,"CondByFrm","0"),i(o,"StandAloneFrm","1"),i(o,"CondStation","2"),i(o,"CondDept","3"),i(o,"CondBySQL","4"),i(o,"CondBySQLTemplate","5"),i(o,"CondByPara","6"),i(o,"CondByUrl","7"),i(o,"CondByWebApi","8"),i(o,"CondByWorkCheck","9"),i(o,"CondLeaderOfDept","10"),i(o,"CondEmp","11"),i(o,"CondByProc","12"),i(o,"CondByBuessUnit","13"),i(o,"CondByFrmDtl","14"),i(o,"GenerDBSrc","50"),i(o,"Operator","100");class I extends L{constructor(){super("GPN_Cond");i(this,"CondByWorkCheck",`
  #### 帮助
  - 审核组件立场.
  `);i(this,"ByFrm",`
  #### 帮助
  - 按照表单的字段值来计算，是常用的一个方向条件，前提是您不是采用sdk模式开发的，是使用ccbpm内置的表单.
  - 场景: 请假流程的请假天数转向条件，合同审批流程的合同金额，作为转向条件.
  - 请选择一个表单，点击创建按钮.
  `);i(this,"ByCond100",`
  #### 帮助
  - 条件表达式包括 ( 、) 、AND、OR四个类型.
  - 用于链接条件，只有正确的配置好条件表达式，条件才可以工作.
  - 我们提供检查功能，来帮助您检查条件表达式是否正确.
  - 您可以拖动调整位置.
  #### 其它
  - 当有多个条件的时这些才有用.
  `);i(this,"BySQL",`
  #### 帮助
  - 按SQL表达式计算.
  - 设置一个查询SQL，返回一行一列，获取一个数值，如果大于0，条件=true, 否则=false.
  - 比如: SELECT count(*) from port_emp WHERE FK_Dept='@WebUser.DeptNo' or xxxx=@MyFieldName
  - 支持ccbpm表达式，可以获取当前登录人员的信息变量，也可以获取表单字段变量.
  `);i(this,"sqlTemplate",`
  #### 帮助
  - 按照SQL模板计算，与按SQL计算类似，我们把常用的SQL放入sql模板库存储起来.
  - 这里只是一个引用，不是copy，就是说当sql模板的配置信息变化后，这里跟着变化.
  - 支持ccbpm表达式，可以获取当前登录人员的信息变量，也可以获取表单字段变量.
  #### 其它
  - 请在系统管理里维护SQL模板.
  `);i(this,"CondByPara",`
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
  `);i(this,"CondByUrl",`
  #### 帮助
  - URL就是通过http协议，运行一个url，返回数据，根据数据内容作为条件的一种方式.
  - 返回值是 err@开头的字符串，说明系统是有异常。
  - 返回值 >0 条件 =true，否则为false.
  #### 配置参数
  - 配置格式: http://ccflow.org/xxx.jsp
  - 系统解析格式: http://ccflow.org/xxx.do?WorkID=xxxx&FK_Flow=001&FK_Node=101&UserNo=zhangsan&Token=xxx-xx-xxx
  - 系统会自动把当前环境已知的参数加里面去，开发人员可以通过 WorkID获取流程的实例的其它数据，可以通过UserNo，Token来校验合法性.
  `);i(this,"ByBuessUnit",`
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
`);i(this,"Event",`
#### 帮助
- 首先要写一个子类，从指定的基类上集成下来.
- 1. for c# 改基类为：BP.WF.FlowEventBase， 请参考文档尾部的代码模板.
- 2. for java 改基类为: bp.wf.FlowEventBase ， 请参考文档尾部的代码模板.
- 3. 在子类里重写这些事件，利用这些事件完成您的业务逻辑.
`);i(this,"ByProc",`
  #### 帮助
   - 该模式的条件是通过数据源的过程返回值来判断方向条件的。
   - 数据源的过程返回，true,false 或者1,0。来决定方向条件是否通过。
  #### 数据源概念.
   - 首先了解数据源概念，请打开=>数据源设计=>帮助。
  `);i(this,"WebApi",`
  #### 帮助
   - 返回值说明，"false"是不通过，"true"是通过。
   - WebAPI的输入格式：http://demo.ccflow.org/DataUser/GetEmps?id=51184
   - 接口地址支持固定参数，或者ccbpm内置参数，或者流程表单参数，比如：http://demo.ccflow.org/DataUser/GetEmps?id=@FK_Node
   #### 其它
   - 返回值是 err@开头的字符串，说明系统是有异常。
   - 返回值 >0 条件 =true, 否则为false。
  `);i(this,"ByStation",`
  #### 帮助
   - 按角色计算: 是否属于所选角色. 
  `);i(this,"ByLeaderOfDept",`
  #### 帮助
  - 按部门负责人计算：是否是所选部门的负责人.
  `);i(this,"ByEmp",`
  #### 帮助
  - 按人员计算：是否在所选人员中.
  `);i(this,"ByDept",`
  #### 帮助
  - 按部门计算：是否在所选部门中. 
  `);i(this,"GenerDBSrc_Help",`
#### 通用数据源计算
- **功能说明**: 使用通用数据源来计算条件表达式
- **操作说明**: 
  - 通用数据源支持多种数据获取方式（SQL、WebApi、查询等）
  - 数据源返回的值会用于条件判断
  - 返回值大于0时条件成立，否则不成立
- **适用场景**: 
  - 需要从外部数据源获取条件值
  - 需要复杂的数据计算逻辑
- **注意事项**: 
  - 需要先配置通用数据源
  - 数据源必须返回数值类型的结果
  - 返回值会用于条件判断
`);this.PageTitle="新建条件/表达式",this.ForEntityClassID="TS.WF.Cond"}Init(){return D(this,null,function*(){this.AddGroup("A","条件表达式"),this.AddBlank("Left","左括号",this.ByCond100),this.AddBlank("Right","右括号",this.ByCond100),this.AddBlank("AND","AND",this.ByCond100),this.AddBlank("OR","OR",this.ByCond100),this.AddGroup("B","内置表单条件");let r=this.RequestVal("FlowNo"),F=Number.parseInt(r+"01");if(this.RefMainEnName.includes("CCRole")==!0){const n=new x;n.MyPK=this.RefPKVal,n.RetrieveFromDBSources(),F=n.NodeID,r=n.FlowNo}else if(this.RefMainEnName.includes("NodeExt")==!0){F=this.RefPKVal;const n=new G(F);yield n.Retrieve(),r=n.FK_Flow}else{const n=new P;n.MyPK=this.RefPKVal,yield n.RetrieveFromDBSources(),F=n.Node,r=n.FK_Flow}const s="ND"+Number(r)+"Rpt";this.SelectItemsByList("CondByFrm","表单字段条件",this.ByFrm,!1,l.SQLOfCondByFrm(F,s)),this.SelectItemsByGroupList("CondByFrm.SelectField","选择字段",this.ByFrm,!1,()=>{const n=this.RequestVal("tb1","CondByFrm");return l.SQLOfCondSelectField(n)},()=>{const n=this.RequestVal("tb1","CondByFrm");return l.SQLOfCondByFrmSelectField(n,"'OID','FID','AtPara','GUID','WFState','WFSta'")}),this.SelectItemsByList("CondByFrmDtl","表单从表字段条件",this.ByFrm,!1,l.SQLOfCondByFrm(F,s)),this.SelectItemsByList("CondByFrmDtl.SelectDtl","选择从表","",!1,()=>{const n=this.RequestVal("tb1","CondByFrmDtl");return l.SQLOfDtls(n)}),this.SelectItemsByGroupList("CondByFrmDtl.SelectDtl.SelectField","选择字段",this.ByFrm,!1,()=>{const n=this.RequestVal("tb1","CondByFrmDtl.SelectDtl");return l.SQLOfCondSelectField(n)},()=>{const n=this.RequestVal("tb1","CondByFrmDtl.SelectDtl");return l.SQLOfCondByFrmSelectField(n,"'OID','AtPara','GUID','WFState','WFSta','RDT','Title','Rec','CDT'")}),this.SelectItemsByList("CondByFrmDtl.SelectDtl.SelectField.DtlType","选择验证类型","",!1,I.DtlType),this.TextBox1_Name(o.CondByWorkCheck,"审核组件的立场",this.CondByWorkCheck,"输入立场中文名称","同意","在审核组件中的立场配置."),this.AddGroup("C","组织结构条件"),this.SelectItemsByGroupList(o.CondStation,"按角色计算",this.ByStation,!0,l.srcStationTypes,l.srcStations),this.SelectItemsByTree(o.CondDept,"按部门计算",this.ByDept,!0,l.srcDepts,l.srcDeptRoot),this.SelectItemsByTree(o.CondLeaderOfDept,"按部门负责人计算",this.ByLeaderOfDept,!0,l.srcDepts,l.srcDeptRoot),this.SelectItemsByTreeEns(o.CondEmp,"按人员计算",this.ByEmp,!0,l.srcDeptLazily,"0",l.srcEmpLazily,"@No=账号@Name=名称@Tel=电话",!0),this.AddGroup("D","开发接口条件"),this.TextBox1_Name(o.CondByPara,"按开发者参数计算",this.CondByPara,"参数","","请输入表达式,比如:Jine > 1000 "),this.AddIcon("icon-playlist",o.CondByPara),this.AddBlank(o.GenerDBSrc,"通用数据源计算",this.GenerDBSrc_Help)})}GenerBuessUnit(){return D(this,null,function*(){const F=yield new k("BP.WF.HttpHandler.WF_Admin_AttrNode").DoMethodReturnJson("ActionDtl_Init");return JSON.stringify(F)})}static DtlType(){return JSON.stringify([{No:"All",Name:"从表所有行"},{No:"One",Name:"从表某一行"}])}Save_TextBox_X(r,F,s,n,N){return D(this,null,function*(){const B=this.RequestVal("RefPKVal");let S="",f=0,w=0;if(this.RefMainEnName.includes("CCRole")==!0){const t=new x(B);yield t.Init(),yield t.Retrieve(),S=t.FlowNo,f=t.NodeID,w=t.NodeID}else if(this.RefMainEnName.includes("NodeExt")==!0){const t=new G(B);yield t.Init(),yield t.Retrieve(),S=t.FK_Flow,f=t.NodeID,w=t.NodeID}else{const t=new P(B);yield t.Init(),yield t.Retrieve();const a=new V(t.Node);yield a.RetrieveFromDBSources(),a.CondModel!=0&&(a.CondModel=0,yield a.Update());const m=new P(B);yield m.Init(),yield m.Retrieve(),S=m.FK_Flow,f=m.Node,w=m.ToNode}if(r=="CondByFrm"||r=="CondByFrmDtl"||r=="CondByFrmDtl.SelectDtl"||r=="CondByFrmDtl.SelectDtl.SelectField")return;const e=new M;if(yield e.Init(),e.FK_Flow=S,e.FK_Node=f,e.ToNodeID=w,e.CondType=2,this.RefMainEnName.includes("CCRole")==!0&&(e.CondType=4),this.RefMainEnName.includes("NodeExt")==!0&&(e.CondType=1),e.DataFrom=r,e.DataFromText=this.GetPageName(r),e.Idx=100,e.RefPKVal=B,r==="Left"||r==="Right"||r==="AND"||r==="OR")return e.DataFrom=100,e.DataFromText="运算符",e.Note=r,r==="Left"&&(e.Note="("),r==="Right"&&(e.Note=")"),e.FK_Operator=e.Note,e.OperatorValue=e.Note,e.SetPara("EnName","TS.WF.Cond100"),yield e.Insert(),u.info("保存成功!!!"),new d(c.CloseAndReload);if(r==="CondByFrm.SelectField"){const t=new E(s);t.MyPK=s,yield t.Retrieve();let a="TS.WF.CondFrmString";if(e.Tag1=t.UIBindKey,t.LGType==1){a="TS.WF.CondFrmEnum";const h=new W;K.CCBPMRunModel==R.SAAS?h.No=O.OrgNo+"_"+t.UIBindKey:h.No=t.UIBindKey,(yield h.RetrieveFromDBSources())==1&&h.EnumType==1&&(a="TS.WF.CondFrmEnumString")}t.LGType>=2&&(a="TS.WF.CondFrmString"),t.LGType==0&&t.IsNum&&(a="TS.WF.CondFrmNum"),e.Note="",t.FK_MapData.includes("ND")&&t.FK_MapData.includes("Rpt")?e.DataFrom=o.CondByFrm:e.DataFrom=o.StandAloneFrm,e.FK_Attr=s,e.AttrKey=t.KeyOfEn,e.AttrName=n,e.FK_Operator="=",e.FK_OperatorT="等于",e.OperatorValue="0",e.OperatorValueT="未设置",e.Idx=100,e.SetPara("EnName",a),e.FrmID=this.RequestVal("tb1","CondByFrm"),e.FrmID.startsWith("ND")==!1&&(e.DataFrom=o.StandAloneFrm),e.FrmName=this.RequestVal("tb2","CondByFrm"),yield e.Insert();const m=p.UrlEn(a,e.MyPK);return new d(c.GoToUrl,m)}if(r==="CondByFrmDtl.SelectDtl.SelectField.DtlType"){const t=this.RequestVal("tb1","CondByFrmDtl.SelectDtl.SelectField"),a=new E(t);a.MyPK=t,yield a.Retrieve();let m="TS.WF.CondFrmString";if(e.Tag1=a.UIBindKey,a.LGType==1){m="TS.WF.CondFrmEnum";const T=new W;K.CCBPMRunModel==R.SAAS?T.No=O.OrgNo+"_"+a.UIBindKey:T.No=a.UIBindKey,(yield T.RetrieveFromDBSources())==1&&T.EnumType==1&&(m="TS.WF.CondFrmEnumString")}a.LGType>=2&&(m="TS.WF.CondFrmString"),a.LGType==0&&a.IsNum&&(m="TS.WF.CondFrmNum"),e.Note="",e.DataFrom=o.CondByFrmDtl,e.FK_Attr=a.MyPK,e.AttrKey=a.KeyOfEn,e.AttrName=a.Name,e.FK_Operator="=",e.FK_OperatorT="等于",e.OperatorValue="0",e.OperatorValueT="未设置",e.Idx=100,e.SetPara("DtlType",s),e.SetPara("EnName",m),e.FrmID=this.RequestVal("tb1","CondByFrmDtl.SelectDtl"),e.FrmName=this.RequestVal("tb2","CondByFrmDtl.SelectDtl"),yield e.Insert();const h=p.UrlEn(m,e.MyPK);return new d(c.GoToUrl,h)}if(r===o.CondByWorkCheck){e.Note="当立场=["+s+"]时.",e.FK_Operator=r,e.OperatorValue=s,e.Idx=100,e.SetPara("EnName","TS.WF.CondWorkCheckSelected"),e.AttrKey="",yield e.Insert(),u.info("保存成功");const t=p.UrlEn(e.GetParaString("EnName"),e.MyPK);return new d(c.GoToUrl,t)}if(r===o.CondBySQL){e.Note=N,e.FK_Operator=r,e.OperatorValue=n,e.Idx=100,e.SetPara("EnName","TS.WF.CondSQL"),e.FK_DBSrc=s,yield e.Insert(),u.info("保存成功");const t=p.UrlEn(e.GetParaString("EnName"),e.MyPK);return new d(c.GoToUrl,t)}if(r===o.CondByProc){e.Note=N,e.FK_Operator=r,e.OperatorValue=s,e.Idx=100,e.SetPara("EnName","TS.WF.CondProc");const t=new U(s);t.No=s,yield t.RetrieveFromDBSources(),e.Note="过程名称:"+n+",数据源编号:"+t.FK_SFDBSrc+","+t.FK_SFDBSrcText,e.FK_SFDBSrc=t.FK_SFDBSrc,yield e.Insert(),u.info("保存成功");const a=p.UrlEn(e.GetParaString("EnName"),e.MyPK);return new d(c.GoToUrl,a)}if(r===o.CondByBuessUnit){e.Note=N,e.FK_Operator=r,e.OperatorValue=s,e.Idx=100,e.SetPara("EnName","TS.WF.CondProc");const t=new U(s);t.No=s,yield t.RetrieveFromDBSources(),e.Note="过程名称:"+n+",数据源编号:"+t.FK_SFDBSrc+","+t.FK_SFDBSrcText,e.FK_SFDBSrc=t.FK_SFDBSrc,yield e.Insert(),u.info("保存成功");const a=p.UrlEn(e.GetParaString("EnName"),e.MyPK);return new d(c.GoToUrl,a)}if(r===o.CondByPara){if(!s){u.error("参数条件不能为空");return}if(s.split(" ").length<3){u.error("请检查设置的条件是否正确,操作符前后必须有空格");return}e.Note=s,e.FK_Operator=r,e.OperatorValue=s,e.Idx=100,e.SetPara("EnName","TS.WF.CondParas"),yield e.Insert(),u.info("保存成功");const t=p.UrlEn(e.GetParaString("EnName"),e.MyPK);return new d(c.GoToUrl,t)}if(r===o.CondByUrl){e.Note=s,e.FK_Operator=r,e.OperatorValue=s,e.Idx=100,e.SetPara("EnName","TS.WF.CondWebApi"),yield e.Insert(),u.info("保存成功");const t=p.UrlEn(e.GetParaString("EnName"),e.MyPK);return new d(c.GoToUrl,t)}if(r===o.CondByWebApi){e.Note=N,e.OperatorValue=s,e.Idx=100,e.SetPara("EnName","TS.WF.CondWebApi"),yield e.Insert();const t=p.UrlEn(e.GetParaString("EnName"),e.MyPK);return new d(c.GoToUrl,t)}if(r===o.CondStation){e.OperatorValue=s,e.OperatorValueT=n,e.Note=n,e.Idx=100,e.SetPara("EnName","TS.WF.CondStation"),yield e.Insert();const t=p.UrlEn(e.GetParaString("EnName"),e.MyPK);return new d(c.GoToUrl,t)}if(r===o.CondDept||r===o.CondLeaderOfDept){e.OperatorValue=s,e.OperatorValueT=n,e.Note=n,e.Idx=100,e.SetPara("EnName","TS.WF.CondDept"),yield e.Insert(),u.info("保存成功");const t=p.UrlEn(e.GetParaString("EnName"),e.MyPK);return new d(c.GoToUrl,t)}if(r===o.CondEmp){e.OperatorValue=s,e.OperatorValueT=n,e.Note=n,e.Idx=100,e.SetPara("EnName","TS.WF.CondEmp"),yield e.Insert();const t=p.UrlEn(e.GetParaString("EnName"),e.MyPK);return new d(c.GoToUrl,t)}if(r==o.GenerDBSrc){const t="TS.WF.CondGenerDBSrc";e.Note="通用数据源条件.",e.SetPara("EnName",t),yield e.Insert();const a=p.UrlEn(t,e.MyPK);return new d(c.GoToUrl,a)}u.error("没有判断的类型:"+e.DataFromText+" pageID:"+r)})}GenerSorts(){return Promise.resolve([])}}export{o as DataFrom,I as GPN_Cond};
