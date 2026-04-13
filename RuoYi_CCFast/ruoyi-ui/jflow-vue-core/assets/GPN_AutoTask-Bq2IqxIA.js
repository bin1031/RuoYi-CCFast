import{GM as e,XM as t,dP as n,fP as r,gj as i,oB as a,rF as o}from"./mobile-app-CtoiDAbU.js";import{AutoTask as s}from"./AutoTask-OjaxikGQ.js";var c=class extends r{constructor(){super(`GPN_AutoTask`),this.ForEntityClassID=`TS.Sys.AutoTask`,this.PageTitle=`自动任务`}async Init(){this.AddGroup(`A`,`新建任务`),this.TextBox1_Name(`SQL`,`SQL或存储过程`,this.DescHelp,`输入任务名称`,`自动任务`,`给任务起一个名字`),this.SelectItemsByList(`BuessUnit`,`业务单元-BuessUnit`,this.BuessUnit_Help,!1,await this.GenerBuessUnit()),this.SelectItemsByList(`Method`,`系统工具-Method`,this.Method_Help,!1,await this.GenerMethod())}async GenerMethod(){let e=await new i(`BP.WF.HttpHandler.WF_Comm`).DoMethodReturnJson(`MethodLink_Init`);return JSON.stringify(e)}async GenerBuessUnit(){let e=await new i(`BP.WF.HttpHandler.WF_Admin_AttrNode`).DoMethodReturnJson(`ActionDtl_Init`);return JSON.stringify(e)}async GenerSorts(){return Promise.resolve(JSON.stringify([]))}async Save_TextBox_X(r,i,c,l,u){let d=new s;d.MyPK=t.GenerGUID(),d.TaskModel=r,r==`SQL`&&(d.TaskName=c,d.Docs=`请输入SQL语句或者存储过程.`,d.SetPara(`EnName`,`TS.Sys.AutoTaskSQL`)),(r==`BuessUnit`||r==`Method`)&&(d.TaskName=l,d.Docs=c,d.SetPara(`EnName`,`TS.Sys.AutoTaskBU`)),await d.Insert(),a.info(`设置成功.`);let f=d.GetParaString(`EnName`),p=e.UrlEnOnly(f,d.MyPK);return new n(o.GoToUrl,p)}DescHelp=`
  #### 帮助
  - 选择要显示的列.
  - 系统列出的是所有可以显示的列.
  `;BuessUnit_Help=`
#### 业务单元-BuessUnit
- **功能说明**: 选择业务单元作为自动任务的执行方式
- **操作说明**: 
  - 从业务单元列表中选择一个业务单元
  - 业务单元会执行相应的业务逻辑
- **适用场景**: 
  - 需要执行复杂业务逻辑的自动任务
  - 需要调用后端业务方法的任务
- **注意事项**: 
  - 业务单元必须返回执行结果
  - 业务单元需要继承自BP.Sys.BuessUnitBase
`;Method_Help=`
#### 系统工具-Method
- **功能说明**: 选择系统工具方法作为自动任务的执行方式
- **操作说明**: 
  - 从系统工具列表中选择一个方法
  - 系统工具方法会执行相应的系统操作
- **适用场景**: 
  - 需要执行系统级操作的自动任务
  - 需要调用系统内置方法的任务
- **注意事项**: 
  - 只能选择系统提供的工具方法
  - 方法必须返回执行结果
`};export{c as GPN_AutoTask};