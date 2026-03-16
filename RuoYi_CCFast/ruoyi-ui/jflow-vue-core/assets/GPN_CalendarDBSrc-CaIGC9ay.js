import{DA as e,Sj as t,aM as n,xj as r}from"./mobile-app-B7PGQM-Z.js";import{_ as i}from"./app-core-be2EEc7p.js";var a=class extends t{constructor(){super(`GPN_CalendarDBSrc`),this.PageTitle=`新建任务`,this.ForEntityClassID=`TS.CCOA.CalendarDBSrc`}async GeneYears(){return JSON.stringify([{No:`2024`,Name:`2024`},{No:`2025`,Name:`2025`},{No:`2026`,Name:`2026`},{No:`2027`,Name:`2027`}])}async Init(){this.AddGroup(`A`,`选择方式`),this.SelectItemsByList(`Task`,`选择查询`,this.Task_Help,!1,new e)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(e,t,a,o,s){let c=new i;return c.Name=o,c.SearchNo=a,c.SearchName=o,await c.Insert(),new r(n.Close)}Task_Help=`
#### 选择查询
- **功能说明**: 从查询数据源中选择一个查询，用于创建日历任务
- **操作步骤**:
  1. 从查询列表中选择一个查询
  2. 输入任务名称
  3. 系统会自动创建基于该查询的日历任务
- **适用场景**: 
  - 需要将查询结果作为日历任务显示
  - 需要基于数据查询创建任务
- **注意事项**: 
  - 查询必须返回包含日期字段的数据
  - 任务名称不能为空
  - 创建成功后会自动关闭窗口
`};export{a as GPN_CalendarDBSrc};