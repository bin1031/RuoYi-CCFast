var u=Object.defineProperty;var I=(i,t,r)=>t in i?u(i,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):i[t]=r;var p=(i,t,r)=>I(i,typeof t!="symbol"?t+"":t,r);var n=(i,t,r)=>new Promise((s,e)=>{var l=o=>{try{a(r.next(o))}catch(m){e(m)}},c=o=>{try{a(r.throw(o))}catch(m){e(m)}},a=o=>o.done?s(o.value):Promise.resolve(o.value).then(l,c);a((r=r.apply(i,t)).next())});import{P as N,G as b,o as f}from"./entry/index-CpK4w3HG-1748052766720.js";import{GenerWorkers as P}from"./GenerWorker-BHIf30ws.js";import h from"./Dev2InterfaceCCBill-Bp7n_f7t.js";import{b as G}from"./antd-KleDYVtK.js";import"./vue-DEq9IAYv.js";import"./FrmTrack-CYIIKw3o.js";import"./DBAccess-Cs8UGi0v.js";import"./SFTable-DVSQaRAf.js";import"./SFDBSrc-EvtW794K.js";import"./SFPara-fUTotpHn.js";import"./SFColumn-D5l2erI3.js";import"./DataBankBase-edXZJy_D.js";import"./MapAttr-CPZ-uFgb.js";import"./Events-D9tOL1Ad.js";import"./form-pA-UwV0J.js";import"./GloDBSrcHelper-By3LKfe3.js";class E extends N{constructor(){super("GPN_BillReturn");p(this,"Imp",`
  #### 帮助
   - 上传模板、选择模式进行导入流程操作.
  ##### 选择模式说明
   - 作为新流程导入1：由ccbpm自动生成新的流程编号
   - 作为新流程导入2：使用流程模版里面的流程编号，如果该编号已经存在系统则会提示错误
   - 作为新流程导入3：使用流程模版里面的流程编号，如果该编号已经存在系统则会覆盖此流程
  `);p(this,"BPMN2",`
  #### 帮助
  - 导入符合bpmn2.0格式的文件.
  `);this.PageTitle="退回",this.SortNameLabel="退回到"}Init(){this.TextArea("Info","退回信息",this.HelpTodo,"退回原因","不同意，请重新修改","请输入退回原因，不能为空")}GenerSorts(){return n(this,null,function*(){const r=new P;yield r.Retrieve("WorkID",this.RequestVal("WorkID"),"PassSta",2,"Idx");for(let s=0;s<r.length;s++){const e=r[s];e.No=e.Idx,e.Name=e.EmpNo+","+e.EmpName}return r})}Save_TextBox_X(r,s,e,l,c){return n(this,null,function*(){if(r=="Info")try{const a=this.RequestVal("WorkID"),o=yield h.ReturnWork(Number.parseInt(a),Number.parseInt(s),e);return alert(o),new b(f.Message,o)}catch(a){G.error(a)}})}}export{E as GPN_BillReturn};
