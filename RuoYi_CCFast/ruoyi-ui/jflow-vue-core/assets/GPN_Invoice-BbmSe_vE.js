import{Ik as e,Sj as t,aM as n,xj as r}from"./mobile-app-B7PGQM-Z.js";var i=class extends t{constructor(){super(`GPN_Invoice`),this.PageTitle=`导入发票`}Init(){this.AddGroup(`A`,`请上传发票`),this.FileUpload(`Invoice`,`发票`,`请上传发票.`,this.Desc1)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(t,i,a,o,s){if(t==`Invoice`){let t=new e(`BP.WF.HttpHandler.WF_CCForm`);t.AddFile(this.UploadFile),t.AddPara(`FrmID`,this.RequestVal(`FrmID`)),t.AddPara(`RefPKVal`,this.RequestVal(`WorkID`));let i=await t.DoMethodReturnString(`Dtl_Invoice`);return new r(n.Message,i)}}Desc1=`
#### 上传发票
- **功能说明**: 上传发票文件，系统会自动识别发票信息并填充到表单中
- **操作步骤**:
  1. 点击上传按钮选择发票文件
  2. 系统会自动识别发票内容（发票代码、发票号码、开票日期、金额等）
  3. 识别成功后，发票信息会自动填充到表单对应字段中
- **支持的发票格式**: 
  - 图片格式：JPG、PNG、PDF等
  - 系统会通过OCR技术识别发票内容
- **注意事项**: 
  - 请确保发票图片清晰，便于识别
  - 发票必须符合国家标准的发票格式
  - 如果识别失败，可以手动输入发票信息
  - 系统会识别发票代码、发票号码、开票日期、金额、税额、税率等关键信息
`};export{i as GPN_Invoice};