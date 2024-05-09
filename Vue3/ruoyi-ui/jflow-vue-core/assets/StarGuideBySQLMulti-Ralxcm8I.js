var m=Object.defineProperty;var i=(r,e,t)=>e in r?m(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var o=(r,e,t)=>(i(r,typeof e!="symbol"?e+"":e,t),t);import{UAC as s}from"./UAC-BLq0l7mQ.js";import{M as p}from"./Map-DaJJGl-W.js";import{FlowAttr as a}from"./Flow-BNdN0sVk.js";import{EntityNoName as N}from"./EntityNoName-0NWMTgM7.js";import"./entry/index-BSHCvnYS-1715227668914.js";import"./vue-BELWaG5H.js";import"./antd-CNeq-Lum.js";import"./Attrs-B3EJItRE.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-5-n6SgZE.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-BCt6vpgE.js";import"./EnMapExt-DiN_7kQJ.js";import"./EntityMyPK-CjrjYcEL.js";import"./Entities-CcpKESzn.js";import"./BSEntity-BjZ0MsOq.js";import"./Events-D9tOL1Ad.js";class B extends N{constructor(t){super("TS.AttrFlow.StarGuideBySQLMulti");o(this,"DescTag1",`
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


  `);t&&this.setPKVal(t)}get HisUAC(){const t=new s;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){const t=new p("WF_Flow","按设置的SQL-单条模式");return t.AddTBStringPK(a.No,null,"流程编号",!0,!0,0,10,100,!1),t.AddTBString(a.Name,null,"名称",!0,!0,0,50,200,!1),t.AddTBString(a.StartGuidePara1,null,"查询参数",!0,!1,0,50,200,!0,this.DescTag1),t.AddTBString(a.StartGuidePara2,null,"初始化列表参数",!0,!1,0,50,200,!0,this.DescTag2),this._enMap=t,this._enMap}}export{B as StarGuideBySQLMulti};
