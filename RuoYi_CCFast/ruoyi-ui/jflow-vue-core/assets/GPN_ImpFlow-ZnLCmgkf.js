var F=Object.defineProperty;var y=(o,s,e)=>s in o?F(o,s,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[s]=e;var p=(o,s,e)=>y(o,typeof s!="symbol"?s+"":s,e);var d=(o,s,e)=>new Promise((a,i)=>{var n=r=>{try{t(e.next(r))}catch(c){i(c)}},l=r=>{try{t(e.throw(r))}catch(c){i(c)}},t=r=>r.done?a(r.value):Promise.resolve(r.value).then(n,l);t((e=e.apply(o,s)).next())});import{P as M,L as w,H as m,G as P,k as h}from"./entry/index-CrOumEr0-1756890935465.js";import{FlowSorts as B}from"./FlowSort-1fQ7iv5h.js";import{b as N}from"./antd-MhMRpmW_.js";import"./vue-DIUZ-5Ar.js";import"./FlowAdm-C7Sb2KXt.js";class I extends M{constructor(){super("GPN_ImpFlow");p(this,"Imp",`
  #### 帮助指南

**上传模板并导入流程**

- 上传模板后，选择以下模式之一进行导入：

  ##### 选择模式说明

  1. **作为新流程导入（自动生成编号）**：
     - 系统将由ccbpm自动生成新的流程编号。

  2. **作为新流程导入（使用模板编号，若已存在则报错）**：
     - 使用流程模板中的流程编号。如果该编号已存在于系统中，系统将提示错误。

  3. **作为新流程导入（使用模板编号，若已存在则覆盖）**：
     - 使用流程模板中的流程编号。如果该编号已存在于系统中，系统将覆盖此流程。
  `);p(this,"BPMN2",`
  #### 帮助
  - 导入符合bpmn2.0格式的文件.
  `);this.PageTitle="流程导入"}Init(){this.AddGroup("A","流程导入"),this.FileUpload("Local","导入本机模板","请上传符合ccform表单格式的模式",this.Imp);const a=w.AtParaStringToJson("@0=作为新流程导入（自动生成编号）@1=作为新流程导入（使用模板编号，若已存在则报错）@2=作为新流程导入（使用模板编号，若已存在则覆盖）"),i=Object.keys(a),n=[];for(const t of i)n.push({No:t,Name:a[t]});const l=[{No:"XML",Name:"XML格式"},{No:"JSON",Name:"JSON格式"}];this.SelectItemsByList("Local.Way","选择模式",this.Imp,!1,JSON.stringify(n)),this.FileUpload("BPMN2","导入BPM2格式模板","请上传文件",this.BPMN2),this.SelectItemsByList("BPMN2.Way","选择文件格式",this.BPMN2,!1,JSON.stringify(l)),this.FileUpload("DingDing","导入钉钉格式模板","请上传文件",this.BPMN2)}GenerSorts(){return d(this,null,function*(){const e=new B;return yield e.RetrieveAll(),e})}Save_TextBox_X(e,a,i,n,l){return d(this,null,function*(){if(e=="Local.Way")try{const t=new m("BP.WF.HttpHandler.WF_Admin_AttrFlow");t.AddFile(this.UploadFile),t.AddPara("FK_Sort",a),t.AddPara("ImpWay",i);const r=yield t.DoMethodReturnString("Imp_Done");return new P(h.Message,(r==null?void 0:r.Msg)||"创建成功")}catch(t){N.error(t)}if(e=="BPMN2.Way")try{const t=new m("BP.WF.HttpHandler.WF_Admin_AttrFlow");t.AddFile(this.UploadFile),t.AddPara("FK_Sort",a),t.AddPara("ImpWay",i);const r=yield t.DoMethodReturnString("Imp_DoneBPMN");return new P(h.Message,(r==null?void 0:r.Msg)||"创建成功")}catch(t){N.error(t)}})}}export{I as GPN_ImpFlow};
