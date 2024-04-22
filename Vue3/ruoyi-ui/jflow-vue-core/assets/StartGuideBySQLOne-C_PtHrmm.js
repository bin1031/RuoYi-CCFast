var m=Object.defineProperty;var s=(r,t,e)=>t in r?m(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var o=(r,t,e)=>(s(r,typeof t!="symbol"?t+"":t,e),e);import{UAC as i}from"./UAC-Bf0Kp6Qe.js";import{h as N,M as p}from"./Map-DTegMGFL.js";import{FlowAttr as a}from"./Flow-Cya-lY9O.js";import{EntityNoName as E}from"./EntityNoName-VgCDnIhS.js";import"./entry/index-Cd3mirsX-1713775451301.js";import"./vue-D_JyjWda.js";import"./antd-C_yzycpo.js";import"./Attrs-DIeNkkQx.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-DaPlIJbU.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D18E1nqa.js";import"./EnMapExt-BqT6MgMp.js";import"./EntityMyPK-CpIVflHZ.js";import"./Entities-CpXplQzw.js";import"./BSEntity-CuNDulLz.js";import"./Events-D9tOL1Ad.js";class w extends E{constructor(e){super("TS.AttrFlow.StartGuideBySQLOne");o(this,"DescTag1",`
  #### 帮助
   - 比如:SELECT No, Name, No as EmpNo,Name as EmpName,Email FROM WF_Emp WHERE No LIKE '%@key%'
   - 初始化列表参数，该查询语句必须有No,Name两个列，注意显示数量限制。
   - 很多场合下需要用到父子流程，在启动子流程的时候需要选择一个父流程。
   - 实例:SELECT a.WorkID as No, a.Title as Name, a.Starter, a.WorkID As PWorkID, '011' as PFlowNo, a.FK_Node as PNodeID FROM WF_GenerWorkflow a, WF_GenerWorkerlist b WHERE A.WorkID=b.WorkID AND B.FK_Emp='@WebUser.No' AND B.IsPass=0 AND A.FK_Flow='011' AND a.Title Like '%@Key%'

  `);o(this,"DescTag2",`
  #### 帮助
   - 比如:SELECT top 15 No,Name ,No as EmpNo,Name as EmpName ,Email FROM WF_Emp
   - 或者:SELECT No,Name ,No as EmpNo,Name as EmpName ,Email FROM WF_Emp WHERE ROWID < 15
   - 该数据源必须有No,Name两个列, 其他的列要与开始节点表单字段对应。
   - 注意查询的数量，避免太多影响效率。


  `);o(this,"DescTag3",`
  #### 帮助
   - 比如:SELECT No as EmpNo,Name as EmpName ,Email FROM WF_Emp WHERE No='@Key'
   - 该数据源返回的列名大小写与开始节点表单的字段名匹配， 只有匹配成功的才能赋值.


  `);e&&this.setPKVal(e)}get HisUAC(){const e=new i;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new p("WF_Flow","按设置的SQL-单条模式");return e.AddTBStringPK(a.No,null,"流程编号",!0,!0,0,10,100,!1),e.AddTBString(a.Name,null,"名称",!0,!0,0,50,200,!1),e.AddDDLEntities("FK_DBSrc",null,"数据源",new N,!0,null,!0),e.AddTBString(a.StartGuidePara1,null,"查询参数",!0,!1,0,50,200,!0,this.DescTag1),e.AddTBString(a.StartGuidePara2,null,"初始化列表参数",!0,!1,0,50,200,!0,this.DescTag2),e.AddTBString(a.StartGuidePara3,null,"装载一行的数据SQL",!0,!1,0,50,200,!0,this.DescTag3),this._enMap=e,this._enMap}}export{w as StartGuideBySQLOne};
