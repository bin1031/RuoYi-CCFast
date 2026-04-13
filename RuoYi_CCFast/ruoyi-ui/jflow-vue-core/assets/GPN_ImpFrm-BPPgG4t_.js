import{ZP as e,dP as t,ds as n,fP as r,gj as i,rF as a}from"./mobile-app-CtoiDAbU.js";var o=class extends r{constructor(){super(`GPN_ImpFrm`),this.PageTitle=`导入表单`}async Init(){this.AddGroup(`A`,`导入表单`,`icon-cloud-upload`),this.FileUpload(`ImpLocal`,`从本机导入`,`请选择导入的表单模板文件`,this.ImpLocal);let t=e.AtParaStringToJson(`@0=按照模版的表单编号导入1@1=按照模版的表单编号导入2@2=按照模版的表单编号导入3`),n=Object.keys(t),r=[];for(let e of n)r.push({No:e,Name:t[e]});this.SelectItemsByList(`ImpLocal.Way`,`选择模式`,this.ImpLocal,!1,JSON.stringify(r))}async GenerSorts(){let e=new n;return await e.Init(),await e.RetrieveAll(),e}async Save_TextBox_X(e,n,r,o,s){if(e===`ImpLocal.Way`){let e=this.UploadFile,o=(e.name||``).toLowerCase(),s=(e.type||``).toLowerCase(),c=o.endsWith(`.xml`)||s===`application/xml`||s===`text/xml`,l=o.endsWith(`.json`)||s===`application/json`;if(!c&&!l)return new t(a.Error,`仅支持导入 XML 或 JSON 格式的表单模板文件，请重新选择。`);let u=new i(`BP.WF.HttpHandler.WF_Admin_Template`);u.AddFile(this.UploadFile),u.AddPara(`RB_ImpType`,r),u.AddPara(`FrmSort`,n);let d=await u.DoMethodReturnString(`ImpFrmLocal_Done`);return d.includes(`err@`)?new t(a.Error,d):new t(a.Message,d)}}ImpLocal=`
#### 从本机导入表单
- **功能说明**: 从本机文件导入表单模板
- **操作步骤**:
  1. 点击上传按钮，选择表单模板文件
  2. 选择导入模式
  3. 系统会自动导入表单配置

##### 上传模板
- **支持格式**: 仅支持 **XML** 或 **JSON** 格式的表单模板文件
- 请上传您的表单模板文件
- 模板文件格式：.xml或.json
- 模板文件可以从其他表单导出获得

##### 选择导入模式
- **按照模版的表单编号导入1**: 
  - 如果该编号已经存在就提示错误
  - 适用于确保不覆盖现有表单的场景
- **按照模版的表单编号导入2**: 
  - 如果该编号已经存在就直接覆盖
  - 适用于更新现有表单的场景
- **按照模版的表单编号导入3**: 
  - 如果该编号已经存在就增加@WebUser.OrgNo(组织编号)导入
  - 适用于多组织场景，避免编号冲突
- **注意事项**: 
  - 导入前建议先备份现有表单
  - 覆盖模式会替换现有表单的所有配置
  - 导入后需要检查表单配置是否正确
`;ImpFrmID=`
#### 从表单库导入
- **功能说明**: 从系统的表单库中选择并导入表单
- **操作步骤**:
  1. 从表单分类树中选择表单分类
  2. 从表单列表中选择要导入的表单
  3. 系统会自动导入表单配置
- **注意事项**: 
  - 只能导入已存在的表单
  - 导入后会创建新的表单副本
  - 可以修改导入后的表单配置
`};export{o as GPN_ImpFrm};