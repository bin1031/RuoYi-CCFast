var h=Object.defineProperty;var F=(e,s,t)=>s in e?h(e,s,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[s]=t;var l=(e,s,t)=>F(e,typeof s!="symbol"?s+"":s,t);var c=(e,s,t)=>new Promise((i,a)=>{var n=r=>{try{o(t.next(r))}catch(m){a(m)}},p=r=>{try{o(t.throw(r))}catch(m){a(m)}},o=r=>r.done?i(r.value):Promise.resolve(r.value).then(n,p);o((t=t.apply(e,s)).next())});import{P as w,F as y,H as N,G as d,l as P}from"./entry/index-UPvV1eud-1744855712139.js";import{FlowSorts as f}from"./FlowSort-A8OCD7U2.js";import{b as u}from"./antd-CuKVyN6-.js";import"./vue-DEq9IAYv.js";import"./DBAccess-C4BVhNyY.js";import"./SFTable-BAPQE70w.js";import"./SFDBSrc-BXTNwHWr.js";import"./SFPara-De14j-ew.js";import"./SFColumn-BQ49BbaL.js";import"./DataBankBase-CesfW9TG.js";import"./MapAttr-CqupD4Td.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-CD3_17zK.js";import"./FlowAdm-Cnz5ooSh.js";class R extends w{constructor(){super("GPN_ImpFlow");l(this,"Imp",`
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
  `);l(this,"BPMN2",`
  #### 帮助
  - 导入符合bpmn2.0格式的文件.
  `);this.PageTitle="流程导入"}Init(){this.AddGroup("A","流程导入"),this.FileUpload("Local","导入本机模板","请上传符合ccform表单格式的模式",this.Imp);const i=y.AtParaStringToJson("@0=作为新流程导入（自动生成编号）@1=作为新流程导入（使用模板编号，若已存在则报错）@2=作为新流程导入（使用模板编号，若已存在则覆盖）"),a=Object.keys(i),n=[];for(const p of a)n.push({No:p,Name:i[p]});this.SelectItemsByList("Local.Way","选择模式",this.Imp,!1,JSON.stringify(n)),this.FileUpload("BPMN2","导入BPM2格式模板","请上传文件",this.BPMN2),this.FileUpload("DingDing","导入钉钉格式模板","请上传文件",this.BPMN2)}GenerSorts(){return c(this,null,function*(){const t=new f;return yield t.RetrieveAll(),t})}Save_TextBox_X(t,i,a,n,p){return c(this,null,function*(){if(t=="Local.Way")try{const o=new N("BP.WF.HttpHandler.WF_Admin_AttrFlow");o.AddFile(this.UploadFile),o.AddPara("FK_Sort",i),o.AddPara("ImpWay",a);const r=yield o.DoMethodReturnString("Imp_Done");return new d(P.Message,(r==null?void 0:r.Msg)||"创建成功")}catch(o){u.error(o)}if(t=="BPMN2"){const o="已经取消了支持.";return new d(P.Error,o)}})}}export{R as GPN_ImpFlow};
