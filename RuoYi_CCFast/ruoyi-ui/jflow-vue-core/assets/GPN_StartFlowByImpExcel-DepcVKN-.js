import{Ik as e,Sj as t,_A as n,aM as r,tF as i,xj as a}from"./mobile-app-B7PGQM-Z.js";var o=class extends t{constructor(){super(`GPN_StartFlowByImpExcel`),this.PageTitle=`导入Excel发起流程`}async Init(){let e=this.RequestVal(`FlowNo`),{VITE_GLOB_API_URL:t}=i(),r=t+`/DataUser/TempleteOfImp/StartFlowByExcelTemplate.xlsx`;this.AddGroup(`A`,`导入Excel方式`),this.FileUpload(`Excel`,`上传Excel文件`,`请上传符合格式的Excel文件.`,this.Excel_Help),this.AddGoToUrl(`DownTemplate`,`下载Excel模板`,r,``),this.AddGroup(`B`,`其他方式`);let a=`/#/WF/MyFlow?FlowNo=${e}`;this.AddGoToUrl(`BatchFlow`,`批量发起流程`,a,`通过页面一次启动多个流程.`);let o=n.UrlMyFlow(e);this.AddGoToUrl(`StartFlow`,`发起单个流程`,o,`点击进入流程发起页面，发起单个流程，按照通用的流程发起模式.`)}async Save_TextBox_X(t,n,o,s,c){if(t===`Excel`)try{let t=new e(`BP.WF.HttpHandler.WF_WorkOpt`);t.AddFile(this.UploadFile),t.AddPara(`FlowNo`,this.RequestVal(`FlowNo`));let n=await t.DoMethodReturnString(`StartFlowByImpExcel`);return n.includes(`err@`)?new a(r.Error,n):new a(r.Message,n)}catch(e){return new a(r.Error,e)}if(t===`ExcelDown`){let{VITE_GLOB_API_URL:e}=i(),t=e+`/DataUser/TempleteOfImp/StartFlowByExcelTemplate.xlsx`;return new a(r.GoToUrl,t)}}async GenerSorts(){return Promise.resolve([])}Excel_Help=`
#### 上传Excel文件
- **功能说明**: 上传包含流程数据的Excel文件，用于批量发起流程.
- **操作步骤**:
  1.准备符合格式要求的Excel文件
  2.点击上传按钮选择文件
  3.系统会自动解析Excel数据
- **注意事项**: 
  1.发起的流程第二个节点的接收人不能是海选，需要提前设置好接收人.
  2.Excel文件格式必须符合系统要求：
   第一行必须是汉语字段名，第二行是英文字段名
   数据行从第三行开始
   字段名必须与流程表单字段对应
`;Excel_SelectItems_Help=`

`};export{o as GPN_StartFlowByImpExcel};