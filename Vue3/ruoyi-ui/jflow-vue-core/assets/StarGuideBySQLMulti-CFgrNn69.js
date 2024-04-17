var m=Object.defineProperty;var i=(e,r,t)=>r in e?m(e,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[r]=t;var a=(e,r,t)=>(i(e,typeof r!="symbol"?r+"":r,t),t);import{UAC as p}from"./UAC-CDxo8lnT.js";import{M as s}from"./Map-R7LKWN_C.js";import{FlowAttr as o}from"./Flow-D71F9dPh.js";import{EntityNoName as N}from"./EntityNoName-Dlr8WPKc.js";import"./entry/index-CQmH7rRW-1713343369009.js";import"./vue-D_JyjWda.js";import"./antd-CCCkxUT9.js";import"./Attrs-BfoAXiGu.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-D4WUbkqR.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-Dz9IKQHU.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-CewCwZkY.js";import"./Attr-BHMeXQ49.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-5S60Bf7R.js";import"./EnMapExt-CUbHpOJ7.js";import"./EntityMyPK-DhpZMrPv.js";import"./Entities-Dh922teF.js";import"./BSEntity-BP3vbkx3.js";import"./Events-D9tOL1Ad.js";class h extends N{constructor(t){super("TS.AttrFlow.StarGuideBySQLMulti");a(this,"DescTag1",`
  #### 帮助
   - 比如:SELECT No, Name, No as EmpNo,Name as EmpName,Email FROM WF_Emp WHERE No LIKE '%@key%'
   - 初始化列表参数，该查询语句必须有No,Name两个列，注意显示数量限制。
   - 很多场合下需要用到父子流程，在启动子流程的时候需要选择一个父流程。
   - 实例:SELECT a.WorkID as No, a.Title as Name, a.Starter, a.WorkID As PWorkID, '011' as PFlowNo, a.FK_Node as PNodeID FROM WF_GenerWorkflow a, WF_GenerWorkerlist b WHERE A.WorkID=b.WorkID AND B.FK_Emp='@WebUser.No' AND B.IsPass=0 AND A.FK_Flow='011' AND a.Title Like '%@Key%'


   
  `);a(this,"DescTag2",`
  #### 帮助
   - 比如:SELECT top 15 No,Name ,No as EmpNo,Name as EmpName ,Email FROM WF_Emp
   - 或者:SELECT No,Name ,No as EmpNo,Name as EmpName ,Email FROM WF_Emp WHERE ROWID < 15
   - 该数据源必须有No,Name两个列, 其他的列要与开始节点表单字段对应。
   - 注意查询的数量，避免太多影响效率。


  `);t&&this.setPKVal(t)}get HisUAC(){const t=new p;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){const t=new s("WF_Flow","按设置的SQL-单条模式");return t.AddTBStringPK(o.No,null,"流程编号",!0,!0,0,10,100,!1),t.AddTBString(o.Name,null,"名称",!0,!0,0,50,200,!1),t.AddTBString(o.StartGuidePara1,null,"查询参数",!0,!1,0,50,200,!0,this.DescTag1),t.AddTBString(o.StartGuidePara2,null,"初始化列表参数",!0,!1,0,50,200,!0,this.DescTag2),this._enMap=t,this._enMap}}export{h as StarGuideBySQLMulti};
