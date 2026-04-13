import{dP as e,fP as t,gj as n,kL as r,rF as i}from"./mobile-app-CtoiDAbU.js";var a=class extends t{constructor(){super(`GPN_DtlImpExcel`),this.PageTitle=`导入`}async Init(){let e=this.params.dtlInfo.No;this.AddGroup(`A`,`导入`),this.FileUpload(`0`,`清空方式导入`,`请上传符合格式的Excel文件.`,this.Desc0);let{VITE_GLOB_API_URL:t}=r(),n=`/DataUser/TempleteOfImp/`+e+`.xls`;t.endsWith(`/`)&&(n=n.substring(1));let i=t+n;this.AddGoToUrl(`DownTemplate`,`下载模板`,i)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(t,r,a,o,s){if(t==`DownTemplate`)return;let c=this.params.dtlInfo.No,l=this.params.query.WorkID||this.params.query.No,u=new n(`BP.WF.HttpHandler.WF_CCForm`);u.AddFile(this.UploadFile),u.AddPara(`EnsName`,c),u.AddPara(`PageType`,`Vue3`),u.AddPara(`FK_MapData`,c),u.AddPara(`WorkID`,l),u.AddPara(`DDL_ImpWay`,t);let d=await u.DoMethodReturnJson(`DtlImpByExcel_Imp`);return new e(i.Message,d?.Msg||`导入成功`)}Desc0=`  
#### 帮助  
  
1. **下载模板**  
   - 如遇到下载出错的情况，请联系管理员制作模板。  
     - **模板制作规则**：  
       - 将从表的列名复制到Excel的第一行。  
       ![屏幕截图](./resource/WF/Admin/FrmLogic/MapDtl/EditModel/DtlImg.png)  
     - **模板文件存放位置**：  
       - 把制作好的模板文件放入后台的 \`DataUserTemplateOfImp\` 目录。  
       ![文件路径截图](./resource/WF/Admin/FrmLogic/MapDtl/EditModel/FilePath.png)  
  
2. **输入数据**  
  
3. **上传Excel文件并执行导入**  
`};export{a as GPN_DtlImpExcel};