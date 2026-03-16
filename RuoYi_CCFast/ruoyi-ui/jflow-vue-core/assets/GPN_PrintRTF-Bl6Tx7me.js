import{Ik as e,Sj as t,aM as n,tF as r,xj as i}from"./mobile-app-B7PGQM-Z.js";var a=class extends t{constructor(){super(`GPN_PrintRTF`),this.PageTitle=`打印模版管理`}async Init(){this.AddGroup(`A`,`模板文件`,`icon-doc`),this.FileUpload(`Imp`,`导入模板`,this.ImpLocal,this.ImpLocal),this.AddBlank(`Exp`,`下载模板`,this.ExpLocal,`icon-cloud-download`)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(t,a,o,s,c){if(t===`Imp`){let t=new e(`BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_PrintTemplate`);t.AddFile(this.UploadFile),t.AddPara(`MyPK`,this.PKVal);let r=await t.DoMethodReturnString(`PrintTemplate_Save`);return r.includes(`err@`)?new i(n.Error,r):new i(n.Message,r)}if(t===`Exp`){let t=new e(`BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_PrintTemplate`);t.AddPara(`MyPK`,this.PKVal);let a=await t.DoMethodReturnString(`PrintTemplate_Download`);if(a.includes(`err@`))return new i(n.Error,a);let{VITE_GLOB_PREVIEW_URL:o}=r(),s=o||``,c=a||``;s.endsWith(`/`)&&c.startsWith(`/`)&&(c=c.substring(1)),!s.endsWith(`/`)&&!c.startsWith(`/`)&&(s+=`/`);let l=s+c;return new i(n.GoToUrl,l)}}ImpLocal=`
  #### 帮助 
  - 用于导入（上传）当前打印模板文件。
  - 请选择正确的模板文件（与当前模板类型匹配）。
  `;ExpLocal=`
  #### 帮助
  - 下载（导出）当前打印模板文件。
  - 下载后可离线备份或在其它环境中导入。
  `};export{a as t};