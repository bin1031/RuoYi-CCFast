var h=Object.defineProperty;var F=(e,s,t)=>s in e?h(e,s,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[s]=t;var m=(e,s,t)=>F(e,typeof s!="symbol"?s+"":s,t);var c=(e,s,t)=>new Promise((i,a)=>{var n=r=>{try{o(t.next(r))}catch(l){a(l)}},p=r=>{try{o(t.throw(r))}catch(l){a(l)}},o=r=>r.done?i(r.value):Promise.resolve(r.value).then(n,p);o((t=t.apply(e,s)).next())});import{ba as w,aR as y,H as N,G as d,l as P}from"./entry/index-BYsVexqe-1733821540531.js";import{FlowSorts as f}from"./FlowSort-BqBruq74.js";import{b as u}from"./antd-CGsyqbj-.js";import"./vue-Gs2A-FTJ.js";import"./DBAccess-DWa5mFpV.js";import"./SFTable-C2WjGBFr.js";import"./SFDBSrc-B1nhBpnZ.js";import"./SFPara-DgIq0CLn.js";import"./SFColumn-B6Hx9hZM.js";import"./MapAttr-viT907bp.js";import"./Events-D9tOL1Ad.js";import"./FlowAdm-DHNP7KXP.js";import"./Sort-DJ4h-GIE.js";class D extends w{constructor(){super("GPN_ImpFlow");m(this,"Imp",`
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
  `);this.PageTitle="流程导入"}Init(){this.AddGroup("A","流程导入"),this.FileUpload("Local","导入本机模板","请上传符合ccform表单格式的模式",this.Imp);const i=y.AtParaStringToJson("@0=作为新流程导入（自动生成编号）@1=作为新流程导入（使用模板编号，若已存在则报错）@2=作为新流程导入（使用模板编号，若已存在则覆盖）"),a=Object.keys(i),n=[];for(const p of a)n.push({No:p,Name:i[p]});this.SelectItemsByList("Local.Way","选择模式",this.Imp,!1,JSON.stringify(n)),this.FileUpload("BPMN2","导入BPM2格式模板","请上传文件",this.BPMN2),this.FileUpload("DingDing","导入钉钉格式模板","请上传文件",this.BPMN2)}GenerSorts(){return c(this,null,function*(){const t=new f;return yield t.RetrieveAll(),t})}Save_TextBox_X(t,i,a,n,p){return c(this,null,function*(){if(t=="Local.Way")try{const o=new N("BP.WF.HttpHandler.WF_Admin_AttrFlow");o.AddFile(this.UploadFile),o.AddPara("FK_Sort",i),o.AddPara("ImpWay",a);const r=yield o.DoMethodReturnString("Imp_Done");return new d(P.Message,(r==null?void 0:r.Msg)||"创建成功")}catch(o){u.error(o)}if(t=="BPMN2"){const o="已经取消了支持.";return new d(P.Error,o)}})}}export{D as GPN_ImpFlow};
