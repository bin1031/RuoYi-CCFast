var m=Object.defineProperty;var S=(a,s,t)=>s in a?m(a,s,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[s]=t;var u=(a,s,t)=>S(a,typeof s!="symbol"?s+"":s,t);var r=(a,s,t)=>new Promise((o,i)=>{var d=n=>{try{e(t.next(n))}catch(l){i(l)}},h=n=>{try{e(t.throw(n))}catch(l){i(l)}},e=n=>n.done?o(n.value):Promise.resolve(n.value).then(d,h);e((t=t.apply(a,s)).next())});import{X as B,H as c,D as y,r as G,G as T,k as p}from"./entry/index-D1KiW6Ye-1772173619516.js";import{AutoTask as P}from"./AutoTask-2m5zEpaS.js";import{b as M}from"./antd-CUTIsBG-.js";import"./vue-B_nnECRD.js";class f extends B{constructor(){super("GPN_AutoTask");u(this,"DescHelp",`
  #### 帮助
  - 选择要显示的列.
  - 系统列出的是所有可以显示的列.
  `);u(this,"BuessUnit_Help",`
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
`);u(this,"Method_Help",`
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
`);this.ForEntityClassID="TS.Sys.AutoTask",this.PageTitle="自动任务"}Init(){return r(this,null,function*(){this.AddGroup("A","新建任务"),this.TextBox1_Name("SQL","SQL或存储过程",this.DescHelp,"输入任务名称","自动任务","给任务起一个名字"),this.SelectItemsByList("BuessUnit","业务单元-BuessUnit",this.BuessUnit_Help,!1,yield this.GenerBuessUnit()),this.SelectItemsByList("Method","系统工具-Method",this.Method_Help,!1,yield this.GenerMethod())})}GenerMethod(){return r(this,null,function*(){const o=yield new c("BP.WF.HttpHandler.WF_Comm").DoMethodReturnJson("MethodLink_Init");return JSON.stringify(o)})}GenerBuessUnit(){return r(this,null,function*(){const o=yield new c("BP.WF.HttpHandler.WF_Admin_AttrNode").DoMethodReturnJson("ActionDtl_Init");return JSON.stringify(o)})}GenerSorts(){return r(this,null,function*(){return Promise.resolve(JSON.stringify([]))})}Save_TextBox_X(t,o,i,d,h){return r(this,null,function*(){const e=new P;e.MyPK=y.GenerGUID(),e.TaskModel=t,t=="SQL"&&(e.TaskName=i,e.Docs="请输入SQL语句或者存储过程.",e.SetPara("EnName","TS.Sys.AutoTaskSQL")),(t=="BuessUnit"||t=="Method")&&(e.TaskName=d,e.Docs=i,e.SetPara("EnName","TS.Sys.AutoTaskBU")),yield e.Insert(),M.info("设置成功.");const n=e.GetParaString("EnName"),l=G.UrlEnOnly(n,e.MyPK);return new T(p.GoToUrl,l)})}}export{f as GPN_AutoTask};
