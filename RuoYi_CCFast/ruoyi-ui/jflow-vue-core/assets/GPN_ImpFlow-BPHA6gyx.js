var S=Object.defineProperty;var B=(s,o,e)=>o in s?S(s,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[o]=e;var h=(s,o,e)=>B(s,typeof o!="symbol"?o+"":o,e);var y=(s,o,e)=>new Promise((n,a)=>{var c=r=>{try{t(e.next(r))}catch(i){a(i)}},d=r=>{try{t(e.throw(r))}catch(i){a(i)}},t=r=>r.done?n(r.value):Promise.resolve(r.value).then(c,d);t((e=e.apply(s,o)).next())});import{X as N,y as p,G as m,k as F,H as P}from"./entry/index-D1KiW6Ye-1772173619516.js";import{FlowSorts as f}from"./FlowSort-CJhokLb4.js";import{b as M}from"./antd-CUTIsBG-.js";import"./vue-B_nnECRD.js";import"./FlowAdm-0c_vLlVP.js";class G extends N{constructor(){super("GPN_ImpFlow");h(this,"Imp",`
  #### 帮助指南

**上传模板并导入流程**

- 仅支持导入 **XML 格式** 的流程模板文件。
- 上传模板后，选择以下模式之一进行导入：

  ##### 选择模式说明

  1. **作为新流程导入（自动生成编号）**：
     - 系统将由ccbpm自动生成新的流程编号。

  2. **作为新流程导入（使用模板编号，若已存在则报错）**：
     - 使用流程模板中的流程编号。如果该编号已存在于系统中，系统将提示错误。

  3. **作为新流程导入（使用模板编号，若已存在则覆盖）**：
     - 使用流程模板中的流程编号。如果该编号已存在于系统中，系统将覆盖此流程。
  `);h(this,"BPMN2",`
  #### 帮助
  - 导入符合bpmn2.0格式的文件.
  `);this.PageTitle="流程导入"}Init(){this.AddGroup("A","流程导入"),this.FileUpload("Local","导入本机模板","请上传符合ccform表单格式的模式",this.Imp);const n=p.AtParaStringToJson("@0=作为新流程导入（自动生成编号）@1=作为新流程导入（使用模板编号，若已存在则报错）@2=作为新流程导入（使用模板编号，若已存在则覆盖）"),a=Object.keys(n),c=[];for(const t of a)c.push({No:t,Name:n[t]});const d=[{No:"XML",Name:"XML格式"},{No:"JSON",Name:"JSON格式"}];this.SelectItemsByList("Local.Way","选择模式",this.Imp,!1,JSON.stringify(c)),this.FileUpload("BPMN2","导入BPM2格式模板","请上传文件",this.BPMN2),this.SelectItemsByList("BPMN2.Way","选择文件格式",this.BPMN2,!1,JSON.stringify(d)),this.FileUpload("DingDing","导入钉钉格式模板","请上传文件",this.BPMN2),this.AddGroup("B","流程复制"),this.SelectItemsByTreeEns("CopyFlow","流程复制","",!1,p.srcFlowSorts,p.srcFlowRoot,p.srcFlowsByFlowSort,"",!1,p.srcFlowSearchKey,!0)}GenerSorts(){return y(this,null,function*(){const e=new f;return yield e.RetrieveAll(),e})}Save_TextBox_X(e,n,a,c,d){return y(this,null,function*(){if(e=="Local.Way"){const t=this.UploadFile,r=(t.name||"").toLowerCase(),i=(t.type||"").toLowerCase();if(!(r.endsWith(".xml")||i==="application/xml"||i==="text/xml"))return new m(F.Error,"仅支持导入 XML 格式的流程模板文件，请重新选择。");try{const l=new P("BP.WF.HttpHandler.WF_Admin_AttrFlow");l.AddFile(this.UploadFile),l.AddPara("FK_Sort",n),l.AddPara("ImpWay",a);const w=yield l.DoMethodReturnString("Imp_Done");return new m(F.Message,(w==null?void 0:w.Msg)||"创建成功")}catch(l){M.error(l)}}if(e=="BPMN2.Way")try{const t=new P("BP.WF.HttpHandler.WF_Admin_AttrFlow");t.AddFile(this.UploadFile),t.AddPara("FK_Sort",n),t.AddPara("ImpWay",a);const r=yield t.DoMethodReturnString("Imp_DoneBPMN");return new m(F.Message,(r==null?void 0:r.Msg)||"创建成功")}catch(t){M.error(t)}if(e=="CopyFlow")try{const t=new P("BP.WF.HttpHandler.WF_Admin_CCBPMDesigner");t.AddPara("FlowNo",a),t.AddPara("FlowSort",n);const r=yield t.DoMethodReturnString("FlowCopy");return new m(F.Message,(r==null?void 0:r.Msg)||"创建成功")}catch(t){M.error(t)}})}}export{G as GPN_ImpFlow};
