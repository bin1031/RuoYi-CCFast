import{Ik as e,Sj as t,Zh as n,aM as r,nM as i,nR as a,xj as o}from"./mobile-app-B7PGQM-Z.js";var s=class extends t{constructor(){super(`GPN_ImpFlow`),this.PageTitle=`流程导入`}Init(){this.AddGroup(`A`,`流程导入`),this.FileUpload(`Local`,`导入本机模板`,`请上传符合ccform表单格式的模式`,this.Imp);let e=i.AtParaStringToJson(`@0=作为新流程导入（自动生成编号）@1=作为新流程导入（使用模板编号，若已存在则报错）@2=作为新流程导入（使用模板编号，若已存在则覆盖）`),t=Object.keys(e),n=[];for(let r of t)n.push({No:r,Name:e[r]});this.SelectItemsByList(`Local.Way`,`选择模式`,this.Imp,!1,JSON.stringify(n)),this.FileUpload(`BPMN2`,`导入BPM2格式模板`,`请上传文件`,this.BPMN2),this.SelectItemsByList(`BPMN2.Way`,`选择文件格式`,this.BPMN2,!1,JSON.stringify([{No:`XML`,Name:`XML格式`},{No:`JSON`,Name:`JSON格式`}])),this.FileUpload(`DingDing`,`导入钉钉格式模板`,`请上传文件`,this.BPMN2),this.AddGroup(`B`,`流程复制`),this.SelectItemsByTreeEns(`CopyFlow`,`流程复制`,``,!1,i.srcFlowSorts,i.srcFlowRoot,i.srcFlowsByFlowSort,``,!1,i.srcFlowSearchKey,!0)}async GenerSorts(){let e=new n;return await e.RetrieveAll(),e}async Save_TextBox_X(t,n,i,s,c){if(t==`Local.Way`){let t=this.UploadFile,s=(t.name||``).toLowerCase(),c=(t.type||``).toLowerCase();if(!(s.endsWith(`.xml`)||c===`application/xml`||c===`text/xml`))return new o(r.Error,`仅支持导入 XML 格式的流程模板文件，请重新选择。`);try{let t=new e(`BP.WF.HttpHandler.WF_Admin_AttrFlow`);t.AddFile(this.UploadFile),t.AddPara(`FK_Sort`,n),t.AddPara(`ImpWay`,i);let a=await t.DoMethodReturnString(`Imp_Done`);return new o(r.Message,a?.Msg||`创建成功`)}catch(e){a.error(e)}}if(t==`BPMN2.Way`)try{let t=new e(`BP.WF.HttpHandler.WF_Admin_AttrFlow`);t.AddFile(this.UploadFile),t.AddPara(`FK_Sort`,n),t.AddPara(`ImpWay`,i);let a=await t.DoMethodReturnString(`Imp_DoneBPMN`);return new o(r.Message,a?.Msg||`创建成功`)}catch(e){a.error(e)}if(t==`CopyFlow`)try{let t=new e(`BP.WF.HttpHandler.WF_Admin_CCBPMDesigner`);t.AddPara(`FlowNo`,i),t.AddPara(`FlowSort`,n);let a=await t.DoMethodReturnString(`FlowCopy`);return new o(r.Message,a?.Msg||`创建成功`)}catch(e){a.error(e)}}Imp=`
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
  `;BPMN2=`
  #### 帮助
  - 导入符合bpmn2.0格式的文件.
  `};export{s as GPN_ImpFlow};