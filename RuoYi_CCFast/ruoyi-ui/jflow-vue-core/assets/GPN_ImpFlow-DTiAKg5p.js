var w=Object.defineProperty;var y=(s,e,r)=>e in s?w(s,e,{enumerable:!0,configurable:!0,writable:!0,value:r}):s[e]=r;var m=(s,e,r)=>y(s,typeof e!="symbol"?e+"":e,r);var c=(s,e,r)=>new Promise((i,a)=>{var n=o=>{try{t(r.next(o))}catch(l){a(l)}},p=o=>{try{t(r.throw(o))}catch(l){a(l)}},t=o=>o.done?i(o.value):Promise.resolve(o.value).then(n,p);t((r=r.apply(s,e)).next())});import{P as A,K as _,H as d,G as P,o as h}from"./entry/index-BYomc_Fl-1749084528906.js";import{FlowSorts as M}from"./FlowSort-CdTSuGRH.js";import{b as F}from"./antd-KleDYVtK.js";import"./vue-DEq9IAYv.js";import"./DBAccess-rs0SUkLF.js";import"./SFTable-Tn99I9ym.js";import"./SFDBSrc-W835P7Ex.js";import"./SFPara-fwfsBtAu.js";import"./SFColumn-BJFOoRkU.js";import"./DataBankBase-Cb4k_geI.js";import"./MapAttr-D8CQNjNz.js";import"./Events-D9tOL1Ad.js";import"./form-pA-UwV0J.js";import"./GloDBSrcHelper-By3LKfe3.js";import"./FlowAdm-nvxEvf1K.js";class K extends A{constructor(){super("GPN_ImpFlow");m(this,"Imp",`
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
  `);m(this,"BPMN2",`
  #### 帮助
  - 导入符合bpmn2.0格式的文件.
  `);this.PageTitle="流程导入"}Init(){this.AddGroup("A","流程导入"),this.FileUpload("Local","导入本机模板","请上传符合ccform表单格式的模式",this.Imp);const i=_.AtParaStringToJson("@0=作为新流程导入（自动生成编号）@1=作为新流程导入（使用模板编号，若已存在则报错）@2=作为新流程导入（使用模板编号，若已存在则覆盖）"),a=Object.keys(i),n=[];for(const p of a)n.push({No:p,Name:i[p]});this.SelectItemsByList("Local.Way","选择模式",this.Imp,!1,JSON.stringify(n)),this.FileUpload("BPMN2","导入BPM2格式模板","请上传文件",this.BPMN2),this.FileUpload("DingDing","导入钉钉格式模板","请上传文件",this.BPMN2)}GenerSorts(){return c(this,null,function*(){const r=new M;return yield r.RetrieveAll(),r})}Save_TextBox_X(r,i,a,n,p){return c(this,null,function*(){if(r=="Local.Way")try{const t=new d("BP.WF.HttpHandler.WF_Admin_AttrFlow");t.AddFile(this.UploadFile),t.AddPara("FK_Sort",i),t.AddPara("ImpWay",a);const o=yield t.DoMethodReturnString("Imp_Done");return new P(h.Message,(o==null?void 0:o.Msg)||"创建成功")}catch(t){F.error(t)}if(r=="BPMN2")try{const t=new d("BP.WF.HttpHandler.WF_Admin_AttrFlow");t.AddFile(this.UploadFile),t.AddPara("FK_Sort",i),t.AddPara("ImpWay",a);const o=yield t.DoMethodReturnString("Imp_DoneBPMN");return new P(h.Message,(o==null?void 0:o.Msg)||"创建成功")}catch(t){F.error(t)}})}}export{K as GPN_ImpFlow};
