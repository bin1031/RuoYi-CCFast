var w=Object.defineProperty;var d=(r,s,t)=>s in r?w(r,s,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[s]=t;var p=(r,s,t)=>d(r,typeof s!="symbol"?s+"":s,t);var l=(r,s,t)=>new Promise((a,n)=>{var o=e=>{try{i(t.next(e))}catch(c){n(c)}},u=e=>{try{i(t.throw(e))}catch(c){n(c)}},i=e=>e.done?a(e.value):Promise.resolve(e.value).then(o,u);i((t=t.apply(r,s)).next())});import{Q as N,N as m,H as y}from"./entry/index-CRUJf3SL-1751357610276.js";import D from"./Dev2Interface-2ZVozfFA.js";import{b as f}from"./antd-rNwP4Z5g.js";import"./vue-BGZ6ssbR.js";import"./GenerWorkFlowExt-C1yRpcpC.js";import"./EntityWorkID-y8scvxo6.js";import"./FlowSort-C_YTjYNK.js";import"./FlowAdm-BaNJ9hQs.js";class g extends N{constructor(){super("GPN_WorkShift");p(this,"Docs0",`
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
  
`);this.PageTitle="工作移交"}Init(){return l(this,null,function*(){this.AddGroup("A","请选择规则"),this.SelectItemsByList("Flows","选择待办流程",this.Docs0,!0,this.getTodoList),this.SelectItemsByTreeEns("Flows.Emps","选择被移交人",this.Docs1,!1,m.srcDeptLazily,m.srcDeptRoot,m.srcEmpLazily,"@No=账号@Name=名称@Tel=电话",!0)})}getTodoList(){return l(this,null,function*(){const a=yield new y("BP.WF.HttpHandler.WF").DoMethodReturnJson("Todolist_Init");if(!Array.isArray(a))throw new Error("获取待办列表失败，请检查数据源");const n=[];for(const o of a)(o.AtPara||"").includes("@IsCC=1")||parseInt(o.WFState)!==1&&(o.No=o.WorkID,o.Name=o.FlowName+" (标题："+o.Title+")",n.push(o));return JSON.stringify(n)})}GenerSorts(){return l(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,a,n,o,u){return l(this,null,function*(){if(t==="Flows.Emps"){const i=window.prompt("请输入移交原因");if(!(i!=null&&i.trim())){f.warn("需要输入移交原因");return}const e=this.RequestVal("tb1","Flows"),c=this.RequestVal("tb1","Flows.Emps"),h=yield D.Node_ShiftWork(e,c,i);f.info(h);return}})}}export{g as GPN_WorkShift};
