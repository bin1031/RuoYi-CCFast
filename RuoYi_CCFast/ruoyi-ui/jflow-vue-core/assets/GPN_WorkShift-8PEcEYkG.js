var w=Object.defineProperty;var d=(r,s,t)=>s in r?w(r,s,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[s]=t;var p=(r,s,t)=>d(r,typeof s!="symbol"?s+"":s,t);var l=(r,s,t)=>new Promise((n,a)=>{var o=e=>{try{i(t.next(e))}catch(c){a(c)}},u=e=>{try{i(t.throw(e))}catch(c){a(c)}},i=e=>e.done?n(e.value):Promise.resolve(e.value).then(o,u);i((t=t.apply(r,s)).next())});import{P as y,J as m,H as D}from"./entry/index-Bji4p783-1752833097746.js";import N from"./Dev2Interface-B1xJ4N3d.js";import{b as f}from"./antd-B3yMtpc6.js";import"./vue-Csu46N3s.js";import"./GenerWorkFlowExt-CUs82r_m.js";import"./EntityWorkID-BoB4bPC8.js";import"./FlowSort-CQ71HfFA.js";import"./FlowAdm-N9D1VH-D.js";class G extends y{constructor(){super("GPN_WorkShift");p(this,"Docs0",`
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
  
`);this.PageTitle="工作移交"}Init(){return l(this,null,function*(){this.AddGroup("A","请选择规则"),this.SelectItemsByList("Flows","选择待办流程",this.Docs0,!0,this.getTodoList),this.SelectItemsByTreeEns("Flows.Emps","选择被移交人",this.Docs1,!1,m.srcDeptLazily,m.srcDeptRoot,m.srcEmpLazily,"@No=账号@Name=名称@Tel=电话",!0)})}getTodoList(){return l(this,null,function*(){const n=yield new D("BP.WF.HttpHandler.WF").DoMethodReturnJson("Todolist_Init");if(console.log({data:n}),!Array.isArray(n))throw new Error("获取待办列表失败，请检查数据源");const a=[];for(const o of n)(o.AtPara||"").includes("@IsCC=1")||parseInt(o.WFState)!==1&&(o.No=o.WorkID,o.Name=o.FlowName+" (标题："+o.Title+")",a.push(o));return JSON.stringify(a)})}GenerSorts(){return l(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,n,a,o,u){return l(this,null,function*(){if(t==="Flows.Emps"){const i=window.prompt("请输入移交原因");if(!(i!=null&&i.trim())){f.warn("需要输入移交原因");return}const e=this.RequestVal("tb1","Flows"),c=this.RequestVal("tb1","Flows.Emps"),h=yield N.Node_ShiftWork(e,c,i);f.info(h);return}})}}export{G as GPN_WorkShift};
