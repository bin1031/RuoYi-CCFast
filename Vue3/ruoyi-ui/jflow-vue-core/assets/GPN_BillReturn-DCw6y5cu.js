var u=Object.defineProperty;var I=(s,t,r)=>t in s?u(s,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):s[t]=r;var n=(s,t,r)=>I(s,typeof t!="symbol"?t+"":t,r);var p=(s,t,r)=>new Promise((i,e)=>{var l=o=>{try{a(r.next(o))}catch(m){e(m)}},c=o=>{try{a(r.throw(o))}catch(m){e(m)}},a=o=>o.done?i(o.value):Promise.resolve(o.value).then(l,c);a((r=r.apply(s,t)).next())});import{P as N,G as b,l as f}from"./entry/index-CinVnSFM-1743393561289.js";import{GenerWorkers as P}from"./GenerWorker-DGIz5orT.js";import h from"./Dev2InterfaceCCBill-Bin8hZ4B.js";import{b as G}from"./antd-3rgsTWO0.js";import"./vue-w_TgOjuH.js";import"./FrmTrack-Dg7HjB8g.js";import"./DBAccess-DuHyOzBh.js";import"./SFTable-BCTj0JAA.js";import"./SFDBSrc-BeVQeYSJ.js";import"./SFPara-yhY7yWkf.js";import"./SFColumn-D9xpTFLJ.js";import"./MapAttr-4ArVNfy0.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-CD3_17zK.js";class q extends N{constructor(){super("GPN_BillReturn");n(this,"Imp",`
  #### 帮助
   - 上传模板、选择模式进行导入流程操作.
  ##### 选择模式说明
   - 作为新流程导入1：由ccbpm自动生成新的流程编号
   - 作为新流程导入2：使用流程模版里面的流程编号，如果该编号已经存在系统则会提示错误
   - 作为新流程导入3：使用流程模版里面的流程编号，如果该编号已经存在系统则会覆盖此流程
  `);n(this,"BPMN2",`
  #### 帮助
  - 导入符合bpmn2.0格式的文件.
  `);this.PageTitle="退回",this.SortNameLabel="退回到"}Init(){this.TextArea("Info","退回信息",this.HelpTodo,"退回原因","不同意，请重新修改","请输入退回原因，不能为空")}GenerSorts(){return p(this,null,function*(){const r=new P;yield r.Retrieve("WorkID",this.RequestVal("WorkID"),"PassSta",2,"Idx");for(let i=0;i<r.length;i++){const e=r[i];e.No=e.Idx,e.Name=e.EmpNo+","+e.EmpName}return r})}Save_TextBox_X(r,i,e,l,c){return p(this,null,function*(){if(r=="Info")try{const a=this.RequestVal("WorkID"),o=yield h.ReturnWork(Number.parseInt(a),Number.parseInt(i),e);return alert(o),new b(f.Message,o)}catch(a){G.error(a)}})}}export{q as GPN_BillReturn};
