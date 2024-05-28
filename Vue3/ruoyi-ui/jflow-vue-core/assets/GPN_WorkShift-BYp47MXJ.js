var u=Object.defineProperty;var y=(r,s,t)=>s in r?u(r,s,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[s]=t;var l=(r,s,t)=>(y(r,typeof s!="symbol"?s+"":s,t),t);var c=(r,s,t)=>new Promise((i,o)=>{var p=e=>{try{a(t.next(e))}catch(n){o(n)}},w=e=>{try{a(t.throw(e))}catch(n){o(n)}},a=e=>e.done?i(e.value):Promise.resolve(e.value).then(p,w);a((t=t.apply(r,s)).next())});import{TransferWork as N}from"./restApi-B_XDqIqz.js";import{aX as D,ay as m,W as F,H as T}from"./entry/index-BMprQAxk-1716860382361.js";import{f}from"./antd-Bp9C0Vyj.js";import"./vue-BELWaG5H.js";class G extends D{constructor(){super("GPN_WorkShift");l(this,"Docs0",`
  #### 帮助
  - 按照节点表单的字段作为抄送人.
  - 通常是在节点表单上加一个字段,这个字段存储的是人员账号，多个人员使用逗号分开.
  #### 运行图例
  - @liang.

`);l(this,"Docs1",`
  #### 帮助
  - 自动抄送给要绑定的人员.
`);l(this,"Docs2",`
  #### 帮助
  - 按照绑定的部角色下的人员集合作为抄送人.
  - 有一个规则
  
`);this.PageTitle="工作移交"}Init(){return c(this,null,function*(){this.AddGroup("A","请选择规则"),this.SelectItemsByList("Flows","选择待办流程",this.Docs0,!0,this.getTodoList),this.SelectItemsByTreeEns("Flows.Emps","选择被移交人",this.Docs1,!1,m.srcDeptLazily,m.srcDeptRoot,m.srcEmpLazily,"@No=账号@Name=名称@Tel=电话")})}getTodoList(){return c(this,null,function*(){const i=yield new T("BP.WF.HttpHandler.WF").DoMethodReturnJson("Todolist_Init");if(!Array.isArray(i))throw new Error("获取待办列表失败，请检查数据源");for(const o of i)o.No=o.WorkID,o.Name=o.FlowName+" (发起人："+o.StarterName+")";return JSON.stringify(i)})}GenerSorts(){return c(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,i,o,p,w){return c(this,null,function*(){if(t==="Flows.Emps"){const a=window.prompt("请输入移交原因");if(!(a!=null&&a.trim())){f.warn("需要输入移交原因");return}const e=this.RequestVal("tb1","Flows"),n=this.RequestVal("tb1","Flows.Emps"),h=F.Token,d=yield N(e,n,a,h);f.info(d.data);return}})}}export{G as GPN_WorkShift};
