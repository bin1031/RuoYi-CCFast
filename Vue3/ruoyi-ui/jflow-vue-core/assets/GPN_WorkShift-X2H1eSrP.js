var u=Object.defineProperty;var y=(e,o,t)=>o in e?u(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var p=(e,o,t)=>(y(e,typeof o!="symbol"?o+"":o,t),t);var m=(e,o,t)=>new Promise((a,r)=>{var l=s=>{try{i(t.next(s))}catch(n){r(n)}},f=s=>{try{i(t.throw(s))}catch(n){r(n)}},i=s=>s.done?a(s.value):Promise.resolve(s.value).then(l,f);i((t=t.apply(e,o)).next())});import{TransferWork as N}from"./restApi-BFiSrMBr.js";import{PageBaseGroupNew as D}from"./PageBaseGroupNew-C_RT4dOi.js";import{W as F,H as T}from"./entry/index-DYiKYbb9-1712995621163.js";import{G as c}from"./DataType-Co6YmCWq.js";import{f as w}from"./antd-BpIQzwDt.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";import"./vue-D_JyjWda.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-D34y_6Wk.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-BTQWhsy5.js";class b extends D{constructor(){super("GPN_WorkShift");p(this,"Docs0",`
  #### 帮助
  - 按照节点表单的字段作为抄送人.
  - 通常是在节点表单上加一个字段,这个字段存储的是人员账号，多个人员使用逗号分开.
  #### 运行图例
  - @liang.

`);p(this,"Docs1",`
  #### 帮助
  - 自动抄送给要绑定的人员.
`);p(this,"Docs2",`
  #### 帮助
  - 按照绑定的部角色下的人员集合作为抄送人.
  - 有一个规则
  
`);this.PageTitle="工作移交"}Init(){return m(this,null,function*(){this.AddGroup("A","请选择规则"),this.SelectItemsByList("Flows","选择待办流程",this.Docs0,!0,this.getTodoList),this.SelectItemsByTreeEns("Flows.Emps","选择被移交人",this.Docs1,!1,c.srcDeptLazily,c.srcDeptRoot,c.srcEmpLazily,"@No=账号@Name=名称@Tel=电话")})}getTodoList(){return m(this,null,function*(){const a=yield new T("BP.WF.HttpHandler.WF").DoMethodReturnJson("Todolist_Init");if(!Array.isArray(a))throw new Error("获取待办列表失败，请检查数据源");for(const r of a)r.No=r.WorkID,r.Name=r.FlowName+" (发起人："+r.StarterName+")";return JSON.stringify(a)})}GenerSorts(){return m(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,a,r,l,f){return m(this,null,function*(){if(t==="Flows.Emps"){const i=window.prompt("请输入移交原因");if(!(i!=null&&i.trim())){w.warn("需要输入移交原因");return}const s=this.RequestVal("tb1","Flows"),n=this.RequestVal("tb1","Flows.Emps"),h=F.Token,d=yield N(s,n,i,h);w.info(d.data);return}})}}export{b as GPN_WorkShift};
