var N=Object.defineProperty;var y=(r,o,t)=>o in r?N(r,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[o]=t;var p=(r,o,t)=>y(r,typeof o!="symbol"?o+"":o,t);var l=(r,o,t)=>new Promise((a,n)=>{var e=s=>{try{i(t.next(s))}catch(c){n(c)}},f=s=>{try{i(t.throw(s))}catch(c){n(c)}},i=s=>s.done?a(s.value):Promise.resolve(s.value).then(e,f);i((t=t.apply(r,o)).next())});import{X as D,y as m,H as S,G as u,k as h}from"./entry/index-D1KiW6Ye-1772173619516.js";import F from"./Dev2Interface-pCA-9b9D.js";import{b as d}from"./antd-CUTIsBG-.js";import"./vue-B_nnECRD.js";import"./GenerWorkFlowExt-CpGZwkxK.js";import"./EntityWorkID-DGuZMe1a.js";import"./FlowSort-CJhokLb4.js";import"./FlowAdm-0c_vLlVP.js";class k extends D{constructor(){super("GPN_WorkShift");p(this,"Docs0",`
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
  
`);this.PageTitle="工作移交"}Init(){return l(this,null,function*(){this.AddGroup("A","请选择规则"),this.SelectItemsByList("Flows","选择待办流程",this.Docs0,!0,this.getTodoList),this.SelectItemsByTreeEns("Flows.Emps","选择被移交人",this.Docs1,!1,m.srcDeptLazily,m.srcDeptRoot,m.srcEmpLazily,"@No=账号@Name=名称@Tel=电话",!0,m.srcEmpSearchKey,!0)})}getTodoList(){return l(this,null,function*(){const a=yield new S("BP.WF.HttpHandler.WF").DoMethodReturnJson("Todolist_Init");if(!Array.isArray(a))return JSON.stringify([]);const n=[];for(const e of a)(e.AtPara||"").includes("@IsCC=1")||parseInt(e.WFState)!==1&&(e.No=e.WorkID,e.Name=e.FlowName+" (标题："+e.Title+")",n.push(e));return JSON.stringify(n)})}GenerSorts(){return l(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,a,n,e,f){return l(this,null,function*(){if(t==="Flows.Emps"){const i=window.prompt("请输入移交原因");if(!(i!=null&&i.trim()))return d.warn("需要输入移交原因"),new u(h.DoNothing);const s=this.RequestVal("tb1","Flows"),c=this.RequestVal("tb1","Flows.Emps"),w=yield F.Node_ShiftWork(s,c,i);return d.info(w),new u(h.CloseAndReload)}return new u(h.DoNothing)})}}export{k as GPN_WorkShift};
