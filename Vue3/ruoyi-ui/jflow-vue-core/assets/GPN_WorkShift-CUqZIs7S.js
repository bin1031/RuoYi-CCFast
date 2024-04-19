var u=Object.defineProperty;var y=(e,o,t)=>o in e?u(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var c=(e,o,t)=>(y(e,typeof o!="symbol"?o+"":o,t),t);var m=(e,o,t)=>new Promise((a,s)=>{var p=r=>{try{i(t.next(r))}catch(n){s(n)}},f=r=>{try{i(t.throw(r))}catch(n){s(n)}},i=r=>r.done?a(r.value):Promise.resolve(r.value).then(p,f);i((t=t.apply(e,o)).next())});import{TransferWork as N}from"./restApi-D9x4rXtJ.js";import{PageBaseGroupNew as D}from"./PageBaseGroupNew-DgcZ1OfC.js";import{G as l,W as F,H as T}from"./entry/index-DAbfIRJ9-1713492720770.js";import{f as w}from"./antd-CCCkxUT9.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";import"./vue-D_JyjWda.js";class B extends D{constructor(){super("GPN_WorkShift");c(this,"Docs0",`
  #### 帮助
  - 按照节点表单的字段作为抄送人.
  - 通常是在节点表单上加一个字段,这个字段存储的是人员账号，多个人员使用逗号分开.
  #### 运行图例
  - @liang.

`);c(this,"Docs1",`
  #### 帮助
  - 自动抄送给要绑定的人员.
`);c(this,"Docs2",`
  #### 帮助
  - 按照绑定的部角色下的人员集合作为抄送人.
  - 有一个规则
  
`);this.PageTitle="工作移交"}Init(){return m(this,null,function*(){this.AddGroup("A","请选择规则"),this.SelectItemsByList("Flows","选择待办流程",this.Docs0,!0,this.getTodoList),this.SelectItemsByTreeEns("Flows.Emps","选择被移交人",this.Docs1,!1,l.srcDeptLazily,l.srcDeptRoot,l.srcEmpLazily,"@No=账号@Name=名称@Tel=电话")})}getTodoList(){return m(this,null,function*(){const a=yield new T("BP.WF.HttpHandler.WF").DoMethodReturnJson("Todolist_Init");if(!Array.isArray(a))throw new Error("获取待办列表失败，请检查数据源");for(const s of a)s.No=s.WorkID,s.Name=s.FlowName+" (发起人："+s.StarterName+")";return JSON.stringify(a)})}GenerSorts(){return m(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,a,s,p,f){return m(this,null,function*(){if(t==="Flows.Emps"){const i=window.prompt("请输入移交原因");if(!(i!=null&&i.trim())){w.warn("需要输入移交原因");return}const r=this.RequestVal("tb1","Flows"),n=this.RequestVal("tb1","Flows.Emps"),h=F.Token,d=yield N(r,n,i,h);w.info(d.data);return}})}}export{B as GPN_WorkShift};
