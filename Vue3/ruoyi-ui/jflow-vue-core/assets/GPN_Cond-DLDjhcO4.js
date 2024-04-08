var f=Object.defineProperty;var E=(m,i,t)=>i in m?f(m,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):m[i]=t;var r=(m,i,t)=>(E(m,typeof i!="symbol"?i+"":i,t),t);var h=(m,i,t)=>new Promise((T,a)=>{var s=n=>{try{N(t.next(n))}catch(p){a(p)}},y=n=>{try{N(t.throw(n))}catch(p){a(p)}},N=n=>n.done?T(n.value):Promise.resolve(n.value).then(s,y);N((t=t.apply(m,i)).next())});import{MapAttr as P}from"./MapAttr-By9RhnnK.js";import{G as B}from"./DataType-DLHOqlKk.js";import{Cond as K}from"./Cond-1fkHdI9E.js";import{Direction as u}from"./Direction-CwQX6ALA.js";import{PageBaseGroupNew as x,GPNReturnObj as d,GPNReturnType as l}from"./PageBaseGroupNew-rA65ZHaj.js";import{GloComm as w}from"./GloComm-goSrg7W5.js";import{Node as A}from"./Node-CivpQJpf.js";import{f as S}from"./antd-DOCjsV4W.js";import"./UAC-BKWMK1_Q.js";import"./entry/index-C7Nxf_nc-1712545174056.js";import"./vue-D_JyjWda.js";import"./Map-CxAiKTAd.js";import"./Attrs-DwYWfaos.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-C9c3Ls-H.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-CB2hVmIm.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./RefMethod-DV_grMzs.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-fotiapvE.js";import"./EnMapExt-_2iDRNkm.js";import"./EntityMyPK-DjObvKaj.js";import"./Entities-CWTuYybL.js";import"./Events-D9tOL1Ad.js";import"./EntityNoName-BQlRc5nK.js";import"./DBAccess-D6RZ6YH6.js";import"./EntityNodeID-DD1b-uX3.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";import"./FrmTrack-C_wTi0jE.js";class o{}r(o,"CondByFrm","0"),r(o,"StandAloneFrm","1"),r(o,"CondStation","2"),r(o,"CondDept","3"),r(o,"CondBySQL","4"),r(o,"CondBySQLTemplate","5"),r(o,"CondByPara","6"),r(o,"CondByUrl","7"),r(o,"CondByWebApi","8"),r(o,"CondByWorkCheck","9"),r(o,"Operator","100");class Ce extends x{constructor(){super("GPN_Cond");r(this,"CondByWorkCheck",`
  #### 帮助
  - 审核组件立场.

  `);r(this,"ByFrm",`
  #### 帮助
  - 按照表单的字段值来计算,是常用的一个方向条件,前提是您不是采用sdk模式开发的,是使用ccbpm内置的表单.
  - 场景: 请假流程的请假天数转向条件, 合同审批流程的合同金额,作为转向条件.
  - 请选择一个表单,点击创建按钮.
  #### 配置实例图
  - 当有多个条件的时这些才有用.
  `);r(this,"ByCond100",`
  #### 帮助
  - 条件表达式包括 ( 、) 、AND、 OR 四个类型.
  - 用于链接条件, 只有正确的配置好条件表达式条件才可以工作.
  - 我们提供检查功能，来帮助您检查条件表达式是否正确.
  - 您可以使用拖动的，来调整位置.
  #### 其它
  - 当有多个条件的时这些才有用.
  `);r(this,"BySQL",`
  #### 帮助
  - 按SQL表达式计算.
  - 设置一个查询SQL, 返回一行一列，获取一个数值，如果大于 0条件=true, 否则 =false.
  - 比如: SELECT count(*) from port_emp WHERE FK_Dept='@WebUser.DeptNo' or xxxx=@MyFieldName
  - 支持ccbpm表达式, 可以获取当前登录人员的信息变量,也可以获取表单字段变量.
  `);r(this,"sqlTemplate",`
  #### 帮助
  - 按照SQL模板计算，与按SQL计算类似. 我们把常用的SQL放入sql模板库存储起来.
  - 这里只是一个引用，不是copy. 就是说当sql模板的配置信息变化后，这里跟着变化.
  - 支持ccbpm表达式, 可以获取当前登录人员的信息变量,也可以获取表单字段变量.
  #### 其它
  - 请在系统管理里维护SQL模板.
  `);r(this,"CondByPara",`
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
  
  `);r(this,"CondByUrl",`
  #### 帮助
  - URL就是通过http协议,运行一个url,返回数据，根据数据内容作为条件的一种方式.
  - 返回值是 err@开头的字符串，说明系统是有异常。
  - 返回值 >0 条件 =true,  否则为false.
  #### 配置参数
  - 配置格式: http://ccflow.org/xxx.jsp
  - 系统解析格式: http://ccflow.org/xxx.do?WorkID=xxxx&FK_Flow=001&FK_Node=101&UserNo=zhangsan&Token=xxx-xx-xxx
  - 系统会自动把当前环境已知的参数加里面去, 开发人员可以通过 WorkID获取流程的实例的其它数据,可以通过UserNo, Token来校验合法性.
  `);r(this,"WebApi",`
  #### 帮助
   - 返回值说明,"false"是不通过，"true"是通过。
   - WebAPI的输入格式：http://demo.ccflow.org/DataUser/GetEmps?id=51184
   - 接口地址支持固定参数，或者ccbpm内置参数，或者流程表单参数，比如:http://demo.ccflow.org/DataUser/GetEmps?id=@FK_Node
   #### 其它
   - 返回值是 err@开头的字符串，说明系统是有异常。
   - 返回值 >0 条件 =true,  否则为false.
  `);r(this,"ByStation",`
  #### 帮助
   - 按角色计算: 就是指定身份的人员拥有的角色是否与条件设置的角色集合是否有交集来判断条件的一种方式. 
   - 有交集=true,无交集=false.
   - 该方式使用比较广泛, 比如,请假人是中层角色，走那个路线，高层角色走那个路线.
   - 配置方式:选择角色集合,点创建按钮.
  ##### 人员身份
   - 就是按那个操作员的身份计算,确定人员身份求他的角色集合.
   - 默认为当前操作员的身份计算.
  `);r(this,"ByDept",`
  #### 帮助
  - 按部门计算: 就是指定身份的人员拥有的部门是否与条件设置的部门集合是否有交集来判断条件的一种方式. 
  - 有交集=true,无交集=false.
  - 该方式使用比较广泛, 比如：什么角色的人走那个路线.
  - 配置方式:选择部门集合,点创建按钮.
 ##### 人员身份
  - 就是按那个操作员的身份计算,确定人员身份求他的部门集合.
  - 默认为当前操作员的身份计算.
  `);this.PageTitle="新建条件/表达式",this.ForEntityClassID="TS.WF.Cond"}Init(){return h(this,null,function*(){this.AddGroup("A","条件表达式"),this.AddBlank("Left","左括号",this.ByCond100),this.AddBlank("Right","右括号",this.ByCond100),this.AddBlank("AND","AND",this.ByCond100),this.AddBlank("OR","OR",this.ByCond100),this.AddGroup("B","内置表单条件");const t=new u;t.MyPK=this.RefPKVal,yield t.Retrieve();const T=t.Node,a="ND"+Number(t.FK_Flow)+"Rpt",s=`
    SELECT A.FK_Frm as No,  B.Name as Name FROM WF_FrmNode A,Sys_MapData B WHERE A.FK_Node=${T} AND A.FK_Frm=B.No
     UNION
    SELECT '${a}' as No, '${a}流程业务表' as Name FROM Port_Emp where No='admin' 
    `;this.SelectItemsByList("CondByFrm","表单字段条件",this.ByFrm,!1,s),this.SelectItemsByList("CondByFrm.SelectField","选择字段",this.ByFrm,!1,()=>`SELECT MyPK as No, Name FROM Sys_MapAttr WHERE FK_MapData='${this.RequestVal("tb1","CondByFrm")}' 
      AND KeyOfEn NOT IN ('OID','FID','AtPara')`),this.TextBox1_Name(o.CondByWorkCheck,"审核组件的立场",this.CondByWorkCheck,"输入立场中文名称","同意","在审核组件中的立场配置."),this.AddGroup("C","组织结构条件"),this.SelectItemsByGroupList(o.CondStation,"按角色计算",this.ByCond100,!0,B.srcStationTypes,B.srcStations),this.SelectItemsByTree(o.CondDept,"按部门计算",this.ByDept,!0,B.srcDepts,B.srcDeptRoot),this.AddGroup("D","开发接口条件"),this.TextSQL(o.CondBySQL,"按SQL表达式计算",this.BySQL,"SQL表达式"," SELECT count(*) AS NUM FROM MyTable WHERE MyField='@WebUser.No' ","请设置一个SQL语句,返回是number"),this.SelectItemsByList(o.CondBySQLTemplate,"按SQL模板条件计算",this.sqlTemplate,!1,"SELECT No as No,Name as Name FROM WF_SQLTemplate WHERE SQLType=0 "),this.TextBox1_Name(o.CondByPara,"按开发者参数计算",this.CondByPara,"参数","","请输入表达式,比如:Jine > 1000 "),this.TextBox1_Name(o.CondByUrl,"按Url条件计算",this.CondByUrl,"URL","http://","请输入url地址."),this.TextBox3_NameNoNote(o.CondByWebApi,"按WebApi返回值计算",this.WebApi,"","请输入webapi接口地址 ","判断值","备注(不为空)","")})}Save_TextBox_X(t,T,a,s,y){return h(this,null,function*(){const N=this.RequestVal("RefPKVal"),n=new u(N);yield n.Init(),yield n.Retrieve();const p=new A(n.Node);if(yield p.RetrieveFromDBSources(),p.CondModel!=0&&(p.CondModel=0,yield p.Update()),t=="CondByFrm")return;const F=new u(N);yield F.Init(),yield F.Retrieve();const e=new K;if(yield e.Init(),e.FK_Flow=F.FK_Flow,e.FK_Node=F.Node,e.ToNodeID=F.ToNode,e.CondType=2,e.DataFrom=t,e.DataFromText=this.GetPageName(t),e.Idx=100,e.RefPKVal=F.MyPK,t==="Left"||t==="Right"||t==="AND"||t==="OR")return e.DataFrom=100,e.DataFromText="运算符",e.Note=t,t==="Left"&&(e.Note="("),t==="Right"&&(e.Note=")"),e.FK_Operator=e.Note,e.OperatorValue=e.Note,e.SetPara("EnName","TS.WF.Cond100"),yield e.Insert(),S.info("保存成功!!!"),new d(l.CloseAndReload);if(t==="CondByFrm.SelectField"){const C=new P(a);C.MyPK=a,yield C.Retrieve();let c="TS.WF.CondFrmString";C.LGType===1&&(c="TS.WF.CondFrmEnum",e.Tag1=C.UIBindKey),C.LGType>=2&&(c="TS.WF.CondFrmString"),C.LGType===0&&C.IsNum&&(c="TS.WF.CondFrmNum"),e.Note="",e.DataFrom=o.CondByFrm,e.FK_Attr=a,e.AttrKey=C.KeyOfEn,e.AttrName=s,e.FK_Operator="=",e.FK_OperatorT="等于",e.OperatorValue="0",e.OperatorValueT="未设置",e.Idx=100,e.SetPara("EnName",c),e.FrmID=this.RequestVal("tb1","CondByFrm"),e.FrmName=this.RequestVal("tb2","CondByFrm"),yield e.Insert();const W=w.UrlEn(c,e.MyPK);return new d(l.GoToUrl,W)}if(t===o.CondByWorkCheck)return e.Note="当立场=["+a+"]时.",e.FK_Operator=t,e.OperatorValue=a,e.Idx=100,e.SetPara("EnName","TS.WF.CondWorkCheckSelected"),e.AttrKey="",yield e.Insert(),S.info("保存成功"),new d(l.GoToUrl,"/src/WF/Comm/En.vue?EnName=TS.WF.CondWorkCheckSelected&PKVal="+e.MyPK);if(t===o.CondBySQL)return e.Note=y,e.FK_Operator=t,e.OperatorValue=s,e.Idx=100,e.SetPara("EnName","TS.WF.CondSQL"),e.FK_DBSrc=a,yield e.Insert(),S.info("保存成功"),new d(l.GoToUrl,"/src/WF/Comm/En.vue?EnName=TS.WF.CondSQL&PKVal="+e.MyPK);if(t===o.CondByPara)return e.Note=a,e.FK_Operator=t,e.OperatorValue=a,e.Idx=100,e.SetPara("EnName","TS.WF.CondParas"),yield e.Insert(),S.info("保存成功"),new d(l.GoToUrl,"/src/WF/Comm/En.vue?EnName=TS.WF.CondParas&PKVal="+e.MyPK);if(t===o.CondByUrl)return e.Note=a,e.FK_Operator=t,e.OperatorValue=a,e.Idx=100,e.SetPara("EnName","TS.WF.CondWebApi"),yield e.Insert(),S.info("保存成功"),new d(l.GoToUrl,"/src/WF/Comm/En.vue?EnName=TS.WF.CondWebApi&PKVal="+e.MyPK);if(t===o.CondByWebApi)return e.Note=y,e.OperatorValue=a,e.Idx=100,e.SetPara("EnName","TS.WF.CondWebApi"),yield e.Insert(),new d(l.GoToUrl,"/src/WF/Comm/En.vue?EnName=TS.WF.CondWebApi&PKVal="+e.MyPK);if(t===o.CondStation)return e.OperatorValue=a,e.OperatorValueT=s,e.Note=s,e.Idx=100,e.SetPara("EnName","TS.WF.CondStation"),yield e.Insert(),new d(l.GoToUrl,"/src/WF/Comm/En.vue?EnName=TS.WF.CondStation&PKVal="+e.MyPK);if(t===o.CondDept)return e.OperatorValue=a,e.OperatorValueT=s,e.Note=s,e.Idx=100,e.SetPara("EnName","TS.WF.CondDept"),yield e.Insert(),S.info("保存成功"),new d(l.GoToUrl,"/src/WF/Comm/En.vue?EnName=TS.WF.CondDept&PKVal="+e.MyPK);alert("没有判断的类型:"+e.DataFromText)})}GenerSorts(){return Promise.resolve([])}}export{o as DataFrom,Ce as GPN_Cond};
