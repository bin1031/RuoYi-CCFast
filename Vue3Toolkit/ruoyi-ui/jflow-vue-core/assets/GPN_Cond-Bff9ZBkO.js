var I=Object.defineProperty;var A=(B,F,o)=>F in B?I(B,F,{enumerable:!0,configurable:!0,writable:!0,value:o}):B[F]=o;var i=(B,F,o)=>A(B,typeof F!="symbol"?F+"":F,o);var T=(B,F,o)=>new Promise((c,a)=>{var m=n=>{try{u(o.next(n))}catch(d){a(d)}},C=n=>{try{u(o.throw(n))}catch(d){a(d)}},u=n=>n.done?c(n.value):Promise.resolve(n.value).then(m,C);u((o=o.apply(B,F)).next())});import{P as K,F as y,G as l,l as p,bk as W,C as O,W as _}from"./entry/index-DxmJisv3-1745050789291.js";import{Cond as U}from"./Cond-pFoWy20p.js";import{Direction as P}from"./Direction-DTRZfLmF.js";import{GloComm as N}from"./GloComm-B_-fRtuA.js";import{Node as L}from"./Node-90-TxfEb.js";import{CCRole as w}from"./CCRole-DbanF95j.js";import{MapAttr as M}from"./MapAttr-BvpMtkiu.js";import{a as D}from"./SelecterFree-DwgCwgul.js";import{SysEnumMain as x}from"./SysEnumMain-n7DkHvlI.js";import{SFProc as R}from"./SFProc-DaAiIzGk.js";import G from"./HttpHandler-B5owejqp.js";import{b as S}from"./antd-BhEPiM5R.js";import"./vue-B6GVRDGm.js";import"./DBAccess-C7DqpLtp.js";import"./SFTable-CJHw7wAH.js";import"./SFDBSrc-KfN0BatR.js";import"./SFPara-CGS8GfLc.js";import"./SFColumn-By9aXynk.js";import"./DataBankBase-fXEYpIcc.js";import"./GloDBSrcHelper-CD3_17zK.js";import"./Events-D9tOL1Ad.js";import"./EntityNodeID-DSE2VQsZ.js";import"./FrmTrack-DnMqCU7p.js";import"./BtnLab-BUoeAYS2.js";import"./EnumLab-CLN2gIih.js";import"./FrmNode-rH_8AHPD.js";import"./MapData-D1xjCzNa.js";import"./EnumLab-CsLi93T0.js";import"./PageBaseGroupEdit-CJwEDYdA.js";import"./Help-D0bDMZWg.js";import"./DeliveryWay-BAEDV0E6.js";import"./AccepterRoleBindStation-CKw62Du0.js";import"./GPE_ShenFenModel-cp8PzyHU.js";import"./NodeStation-WYS_Qeaa.js";import"./AccepterRoleBindEmp-Cdwri59T.js";import"./NodeEmp-ovTyEwtr.js";import"./AccepterRoleBindDeptStation-DA7AoX9s.js";import"./NodeDept-B658be26.js";import"./AccepterRoleBindDept-DqW1654C.js";import"./AccepterRoleBindDeptOrg-CH_fNIco.js";import"./AccepterRoleBindSFTable-CuHzqs2x.js";import"./ARBindWebApi-4e5PwbSG.js";import"./ARBindStationSpecDept-BX6Z-D9m.js";import"./GPE_ARStaModel-CjslDll6.js";import"./ARStation-BeXf8vBF.js";import"./AR501-z_wkIrTQ.js";import"./AccepterRoleMLeader-Da0KCwfj.js";import"./ARWebAPI-BTBenu0F.js";import"./RouteAttr2Emp-D5NrMiQw.js";import"./GPE_TurnTo-4EHAcJqQ.js";import"./GPE_TodolistModel-M3j-BdlV.js";import"./GPE_TeamleaderConfirm-CyxcigGz.js";import"./GPE_XieZuoOverRole-cBOsvkBS.js";import"./NodeToolbar-BGZSXzpx.js";import"./EntityOID-D9BKoSJG.js";import"./SubFlow-BU0W4K0-.js";import"./GPE_OvertimeRole-eHCGx3jl.js";import"./FrmNodeExt-Jk6NDh7m.js";import"./GPE_FrmNodeEnableRole-B1SysfZo.js";import"./GPE_FrmCtrlSln-LQm3kAjx.js";import"./FrmNodeBatch-DJK5MFuy.js";import"./GPE_FrmTransfer-hpU4C3sE.js";import"./FrmTransferCustom-DsErC4pD.js";import"./SysEvent-Bx-qZGov.js";import"./PushMsg-BToBKYej.js";import"./GPE_BlockModel-Bs0-OCAn.js";import"./GPE_CCWriteRole-Bu8q3Iuz.js";import"./SysEnum-Cryn6-tu.js";import"./SFParaSln-BXsMER_l.js";class r{}i(r,"CondByFrm","0"),i(r,"StandAloneFrm","1"),i(r,"CondStation","2"),i(r,"CondDept","3"),i(r,"CondBySQL","4"),i(r,"CondBySQLTemplate","5"),i(r,"CondByPara","6"),i(r,"CondByUrl","7"),i(r,"CondByWebApi","8"),i(r,"CondByWorkCheck","9"),i(r,"CondLeaderOfDept","10"),i(r,"CondEmp","11"),i(r,"CondByProc","12"),i(r,"CondByBuessUnit","13"),i(r,"Operator","100");class rt extends K{constructor(){super("GPN_Cond");i(this,"CondByWorkCheck",`
  #### 帮助
  - 审核组件立场.
  `);i(this,"ByFrm",`
  #### 帮助
  - 按照表单的字段值来计算,是常用的一个方向条件,前提是您不是采用sdk模式开发的,是使用ccbpm内置的表单.
  - 场景: 请假流程的请假天数转向条件, 合同审批流程的合同金额,作为转向条件.
  - 请选择一个表单,点击创建按钮.
  #### 配置实例图
  - 当有多个条件的时这些才有用.
  `);i(this,"ByCond100",`
  #### 帮助
  - 条件表达式包括 ( 、) 、AND、 OR 四个类型.
  - 用于链接条件, 只有正确的配置好条件表达式条件才可以工作.
  - 我们提供检查功能，来帮助您检查条件表达式是否正确.
  - 您可以使用拖动的，来调整位置.
  #### 其它
  - 当有多个条件的时这些才有用.
  `);i(this,"BySQL",`
  #### 帮助
  - 按SQL表达式计算.
  - 设置一个查询SQL, 返回一行一列，获取一个数值，如果大于 0条件=true, 否则 =false.
  - 比如: SELECT count(*) from port_emp WHERE FK_Dept='@WebUser.DeptNo' or xxxx=@MyFieldName
  - 支持ccbpm表达式, 可以获取当前登录人员的信息变量,也可以获取表单字段变量.
  `);i(this,"sqlTemplate",`
  #### 帮助
  - 按照SQL模板计算，与按SQL计算类似. 我们把常用的SQL放入sql模板库存储起来.
  - 这里只是一个引用，不是copy. 就是说当sql模板的配置信息变化后，这里跟着变化.
  - 支持ccbpm表达式, 可以获取当前登录人员的信息变量,也可以获取表单字段变量.
  #### 其它
  - 请在系统管理里维护SQL模板.
  `);i(this,"CondByPara",`
  #### 帮助
  - 所谓的开发者参数，就是开发人员在执行流程过程中(发送、退回),向接口传入的参数作为条件.
  - 比如: 发送方法
 #### DEMO
  //组织参数.
  Hashtable ht = new Hashtable();
  ht.Add("PrjNo", "项目编号"); 
  ht.Add("PrjName", "项目名称"); 
  ht.Add("JinE", 500000.00); //项目金额, 根据项目金额大小自动转向.
  //调用发送接口.
    BP.WF.Dev2Interface.Node_SendWork("001", 1002, ht, null);
  
  `);i(this,"CondByUrl",`
  #### 帮助
  - URL就是通过http协议,运行一个url,返回数据，根据数据内容作为条件的一种方式.
  - 返回值是 err@开头的字符串，说明系统是有异常。
  - 返回值 >0 条件 =true,  否则为false.
  #### 配置参数
  - 配置格式: http://ccflow.org/xxx.jsp
  - 系统解析格式: http://ccflow.org/xxx.do?WorkID=xxxx&FK_Flow=001&FK_Node=101&UserNo=zhangsan&Token=xxx-xx-xxx
  - 系统会自动把当前环境已知的参数加里面去, 开发人员可以通过 WorkID获取流程的实例的其它数据,可以通过UserNo, Token来校验合法性.
  `);i(this,"ByBuessUnit",`
    #### 帮助
   - 通过调用业务单元，根据业务单元返回的值，来判断方向条件.
   - 返回，true, false 或者1,0 . 来决定方向条件是否通过.
#### 其他
- ccbpm提供了一个让后台开发人员使用的代码表达业务逻辑实现的方式,业务单元是其中的一种.
- 定义: 处理一段业务逻辑脚本, 我们称为业务单元,比如:付款,出库. 
- 这个业务模块有通用性,可以被很多流程所调用,我们把它封装为一个业务单元.
- 这个代码块从一个基类上继承下来（BP.Sys.BuessUnitBase）. 按照要求重写方法. 
- 在配置的时候，ccbpm通过基类的反射功能，放入到下拉框，方便流程设计人员进行选择配置.
#### DEMO.
- 定义一个子类，如下图:
![输入图片说明](./resource/WF/Admin/FrmLogic/MapData/FrmEvent/Img/UnitDemo.png "屏幕截图.png")  
- 在BP类里定义一个业务单元类 如下图中的 出库信息初始化 BuessUnitFrmND1407 ，继承自 BP.Sys.BuessUnitBase
![输入图片说明](./resource/WF/Admin/FrmLogic/MapData/FrmEvent/Img/BuessUnitBase.Java.png "屏幕截图.png")  
- 在后台选择这个类配置到表单事件中。

#### 配置图例
![输入图片说明](./resource/WF/Admin/FrmLogic/MapData/FrmEvent/Img/Event.png "屏幕截图.png")  
#### 配置图例
![输入图片说明](./resource/WF/Admin/FrmLogic/MapData/FrmEvent/Img/Event1.png "屏幕截图.png")  
#### 事件存储
 所有的事件配置信息都存储在Sys_FrmEvent表里。
![输入图片说明](./resource/WF/Admin/FrmLogic/MapData/FrmEvent/Img/Eventcc.png "屏幕截图.png")  
`);i(this,"ByProc",`
  #### 帮助
   - 改模式的条件是通过数据源的过程返回值来判断方向条件的.
   - 数据源的过程返回，true, false 或者1,0 . 来决定方向条件是否通过.
  #### 数据源概念.
   - 首先了解数据源概念，请打开=》数据源设计=》帮助.
  `);i(this,"WebApi",`
  #### 帮助
   - 返回值说明,"false"是不通过，"true"是通过。
   - WebAPI的输入格式：http://demo.ccflow.org/DataUser/GetEmps?id=51184
   - 接口地址支持固定参数，或者ccbpm内置参数，或者流程表单参数，比如:http://demo.ccflow.org/DataUser/GetEmps?id=@FK_Node
   #### 其它
   - 返回值是 err@开头的字符串，说明系统是有异常。
   - 返回值 >0 条件 =true,  否则为false.
  `);i(this,"ByStation",`
  #### 帮助
   - 按角色计算: 就是指定身份的人员拥有的角色是否与条件设置的角色集合是否有交集来判断条件的一种方式. 
   - 有交集=true,无交集=false.
   - 该方式使用比较广泛, 比如,请假人是中层角色，走那个路线，高层角色走那个路线.
   - 配置方式:选择角色集合,点创建按钮.
  ##### 人员身份
   - 就是按那个操作员的身份计算,确定人员身份求他的角色集合.
   - 默认为当前操作员的身份计算.
  `);i(this,"ByLeaderOfDept",`
  #### 帮助
  - 按部门计算: 就是指定身份的人员,是不是设置部门集合的负责人.
 #### 人员身份
  - 就是按那个操作员的身份计算,确定人员身份求他的部门集合.
  - 默认为当前操作员的身份计算.
#### 解释
 -  锁定一个人员,判断该人员是否是部门负责人.
  `);i(this,"ByEmp",`
  #### 帮助
  - 选择的人员可以走这个路径.
  - 就是按那个操作员的身份计算,确定人员身份求他的部门集合.
  - 默认为当前操作员的身份计算.
  `);i(this,"ByDept",`
  #### 帮助
  - 按部门计算: 就是指定身份的人员拥有的部门是否与条件设置的部门集合是否有交集来判断条件的一种方式. 
  - 有交集=true,无交集=false.
  - 该方式使用比较广泛, 比如：什么角色的人走那个路线.
  - 配置方式:选择部门集合,点创建按钮.
 ##### 人员身份
  - 就是按那个操作员的身份计算,确定人员身份求他的部门集合.
  - 默认为当前操作员的身份计算.
  `);this.PageTitle="新建条件/表达式",this.ForEntityClassID="TS.WF.Cond"}Init(){return T(this,null,function*(){this.AddGroup("A","条件表达式"),this.AddBlank("Left","左括号",this.ByCond100),this.AddBlank("Right","右括号",this.ByCond100),this.AddBlank("AND","AND",this.ByCond100),this.AddBlank("OR","OR",this.ByCond100),this.AddGroup("B","内置表单条件");let o="001",c=101;if(this.RefMainEnName.includes("CCRole")==!0){const n=new w;n.MyPK=this.RefPKVal,n.RetrieveFromDBSources(),c=n.NodeID,o=n.FlowNo}else if(this.RefMainEnName.includes("NodeExt")==!0){c=this.RefPKVal;const n=new D(c);yield n.Retrieve(),o=n.FK_Flow}else{const n=new P;n.MyPK=this.RefPKVal,yield n.RetrieveFromDBSources(),c=n.Node,o=n.FK_Flow}const a="ND"+Number(o)+"Rpt",m=`
      SELECT  No, Name  FROM Sys_MapData  WHERE No='ND${c}'
     UNION
    SELECT A.FK_Frm as No, B.Name as Name FROM WF_FrmNode A,Sys_MapData B WHERE A.FK_Node=${c} AND A.FK_Frm=B.No
     UNION
    SELECT '${a}' as No, '${a}流程业务表' as Name FROM Port_Emp where No='admin' 
    `;this.SelectItemsByList("CondByFrm","表单字段条件",this.ByFrm,!1,m),this.SelectItemsByGroupList("CondByFrm.SelectField","选择字段",this.ByFrm,!1,()=>`
        SELECT OID as No, Lab AS Name FROM Sys_GroupField WHERE FrmID='${this.RequestVal("tb1","CondByFrm")}' AND 1=1 
        UNION
        SELECT 0 AS No, '无分组' as Name FROM Port_Emp WHERE No='admin'
        `,()=>{const n=this.RequestVal("tb1","CondByFrm"),d="'OID','FID','AtPara','GUID','WFState','WFSta'";return`
        SELECT MyPK as No, Name, GroupID FROM Sys_MapAttr WHERE FK_MapData='${n}'
         AND KeyOfEn NOT IN (${d}) AND GroupID  IN (select OID from Sys_GroupField where FrmID='${n}')
         UNION
         SELECT MyPK as No, Name, 0 as GroupID FROM Sys_MapAttr WHERE FK_MapData='${n}'
         AND KeyOfEn NOT IN (${d}) AND GroupID Not IN (select OID from Sys_GroupField where FrmID='${n}')
      `}),this.TextBox1_Name(r.CondByWorkCheck,"审核组件的立场",this.CondByWorkCheck,"输入立场中文名称","同意","在审核组件中的立场配置."),this.AddGroup("C","组织结构条件"),this.SelectItemsByGroupList(r.CondStation,"按角色计算",this.ByCond100,!0,y.srcStationTypes,y.srcStations),this.SelectItemsByTree(r.CondDept,"按部门计算",this.ByDept,!0,y.srcDepts,y.srcDeptRoot),this.SelectItemsByTree(r.CondLeaderOfDept,"判断部门负责人",this.ByDept,!0,y.srcDepts,y.srcDeptRoot),this.SelectItemsByTreeEns(r.CondEmp,"按人员计算",this.ByEmp,!0,y.srcDeptLazily,"0",y.srcEmpLazily,"@No=账号@Name=名称@Tel=电话",!0),this.AddGroup("D","开发接口条件"),this.SelectItemsByList(r.CondByBuessUnit,"业务单元-BuessUnit",this.ByBuessUnit,!1,yield this.GenerBuessUnit()),this.SelectItemsByGroupList(r.CondByProc,"按自定义过程计算",this.ByProc,!1,y.srcDBSrc,y.srcSFProc),this.AddIcon("icon-energy",r.CondByProc),this.TextSQL(r.CondBySQL,"按SQL表达式计算",this.BySQL,"SQL表达式"," SELECT count(*) AS NUM FROM MyTable WHERE MyField='@WebUser.No' ","请设置一个SQL语句,返回是number"),this.AddIcon("icon-doc",r.CondBySQL),this.SelectItemsByList(r.CondBySQLTemplate,"按SQL模板条件计算",this.sqlTemplate,!1,"SELECT No as No,Name as Name FROM WF_SQLTemplate WHERE SQLType=0 "),this.AddIcon("icon-cup",r.CondBySQLTemplate),this.TextBox1_Name(r.CondByPara,"按开发者参数计算",this.CondByPara,"参数","","请输入表达式,比如:Jine > 1000 "),this.AddIcon("icon-playlist",r.CondByPara),this.TextBox1_Name(r.CondByUrl,"按Url条件计算",this.CondByUrl,"URL","http://","请输入url地址."),this.AddIcon("icon-graph",r.CondByUrl),this.TextBox3_NameNoNote(r.CondByWebApi,"按WebApi返回值计算",this.WebApi,"","请输入webapi接口地址 ","判断值","备注(不为空)",""),this.AddIcon("icon-graph",r.CondByWebApi)})}GenerBuessUnit(){return T(this,null,function*(){const c=yield new G("BP.WF.HttpHandler.WF_Admin_AttrNode").DoMethodReturnJson("ActionDtl_Init");return JSON.stringify(c)})}Save_TextBox_X(o,c,a,m,C){return T(this,null,function*(){const u=this.RequestVal("RefPKVal");let n="",d=0,f=0;if(this.RefMainEnName.includes("CCRole")==!0){const t=new w(u);yield t.Init(),yield t.Retrieve(),n=t.FlowNo,d=t.NodeID,f=t.NodeID}else if(this.RefMainEnName.includes("NodeExt")==!0){const t=new D(u);yield t.Init(),yield t.Retrieve(),n=t.FK_Flow,d=t.NodeID,f=t.NodeID}else{const t=new P(u);yield t.Init(),yield t.Retrieve();const s=new L(t.Node);yield s.RetrieveFromDBSources(),s.CondModel!=0&&(s.CondModel=0,yield s.Update());const E=new P(u);yield E.Init(),yield E.Retrieve(),n=E.FK_Flow,d=E.Node,f=E.ToNode}if(o=="CondByFrm")return;const e=new U;if(yield e.Init(),e.FK_Flow=n,e.FK_Node=d,e.ToNodeID=f,e.CondType=2,this.RefMainEnName.includes("CCRole")==!0&&(e.CondType=4),this.RefMainEnName.includes("NodeExt")==!0&&(e.CondType=1),e.DataFrom=o,e.DataFromText=this.GetPageName(o),e.Idx=100,e.RefPKVal=u,o==="Left"||o==="Right"||o==="AND"||o==="OR")return e.DataFrom=100,e.DataFromText="运算符",e.Note=o,o==="Left"&&(e.Note="("),o==="Right"&&(e.Note=")"),e.FK_Operator=e.Note,e.OperatorValue=e.Note,e.SetPara("EnName","TS.WF.Cond100"),yield e.Insert(),S.info("保存成功!!!"),new l(p.CloseAndReload);if(o==="CondByFrm.SelectField"){const t=new M(a);t.MyPK=a,yield t.Retrieve();let s="TS.WF.CondFrmString";if(e.Tag1=t.UIBindKey,t.LGType==1){s="TS.WF.CondFrmEnum";const h=new x;W.CCBPMRunModel==O.SAAS?h.No=_.OrgNo+"_"+t.UIBindKey:h.No=t.UIBindKey,(yield h.RetrieveFromDBSources())==1&&h.EnumType==1&&(s="TS.WF.CondFrmEnumString")}t.LGType>=2&&(s="TS.WF.CondFrmString"),t.LGType==0&&t.IsNum&&(s="TS.WF.CondFrmNum"),e.Note="",t.FK_MapData.includes("ND")&&t.FK_MapData.includes("Rpt")?e.DataFrom=r.CondByFrm:e.DataFrom=r.StandAloneFrm,e.FK_Attr=a,e.AttrKey=t.KeyOfEn,e.AttrName=m,e.FK_Operator="=",e.FK_OperatorT="等于",e.OperatorValue="0",e.OperatorValueT="未设置",e.Idx=100,e.SetPara("EnName",s),e.FrmID=this.RequestVal("tb1","CondByFrm"),e.FrmID.startsWith("ND")==!1&&(e.DataFrom=r.StandAloneFrm),e.FrmName=this.RequestVal("tb2","CondByFrm"),yield e.Insert();const E=N.UrlEn(s,e.MyPK);return new l(p.GoToUrl,E)}if(o===r.CondByWorkCheck){e.Note="当立场=["+a+"]时.",e.FK_Operator=o,e.OperatorValue=a,e.Idx=100,e.SetPara("EnName","TS.WF.CondWorkCheckSelected"),e.AttrKey="",yield e.Insert(),S.info("保存成功");const t=N.UrlEn(e.GetParaString("EnName"),e.MyPK);return new l(p.GoToUrl,t)}if(o===r.CondBySQL){e.Note=C,e.FK_Operator=o,e.OperatorValue=m,e.Idx=100,e.SetPara("EnName","TS.WF.CondSQL"),e.FK_DBSrc=a,yield e.Insert(),S.info("保存成功");const t=N.UrlEn(e.GetParaString("EnName"),e.MyPK);return new l(p.GoToUrl,t)}if(o===r.CondByProc){e.Note=C,e.FK_Operator=o,e.OperatorValue=a,e.Idx=100,e.SetPara("EnName","TS.WF.CondProc");const t=new R(a);t.No=a,yield t.RetrieveFromDBSources(),e.Note="过程名称:"+m+",数据源编号:"+t.FK_SFDBSrc+","+t.FK_SFDBSrcText,e.FK_SFDBSrc=t.FK_SFDBSrc,yield e.Insert(),S.info("保存成功");const s=N.UrlEn(e.GetParaString("EnName"),e.MyPK);return new l(p.GoToUrl,s)}if(o===r.CondByBuessUnit){e.Note=C,e.FK_Operator=o,e.OperatorValue=a,e.Idx=100,e.SetPara("EnName","TS.WF.CondProc");const t=new R(a);t.No=a,yield t.RetrieveFromDBSources(),e.Note="过程名称:"+m+",数据源编号:"+t.FK_SFDBSrc+","+t.FK_SFDBSrcText,e.FK_SFDBSrc=t.FK_SFDBSrc,yield e.Insert(),S.info("保存成功");const s=N.UrlEn(e.GetParaString("EnName"),e.MyPK);return new l(p.GoToUrl,s)}if(o===r.CondByPara){if(!a){S.error("参数条件不能为空");return}if(a.split(" ").length<3){S.error("请检查设置的条件是否正确,操作符前后必须有空格");return}e.Note=a,e.FK_Operator=o,e.OperatorValue=a,e.Idx=100,e.SetPara("EnName","TS.WF.CondParas"),yield e.Insert(),S.info("保存成功");const t=N.UrlEn(e.GetParaString("EnName"),e.MyPK);return new l(p.GoToUrl,t)}if(o===r.CondByUrl){e.Note=a,e.FK_Operator=o,e.OperatorValue=a,e.Idx=100,e.SetPara("EnName","TS.WF.CondWebApi"),yield e.Insert(),S.info("保存成功");const t=N.UrlEn(e.GetParaString("EnName"),e.MyPK);return new l(p.GoToUrl,t)}if(o===r.CondByWebApi){e.Note=C,e.OperatorValue=a,e.Idx=100,e.SetPara("EnName","TS.WF.CondWebApi"),yield e.Insert();const t=N.UrlEn(e.GetParaString("EnName"),e.MyPK);return new l(p.GoToUrl,t)}if(o===r.CondStation){e.OperatorValue=a,e.OperatorValueT=m,e.Note=m,e.Idx=100,e.SetPara("EnName","TS.WF.CondStation"),yield e.Insert();const t=N.UrlEn(e.GetParaString("EnName"),e.MyPK);return new l(p.GoToUrl,t)}if(o===r.CondDept||o===r.CondLeaderOfDept){e.OperatorValue=a,e.OperatorValueT=m,e.Note=m,e.Idx=100,e.SetPara("EnName","TS.WF.CondDept"),yield e.Insert(),S.info("保存成功");const t=N.UrlEn(e.GetParaString("EnName"),e.MyPK);return new l(p.GoToUrl,t)}if(o===r.CondEmp){e.OperatorValue=a,e.OperatorValueT=m,e.Note=m,e.Idx=100,e.SetPara("EnName","TS.WF.CondEmp"),yield e.Insert();const t=N.UrlEn(e.GetParaString("EnName"),e.MyPK);return new l(p.GoToUrl,t)}S.error("没有判断的类型:"+e.DataFromText)})}GenerSorts(){return Promise.resolve([])}}export{r as DataFrom,rt as GPN_Cond};
