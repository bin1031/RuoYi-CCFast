var u=Object.defineProperty;var W=(m,i,e)=>i in m?u(m,i,{enumerable:!0,configurable:!0,writable:!0,value:e}):m[i]=e;var r=(m,i,e)=>(W(m,typeof i!="symbol"?i+"":i,e),e);var T=(m,i,e)=>new Promise((S,a)=>{var s=n=>{try{C(e.next(n))}catch(t){a(t)}},F=n=>{try{C(e.throw(n))}catch(t){a(t)}},C=n=>n.done?S(n.value):Promise.resolve(n.value).then(s,F);C((e=e.apply(m,i)).next())});import{MapAttr as f}from"./MapAttr-D95kUl-i.js";import{G as c}from"./DataType-DAH1XG6G.js";import{Cond as E}from"./Cond--Wh7r9BC.js";import{Direction as B}from"./Direction-CpaOplvE.js";import{PageBaseGroupNew as P,GPNReturnObj as d,GPNReturnType as l}from"./PageBaseGroupNew-BOCbk3bG.js";import{GloComm as K}from"./GloComm-W7B2VZs4.js";import{f as N}from"./antd-bxgYqXvL.js";import"./UAC-CQQW0w-B.js";import"./entry/index-B8LV66Yq-1711106914228.js";import"./vue-DQhlw3Fp.js";import"./Map-B3DQZdLL.js";import"./Attrs-BA5LgYJz.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-DeGrIgTa.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-BIkSBShB.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./RefMethod-pkK99_Sa.js";import"./Config-B_WBn3-T.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Cc8NRwXN.js";import"./EnMapExt-25wET449.js";import"./EntityMyPK-mZ7_lwI_.js";import"./Entities-B_wY8bsy.js";import"./Events-BFY56zvK.js";import"./EntityNoName-BfU375Wb.js";import"./DBAccess-5fTp1u51.js";import"./Node-CAUAMIBI.js";import"./EntityNodeID-DXloSGM-.js";import"./Group-D-E0jV6Y.js";import"./Page-VNcEBa-D.js";import"./EnumLab-mdeofZu2.js";import"./FrmTrack-FrdbTF7t.js";class o{}r(o,"CondByFrm","0"),r(o,"StandAloneFrm","1"),r(o,"CondStation","2"),r(o,"CondDept","3"),r(o,"CondBySQL","4"),r(o,"CondBySQLTemplate","5"),r(o,"CondByPara","6"),r(o,"CondByUrl","7"),r(o,"CondByWebApi","8"),r(o,"CondByWorkCheck","9"),r(o,"Operator","100");class dt extends P{constructor(){super("GPN_Cond");r(this,"CondByWorkCheck",`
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
  `);this.PageTitle="新建条件/表达式",this.ForEntityClassID="TS.WF.Cond"}Init(){return T(this,null,function*(){this.AddGroup("A","条件表达式"),this.AddBlank("Left","左括号",this.ByCond100),this.AddBlank("Right","右括号",this.ByCond100),this.AddBlank("AND","AND",this.ByCond100),this.AddBlank("OR","OR",this.ByCond100),this.AddGroup("B","内置表单条件");const e=new B;e.MyPK=this.RefPKVal,yield e.Retrieve();const S=e.Node,a="ND"+Number(e.FK_Flow)+"Rpt",s=`
    SELECT A.FK_Frm as No,  B.Name as Name FROM WF_FrmNode A,Sys_MapData B WHERE A.FK_Node=${S} AND A.FK_Frm=B.No
     UNION
    SELECT '${a}' as No, '${a}流程业务表' as Name FROM Port_Emp where No='admin' 
    `;this.SelectItemsByList("CondByFrm","表单字段条件",this.ByFrm,!1,s),this.SelectItemsByList("CondByFrm.SelectField","选择字段",this.ByFrm,!1,()=>`SELECT MyPK as No, Name FROM Sys_MapAttr WHERE FK_MapData='${this.RequestVal("tb1","CondByFrm")}' 
      AND KeyOfEn NOT IN ('OID','FID','AtPara')`),this.TextBox1_Name(o.CondByWorkCheck,"审核组件的立场",this.CondByWorkCheck,"输入立场中文名称","同意","在审核组件中的立场配置."),this.AddGroup("C","组织结构条件"),this.SelectItemsByGroupList(o.CondStation,"按角色计算",this.ByCond100,!0,c.srcStationTypes,c.srcStations),this.SelectItemsByTree(o.CondDept,"按部门计算",this.ByDept,!0,c.srcDepts,c.srcDeptRoot),this.AddGroup("D","开发接口条件"),this.TextSQL(o.CondBySQL,"按SQL表达式计算",this.BySQL,"SQL表达式"," SELECT count(*) AS NUM FROM MyTable WHERE MyField='@WebUser.No' ","请设置一个SQL语句,返回是number"),this.SelectItemsByList(o.CondBySQLTemplate,"按SQL模板条件计算",this.sqlTemplate,!1,"SELECT No as No,Name as Name FROM WF_SQLTemplate WHERE SQLType=0 "),this.TextBox1_Name(o.CondByPara,"按开发者参数计算",this.CondByPara,"参数","","请输入表达式,比如:Jine > 1000 "),this.TextBox1_Name(o.CondByUrl,"按Url条件计算",this.CondByUrl,"URL","http://","请输入url地址."),this.TextBox3_NameNoNote(o.CondByWebApi,"按WebApi返回值计算",this.WebApi,"","请输入webapi接口地址 ","判断值","备注(不为空)","")})}Save_TextBox_X(e,S,a,s,F){return T(this,null,function*(){if(e=="CondByFrm")return;const C=this.RequestVal("RefPKVal"),n=new B(C);yield n.Init(),yield n.Retrieve();const t=new E;if(yield t.Init(),t.FK_Flow=n.FK_Flow,t.FK_Node=n.Node,t.ToNodeID=n.ToNode,t.CondType=2,t.DataFrom=e,t.DataFromText=this.GetPageName(e),t.Idx=100,t.RefPKVal=n.MyPK,e==="Left"||e==="Right"||e==="AND"||e==="OR")return t.DataFrom=100,t.DataFromText="运算符",t.Note=e,e==="Left"&&(t.Note="("),e==="Right"&&(t.Note=")"),t.FK_Operator=t.Note,t.OperatorValue=t.Note,t.SetPara("EnName","TS.WF.Cond100"),yield t.Insert(),N.info("保存成功!!!"),new d(l.CloseAndReload);if(e==="CondByFrm.SelectField"){const p=new f(a);p.MyPK=a,yield p.Retrieve();let y="TS.WF.CondFrmString";p.LGType===1&&(y="TS.WF.CondFrmEnum",t.Tag1=p.UIBindKey),p.LGType>=2&&(y="TS.WF.CondFrmString"),p.LGType===0&&p.IsNum&&(y="TS.WF.CondFrmNum"),t.Note="",t.DataFrom=o.CondByFrm,t.FK_Attr=a,t.AttrKey=p.KeyOfEn,t.AttrName=s,t.FK_Operator="=",t.FK_OperatorT="等于",t.OperatorValue="0",t.OperatorValueT="未设置",t.Idx=100,t.SetPara("EnName",y),t.FrmID=this.RequestVal("tb1","CondByFrm"),t.FrmName=this.RequestVal("tb2","CondByFrm"),yield t.Insert();const h=K.UrlEn(y,t.MyPK);return new d(l.GoToUrl,h)}if(e===o.CondByWorkCheck)return t.Note="当立场=["+a+"]时.",t.FK_Operator=e,t.OperatorValue=a,t.Idx=100,t.SetPara("EnName","TS.WF.CondWorkCheckSelected"),t.AttrKey="",yield t.Insert(),N.info("保存成功"),new d(l.GoToUrl,"/src/WF/Comm/En.vue?EnName=TS.WF.CondWorkCheckSelected&PKVal="+t.MyPK);if(e===o.CondBySQL)return t.Note=F,t.FK_Operator=e,t.OperatorValue=s,t.Idx=100,t.SetPara("EnName","TS.WF.CondSQL"),t.FK_DBSrc=a,yield t.Insert(),N.info("保存成功"),new d(l.GoToUrl,"/src/WF/Comm/En.vue?EnName=TS.WF.CondSQL&PKVal="+t.MyPK);if(e===o.CondByPara)return t.Note=a,t.FK_Operator=e,t.OperatorValue=a,t.Idx=100,t.SetPara("EnName","TS.WF.CondParas"),yield t.Insert(),N.info("保存成功"),new d(l.GoToUrl,"/src/WF/Comm/En.vue?EnName=TS.WF.CondParas&PKVal="+t.MyPK);if(e===o.CondByUrl)return t.Note=a,t.FK_Operator=e,t.OperatorValue=a,t.Idx=100,t.SetPara("EnName","TS.WF.CondWebApi"),yield t.Insert(),N.info("保存成功"),new d(l.GoToUrl,"/src/WF/Comm/En.vue?EnName=TS.WF.CondWebApi&PKVal="+t.MyPK);if(e===o.CondByWebApi)return t.Note=F,t.OperatorValue=a,t.Idx=100,t.SetPara("EnName","TS.WF.CondWebApi"),yield t.Insert(),new d(l.GoToUrl,"/src/WF/Comm/En.vue?EnName=TS.WF.CondWebApi&PKVal="+t.MyPK);if(e===o.CondStation)return t.OperatorValue=a,t.OperatorValueT=s,t.Note=s,t.Idx=100,t.SetPara("EnName","TS.WF.CondStation"),yield t.Insert(),new d(l.GoToUrl,"/src/WF/Comm/En.vue?EnName=TS.WF.CondStation&PKVal="+t.MyPK);if(e===o.CondDept)return t.OperatorValue=a,t.OperatorValueT=s,t.Note=s,t.Idx=100,t.SetPara("EnName","TS.WF.CondDept"),yield t.Insert(),N.info("保存成功"),new d(l.GoToUrl,"/src/WF/Comm/En.vue?EnName=TS.WF.CondDept&PKVal="+t.MyPK);alert("没有判断的类型:"+t.DataFromText)})}GenerSorts(){return Promise.resolve([])}}export{o as DataFrom,dt as GPN_Cond};
