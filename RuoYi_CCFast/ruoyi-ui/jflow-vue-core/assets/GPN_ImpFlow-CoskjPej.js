import{ZP as e,dP as t,fP as n,gj as r,lO as i,oB as a,rF as o}from"./mobile-app-CtoiDAbU.js";var s=class extends n{constructor(){super(`GPN_ImpFlow`),this.PageTitle=`流程导入`}Init(){this.AddGroup(`A`,`流程导入`),this.FileUpload(`Local`,`导入本机模板`,`请上传符合ccform表单格式的模式`,this.Imp);let t=e.AtParaStringToJson(`@0=作为新流程导入（自动生成编号）@1=作为新流程导入（使用模板编号，若已存在则报错）@2=作为新流程导入（使用模板编号，若已存在则覆盖）`),n=Object.keys(t),r=[];for(let e of n)r.push({No:e,Name:t[e]});this.SelectItemsByList(`Local.Way`,`选择模式`,this.Imp,!1,JSON.stringify(r)),this.FileUpload(`BPMN2`,`导入BPM2格式模板`,`请上传文件`,this.BPMN2),this.SelectItemsByList(`BPMN2.Way`,`选择文件格式`,this.BPMN2,!1,JSON.stringify([{No:`XML`,Name:`XML格式`},{No:`JSON`,Name:`JSON格式`}])),this.FileUpload(`DingDing`,`导入钉钉格式模板`,`请上传文件`,this.BPMN2),this.AddGroup(`B`,`流程复制`),this.SelectItemsByTreeEns(`CopyFlow`,`流程复制`,``,!1,e.srcFlowSorts,e.srcFlowRoot,e.srcFlowsByFlowSort,``,!1,e.srcFlowSearchKey,!0)}async GenerSorts(){let e=new i;return await e.RetrieveAll(),e}async Save_TextBox_X(e,n,i,s,c){if(e==`Local.Way`){let e=this.UploadFile,s=(e.name||``).toLowerCase(),c=(e.type||``).toLowerCase();if(!(s.endsWith(`.xml`)||c===`application/xml`||c===`text/xml`))return new t(o.Error,`仅支持导入 XML 格式的流程模板文件，请重新选择。`);try{let e=new r(`BP.WF.HttpHandler.WF_Admin_AttrFlow`);e.AddFile(this.UploadFile),e.AddPara(`FK_Sort`,n),e.AddPara(`ImpWay`,i);let a=await e.DoMethodReturnString(`Imp_Done`);return new t(o.Message,a?.Msg||`创建成功`)}catch(e){a.error(e)}}if(e==`BPMN2.Way`)try{let e=new r(`BP.WF.HttpHandler.WF_Admin_AttrFlow`);e.AddFile(this.UploadFile),e.AddPara(`FK_Sort`,n),e.AddPara(`ImpWay`,i);let a=await e.DoMethodReturnString(`Imp_DoneBPMN`);return new t(o.Message,a?.Msg||`创建成功`)}catch(e){a.error(e)}if(e==`CopyFlow`)try{let e=new r(`BP.WF.HttpHandler.WF_Admin_CCBPMDesigner`);e.AddPara(`FlowNo`,i),e.AddPara(`FlowSort`,n);let a=await e.DoMethodReturnString(`FlowCopy`);return new t(o.Message,a?.Msg||`创建成功`)}catch(e){a.error(e)}}Imp=`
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