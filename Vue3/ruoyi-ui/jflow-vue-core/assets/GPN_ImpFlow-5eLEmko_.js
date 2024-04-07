var h=Object.defineProperty;var N=(e,s,t)=>s in e?h(e,s,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[s]=t;var l=(e,s,t)=>(N(e,typeof s!="symbol"?s+"":s,t),t);var c=(e,s,t)=>new Promise((n,i)=>{var a=r=>{try{o(t.next(r))}catch(m){i(m)}},p=r=>{try{o(t.throw(r))}catch(m){i(m)}},o=r=>r.done?n(r.value):Promise.resolve(r.value).then(a,p);o((t=t.apply(e,s)).next())});import{G as f}from"./DataType-DpTs4Ny-.js";import{PageBaseGroupNew as y,GPNReturnObj as d,GPNReturnType as P}from"./PageBaseGroupNew-_TgO8CbL.js";import{H as u}from"./entry/index-BvRMAq0p-1712492094059.js";import{f as F}from"./antd-DOCjsV4W.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-N-n8JtmH.js";import"./vue-D_JyjWda.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";class x extends y{constructor(){super("GPN_ImpFlow");l(this,"Imp",`
  #### 帮助
   - 上传模板、选择模式进行导入流程操作.
  ##### 选择模式说明
   - 作为新流程导入1：由ccbpm自动生成新的流程编号
   - 作为新流程导入2：使用流程模版里面的流程编号，如果该编号已经存在系统则会提示错误
   - 作为新流程导入3：使用流程模版里面的流程编号，如果该编号已经存在系统则会覆盖此流程
  `);l(this,"BPMN2",`
  #### 帮助
  - 导入符合bpmn2.0格式的文件.
  `);this.PageTitle="流程导入"}Init(){this.AddGroup("A","流程导入"),this.FileUpload("Local","导入本机模板","请上传符合ccform表单格式的模式",this.Imp),this.FileUpload("BPMN2","导入BPM2格式模板","请上传文件",this.BPMN2),this.FileUpload("DingDing","导入钉钉格式模板","请上传文件",this.BPMN2);const n=f.AtParaStringToJson("@0=作为新流程导入1@1=作为新流程导入2@2=作为新流程导入3"),i=Object.keys(n),a=[];for(const p of i)a.push({No:p,Name:n[p]});this.SelectItemsByList("Local.Way","选择模式","说明",!1,JSON.stringify(a))}GenerSorts(){return c(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,n,i,a,p){return c(this,null,function*(){if(t=="Local.Way")try{const o=new u("BP.WF.HttpHandler.WF_Admin_AttrFlow");o.AddFile(this.UploadFile),o.AddPara("ImpWay",i);const r=yield o.DoMethodReturnString("Imp_Done");return new d(P.Message,(r==null?void 0:r.Msg)||"创建成功")}catch(o){F.error(o)}if(t=="BPMN2"){const o="已经取消了支持.";return new d(P.Error,o)}})}}export{x as GPN_ImpFlow};
