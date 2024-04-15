var m=Object.defineProperty;var i=(e,r,t)=>r in e?m(e,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[r]=t;var a=(e,r,t)=>(i(e,typeof r!="symbol"?r+"":r,t),t);import{UAC as p}from"./UAC-C7rnFDyS.js";import{M as s}from"./Map-DG7CJ33j.js";import{FlowAttr as o}from"./Flow-CY1XAZ1M.js";import{EntityNoName as N}from"./EntityNoName-C1d3eDmu.js";import"./entry/index-BPbEso6l-1713150479245.js";import"./vue-D_JyjWda.js";import"./antd-7b27jOKk.js";import"./Attrs-CcIn2p-a.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DrcXN9Uj.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-DOusMqy6.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-6XSs2Vfb.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D8AjsWgR.js";import"./EnMapExt-D0WXSP1-.js";import"./EntityMyPK-BTNpWrZP.js";import"./Entities-CpY6kRvo.js";import"./BSEntity-tVmykP0k.js";import"./Events-D9tOL1Ad.js";class G extends N{constructor(t){super("TS.AttrFlow.StarGuideBySQLMulti");a(this,"DescTag1",`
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


  `);t&&this.setPKVal(t)}get HisUAC(){const t=new p;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){const t=new s("WF_Flow","按设置的SQL-单条模式");return t.AddTBStringPK(o.No,null,"流程编号",!0,!0,0,10,100,!1),t.AddTBString(o.Name,null,"名称",!0,!0,0,50,200,!1),t.AddTBString(o.StartGuidePara1,null,"查询参数",!0,!1,0,50,200,!0,this.DescTag1),t.AddTBString(o.StartGuidePara2,null,"初始化列表参数",!0,!1,0,50,200,!0,this.DescTag2),this._enMap=t,this._enMap}}export{G as StarGuideBySQLMulti};
