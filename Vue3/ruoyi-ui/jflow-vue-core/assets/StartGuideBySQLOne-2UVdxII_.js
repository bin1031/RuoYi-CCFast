var m=Object.defineProperty;var i=(r,e,t)=>e in r?m(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var o=(r,e,t)=>(i(r,typeof e!="symbol"?e+"":e,t),t);import{UAC as s}from"./UAC-CQQW0w-B.js";import{Map as p}from"./Map-B3DQZdLL.js";import{FlowAttr as a}from"./Flow-_Cykew5_.js";import{EntityNoName as N}from"./EntityNoName-BfU375Wb.js";import{SFDBSrc as E}from"./SFDBSrc-DogFmeGs.js";import"./entry/index-B8LV66Yq-1711106914228.js";import"./vue-DQhlw3Fp.js";import"./antd-bxgYqXvL.js";import"./Attrs-BA5LgYJz.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DAH1XG6G.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-BIkSBShB.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-DeGrIgTa.js";import"./RefMethod-pkK99_Sa.js";import"./Config-B_WBn3-T.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Cc8NRwXN.js";import"./EnMapExt-25wET449.js";import"./BSEntity-NhA5yziU.js";import"./Entities-B_wY8bsy.js";class G extends N{constructor(t){super("TS.AttrFlow.StartGuideBySQLOne");o(this,"DescTag1",`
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


  `);t&&this.setPKVal(t)}get HisUAC(){const t=new s;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){const t=new p("WF_Flow","按设置的SQL-单条模式");return t.AddTBStringPK(a.No,null,"流程编号",!0,!0,0,10,100,!1),t.AddTBString(a.Name,null,"名称",!0,!0,0,50,200,!1),t.AddDDLEntities("FK_DBSrc",null,"数据源",new E,!0,null,!0),t.AddTBString(a.StartGuidePara1,null,"查询参数",!0,!1,0,50,200,!0,this.DescTag1),t.AddTBString(a.StartGuidePara2,null,"初始化列表参数",!0,!1,0,50,200,!0,this.DescTag2),t.AddTBString(a.StartGuidePara3,null,"装载一行的数据SQL",!0,!1,0,50,200,!0,this.DescTag3),this._enMap=t,this._enMap}}export{G as StartGuideBySQLOne};
