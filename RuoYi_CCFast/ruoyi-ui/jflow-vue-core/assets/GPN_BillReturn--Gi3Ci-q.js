var N=Object.defineProperty;var f=(n,r,e)=>r in n?N(n,r,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[r]=e;var i=(n,r,e)=>f(n,typeof r!="symbol"?r+"":r,e);var p=(n,r,e)=>new Promise((s,t)=>{var l=o=>{try{a(e.next(o))}catch(m){t(m)}},u=o=>{try{a(e.throw(o))}catch(m){t(m)}},a=o=>o.done?s(o.value):Promise.resolve(o.value).then(l,u);a((e=e.apply(n,r)).next())});import{X as b,G as I,k as c}from"./entry/index-D1KiW6Ye-1772173619516.js";import{GenerWorkers as h}from"./GenerWorker-68wELLkT.js";import k from"./Dev2InterfaceCCBill-B4JzTwQZ.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";class B extends b{constructor(){super("GPN_BillReturn");i(this,"Imp",`
  #### 帮助
   - 上传模板、选择模式进行导入流程操作.
  ##### 选择模式说明
   - 作为新流程导入1：由ccbpm自动生成新的流程编号
   - 作为新流程导入2：使用流程模版里面的流程编号，如果该编号已经存在系统则会提示错误
   - 作为新流程导入3：使用流程模版里面的流程编号，如果该编号已经存在系统则会覆盖此流程
  `);i(this,"BPMN2",`
  #### 帮助
  - 导入符合bpmn2.0格式的文件.
  `);i(this,"Info_Help",`
#### 退回信息
- **功能说明**: 输入退回原因，说明为什么要退回单据
- **操作步骤**:
  1. 选择要退回到的节点
  2. 输入退回原因
  3. 确认退回操作
- **注意事项**: 
  - 退回原因不能为空
  - 退回原因会记录到流程日志中
  - 退回后，单据会返回到指定的节点
  - 退回操作不可撤销，请谨慎操作
`);this.PageTitle="退回",this.SortNameLabel="退回到"}Init(){this.TextArea("Info","退回信息",this.Info_Help,"退回原因","不同意，请重新修改","请输入退回原因，不能为空")}GenerSorts(){return p(this,null,function*(){const e=new h;yield e.Retrieve("WorkID",this.RequestVal("WorkID"),"PassSta",2,"Idx");for(let s=0;s<e.length;s++){const t=e[s];t.No=t.Idx,t.Name=t.EmpNo+","+t.EmpName}return e})}Save_TextBox_X(e,s,t,l,u){return p(this,null,function*(){if(e=="Info")try{const a=this.RequestVal("WorkID"),o=yield k.ReturnWork(Number.parseInt(a),Number.parseInt(s),t);return new I(c.Message,o)}catch(a){return new I(c.Error,a)}})}}export{B as GPN_BillReturn};
