var R=Object.defineProperty;var x=(c,m,e)=>m in c?R(c,m,{enumerable:!0,configurable:!0,writable:!0,value:e}):c[m]=e;var i=(c,m,e)=>(x(c,typeof m!="symbol"?m+"":m,e),e);var E=(c,m,e)=>new Promise((y,n)=>{var s=a=>{try{d(e.next(a))}catch(S){n(S)}},h=a=>{try{d(e.throw(a))}catch(S){n(S)}},d=a=>a.done?y(a.value):Promise.resolve(a.value).then(s,h);d((e=e.apply(c,m)).next())});import{G as u}from"./entry/index-BSHCvnYS-1715227668914.js";import{Cond as K}from"./Cond-CZmoV0t6.js";import{Direction as T}from"./Direction-BBNrq7_7.js";import{PageBaseGroupNew as L,GPNReturnObj as p,GPNReturnType as N}from"./PageBaseGroupNew-C1f2Dqas.js";import{GloComm as C}from"./GloComm-DbmZApo7.js";import{Node as W}from"./Node-Bhlxd_Co.js";import{CCRole as w}from"./CCRole-ChSqQO9l.js";import{a as A}from"./Map-DaJJGl-W.js";import{a as P}from"./AR501-CS3vv9SZ.js";import{f as F}from"./antd-CNeq-Lum.js";import"./vue-BELWaG5H.js";import"./UAC-BLq0l7mQ.js";import"./EntityMyPK-CjrjYcEL.js";import"./Entities-CcpKESzn.js";import"./EntityNoName-0NWMTgM7.js";import"./DBAccess-Doz6vvk5.js";import"./Attrs-B3EJItRE.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-5-n6SgZE.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-BCt6vpgE.js";import"./EnMapExt-DiN_7kQJ.js";import"./BSEntity-BjZ0MsOq.js";import"./Events-D9tOL1Ad.js";import"./EntityNodeID-DygLI5Aj.js";import"./Group-D-E0jV6Y.js";import"./Page-BJaEdL3h.js";import"./EnumLab-mdeofZu2.js";import"./FrmTrack-BN2ze9dg.js";import"./BtnLab-BFypQzU1.js";import"./EnumLab--WrkEDKV.js";import"./FrmNode-B0XS-iLB.js";import"./MapData-69kiXywB.js";import"./EnumLab-s73159Ri.js";import"./PageBaseGroupEdit-Bitqs7Cb.js";import"./Help-B-ydULcp.js";import"./DeliveryWay-DY8VeSv0.js";import"./GPE_ShenFenModel-De6KjikB.js";import"./NodeStation-CVFk6-UJ.js";import"./NodeEmp-DT07QHWG.js";import"./NodeDept-C3kqTjSC.js";import"./ARBindWebApi-DAceaeBs.js";import"./GPE_TurnTo-CLPnD45E.js";import"./GPE_TodolistModel-DTJPiuBC.js";import"./NodeToolbar-DZCKLoDT.js";import"./EntityOID-CHIkRc-b.js";import"./SubFlow-Dtp_OUUW.js";import"./GPE_OvertimeRole-p4cIESWg.js";import"./FrmNodeExt-B8A-FefC.js";import"./GPE_FrmNodeEnableRole-gq4VSTmQ.js";import"./GPE_FrmCtrlSln-CgAQxAnh.js";import"./FrmNodeBatch-BGvQ_bIx.js";import"./GPE_FrmTransfer-CwVaEshK.js";import"./FrmTransferCustom-DkBGc0D-.js";import"./SysEvent-rND-dzze.js";import"./PushMsg-DI2YBI0F.js";import"./GPE_BlockModel-Df1ajqeX.js";import"./GPE_CCWriteRole-qr0tLTcT.js";class r{}i(r,"CondByFrm","0"),i(r,"StandAloneFrm","1"),i(r,"CondStation","2"),i(r,"CondDept","3"),i(r,"CondBySQL","4"),i(r,"CondBySQLTemplate","5"),i(r,"CondByPara","6"),i(r,"CondByUrl","7"),i(r,"CondByWebApi","8"),i(r,"CondByWorkCheck","9"),i(r,"CondLeaderOfDept","10"),i(r,"CondEmp","11"),i(r,"Operator","100");class Vt extends L{constructor(){super("GPN_Cond");i(this,"CondByWorkCheck",`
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
  - 比如: 发送方法, 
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
  `);this.PageTitle="新建条件/表达式",this.ForEntityClassID="TS.WF.Cond"}Init(){return E(this,null,function*(){this.AddGroup("A","条件表达式"),this.AddBlank("Left","左括号",this.ByCond100),this.AddBlank("Right","右括号",this.ByCond100),this.AddBlank("AND","AND",this.ByCond100),this.AddBlank("OR","OR",this.ByCond100),this.AddGroup("B","内置表单条件");let e="001",y=101;if(this.RefMainEnName.includes("CCRole")==!0){const a=new w;a.MyPK=this.RefPKVal,a.RetrieveFromDBSources(),y=a.NodeID,e=a.FlowNo}else if(this.RefMainEnName.includes("NodeExt")==!0){y=this.RefPKVal;const a=new P(y);yield a.Retrieve(),e=a.FK_Flow}else{const a=new T;a.MyPK=this.RefPKVal,yield a.RetrieveFromDBSources(),y=a.Node,e=a.FK_Flow}const n="ND"+Number(e)+"Rpt",s=`
    SELECT A.FK_Frm as No,  B.Name as Name FROM WF_FrmNode A,Sys_MapData B WHERE A.FK_Node=${y} AND A.FK_Frm=B.No
     UNION
    SELECT '${n}' as No, '${n}流程业务表' as Name FROM Port_Emp where No='admin' 
    `;this.SelectItemsByList("CondByFrm","表单字段条件",this.ByFrm,!1,s),this.SelectItemsByList("CondByFrm.SelectField","选择字段",this.ByFrm,!1,()=>`SELECT MyPK as No, Name FROM Sys_MapAttr WHERE FK_MapData='${this.RequestVal("tb1","CondByFrm")}' 
      AND KeyOfEn NOT IN ('OID','FID','AtPara')`),this.TextBox1_Name(r.CondByWorkCheck,"审核组件的立场",this.CondByWorkCheck,"输入立场中文名称","同意","在审核组件中的立场配置."),this.AddGroup("C","组织结构条件"),this.SelectItemsByGroupList(r.CondStation,"按角色计算",this.ByCond100,!0,u.srcStationTypes,u.srcStations),this.SelectItemsByTree(r.CondDept,"按部门计算",this.ByDept,!0,u.srcDepts,u.srcDeptRoot),this.SelectItemsByTree(r.CondLeaderOfDept,"判断部门负责人",this.ByDept,!0,u.srcDepts,u.srcDeptRoot),this.SelectItemsByTreeEns(r.CondEmp,"按人员计算",this.ByEmp,!0,u.srcDeptLazily,"0",u.srcEmpLazily,"@No=账号@Name=名称@Tel=电话"),this.AddGroup("D","开发接口条件"),this.TextSQL(r.CondBySQL,"按SQL表达式计算",this.BySQL,"SQL表达式"," SELECT count(*) AS NUM FROM MyTable WHERE MyField='@WebUser.No' ","请设置一个SQL语句,返回是number"),this.SelectItemsByList(r.CondBySQLTemplate,"按SQL模板条件计算",this.sqlTemplate,!1,"SELECT No as No,Name as Name FROM WF_SQLTemplate WHERE SQLType=0 "),this.TextBox1_Name(r.CondByPara,"按开发者参数计算",this.CondByPara,"参数","","请输入表达式,比如:Jine > 1000 "),this.TextBox1_Name(r.CondByUrl,"按Url条件计算",this.CondByUrl,"URL","http://","请输入url地址."),this.TextBox3_NameNoNote(r.CondByWebApi,"按WebApi返回值计算",this.WebApi,"","请输入webapi接口地址 ","判断值","备注(不为空)","")})}Save_TextBox_X(e,y,n,s,h){return E(this,null,function*(){const d=this.RequestVal("RefPKVal");let a="",S=0,B=0;if(this.RefMainEnName.includes("CCRole")==!0){const o=new w(d);yield o.Init(),yield o.Retrieve(),a=o.FlowNo,S=o.NodeID,B=o.NodeID}else if(this.RefMainEnName.includes("NodeExt")==!0){const o=new P(d);yield o.Init(),yield o.Retrieve(),a=o.FK_Flow,S=o.NodeID,B=o.NodeID}else{const o=new T(d);yield o.Init(),yield o.Retrieve();const l=new W(o.Node);yield l.RetrieveFromDBSources(),l.CondModel!=0&&(l.CondModel=0,yield l.Update());const f=new T(d);yield f.Init(),yield f.Retrieve(),a=f.FK_Flow,S=f.Node,B=f.ToNode}if(e=="CondByFrm")return;const t=new K;if(yield t.Init(),t.FK_Flow=a,t.FK_Node=S,t.ToNodeID=B,t.CondType=2,this.RefMainEnName.includes("CCRole")==!0&&(t.CondType=4),this.RefMainEnName.includes("NodeExt")==!0&&(t.CondType=1),t.DataFrom=e,t.DataFromText=this.GetPageName(e),t.Idx=100,t.RefPKVal=d,e==="Left"||e==="Right"||e==="AND"||e==="OR")return t.DataFrom=100,t.DataFromText="运算符",t.Note=e,e==="Left"&&(t.Note="("),e==="Right"&&(t.Note=")"),t.FK_Operator=t.Note,t.OperatorValue=t.Note,t.SetPara("EnName","TS.WF.Cond100"),yield t.Insert(),F.info("保存成功!!!"),new p(N.CloseAndReload);if(e==="CondByFrm.SelectField"){const o=new A(n);o.MyPK=n,yield o.Retrieve();let l="TS.WF.CondFrmString";o.LGType==1&&(l="TS.WF.CondFrmEnum",t.Tag1=o.UIBindKey),o.LGType>=2&&(l="TS.WF.CondFrmString"),o.LGType==0&&o.IsNum&&(l="TS.WF.CondFrmNum"),t.Note="",t.DataFrom=r.CondByFrm,t.FK_Attr=n,t.AttrKey=o.KeyOfEn,t.AttrName=s,t.FK_Operator="=",t.FK_OperatorT="等于",t.OperatorValue="0",t.OperatorValueT="未设置",t.Idx=100,t.SetPara("EnName",l),t.FrmID=this.RequestVal("tb1","CondByFrm"),t.FrmID.startsWith("ND")==!1&&(t.DataFrom=r.StandAloneFrm),t.FrmName=this.RequestVal("tb2","CondByFrm"),yield t.Insert();const f=C.UrlEn(l,t.MyPK);return new p(N.GoToUrl,f)}if(e===r.CondByWorkCheck){t.Note="当立场=["+n+"]时.",t.FK_Operator=e,t.OperatorValue=n,t.Idx=100,t.SetPara("EnName","TS.WF.CondWorkCheckSelected"),t.AttrKey="",yield t.Insert(),F.info("保存成功");const o=C.UrlEn(t.GetParaString("EnName"),t.MyPK);return new p(N.GoToUrl,o)}if(e===r.CondBySQL){t.Note=h,t.FK_Operator=e,t.OperatorValue=s,t.Idx=100,t.SetPara("EnName","TS.WF.CondSQL"),t.FK_DBSrc=n,yield t.Insert(),F.info("保存成功");const o=C.UrlEn(t.GetParaString("EnName"),t.MyPK);return new p(N.GoToUrl,o)}if(e===r.CondByPara){t.Note=n,t.FK_Operator=e,t.OperatorValue=n,t.Idx=100,t.SetPara("EnName","TS.WF.CondParas"),yield t.Insert(),F.info("保存成功");const o=C.UrlEn(t.GetParaString("EnName"),t.MyPK);return new p(N.GoToUrl,o)}if(e===r.CondByUrl){t.Note=n,t.FK_Operator=e,t.OperatorValue=n,t.Idx=100,t.SetPara("EnName","TS.WF.CondWebApi"),yield t.Insert(),F.info("保存成功");const o=C.UrlEn(t.GetParaString("EnName"),t.MyPK);return new p(N.GoToUrl,o)}if(e===r.CondByWebApi){t.Note=h,t.OperatorValue=n,t.Idx=100,t.SetPara("EnName","TS.WF.CondWebApi"),yield t.Insert();const o=C.UrlEn(t.GetParaString("EnName"),t.MyPK);return new p(N.GoToUrl,o)}if(e===r.CondStation){t.OperatorValue=n,t.OperatorValueT=s,t.Note=s,t.Idx=100,t.SetPara("EnName","TS.WF.CondStation"),yield t.Insert();const o=C.UrlEn(t.GetParaString("EnName"),t.MyPK);return new p(N.GoToUrl,o)}if(e===r.CondDept||e===r.CondLeaderOfDept){t.OperatorValue=n,t.OperatorValueT=s,t.Note=s,t.Idx=100,t.SetPara("EnName","TS.WF.CondDept"),yield t.Insert(),F.info("保存成功");const o=C.UrlEn(t.GetParaString("EnName"),t.MyPK);return new p(N.GoToUrl,o)}if(e===r.CondEmp){t.OperatorValue=n,t.OperatorValueT=s,t.Note=s,t.Idx=100,t.SetPara("EnName","TS.WF.CondEmp"),yield t.Insert();const o=C.UrlEn(t.GetParaString("EnName"),t.MyPK);return new p(N.GoToUrl,o)}alert("没有判断的类型:"+t.DataFromText)})}GenerSorts(){return Promise.resolve([])}}export{r as DataFrom,Vt as GPN_Cond};
