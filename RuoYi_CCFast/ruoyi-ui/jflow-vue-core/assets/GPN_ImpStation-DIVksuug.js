import{dP as e,fP as t,gj as n,oB as r,rF as i}from"./mobile-app-CtoiDAbU.js";var a=class extends t{constructor(){super(`GPN_ImpStation`),this.PageTitle=`导入角色数据`}Init(){this.AddGroup(`A`,`导入`),this.FileUpload(`ImpExcel`,`导入本机Excel文件`,`111`,this.Imp)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(t,a,o,s,c){if(t==`ImpExcel`){if(!this.isExcelFile(this.UploadFile.name))return new e(i.Error,`您上传的文件不是Excel，请上传正确的Excel文件`);try{console.log(this.UploadFile);let t=new n(`BP.WF.HttpHandler.GPMPage`);t.AddFile(this.UploadFile),t.AddPara(`ImpWay`,o);let r=await t.DoMethodReturnString(`ExcelImpStation`);return r.includes(`err@`)?new e(i.Error,r.replace(`err@`,``)):new e(i.Message,r||`导入成功`)}catch(t){return r.error(t),new e(i.Error,t)}}return new e(i.DoNothing)}isExcelFile(e){let t=e.split(`.`).pop().toLowerCase();return t===`xls`||t===`xlsx`}Imp=`
### 角色导入功能说明
#### 使用前提
1. **后端配置要求**  
   ➠ <span style="color:red">必须启用配置参数：\`GroupStationModel=1\`</span>
   （未配置将导致功能不可用）
2. **功能说明**  
   ➠ 本功能用于导入组织架构中的岗位(角色)、岗位(角色)类型数据，是追加导入，不会覆盖原有数据。
#### 文件格式要求
1. **文件类型**  
   ➠ 仅支持 **.xlsx** 或 **.xls** 格式的Excel文件  
   ➠ 其他格式（如CSV/PDF）将自动拒绝
### Excel工作表格式规范
#### Sheet1 - 岗位关系表
| **必填列**       | **说明**                          |
|------------------|-----------------------------------|
| 岗位名称<span style="color:red">*</span>     | 岗位的名称（允许岗位名称相同但是需要<span style="color:red">不同岗位类型</span>） |
| 岗位类型<span style="color:red">*</span>        | 岗位所属分类（需与Sheet2类型匹配）|

​			**Sheet1 -注意事项**  
  - <span style="color:red">禁止添加额外列或修改列名 </span>   
  - <span style="color:red">岗位类型必须在Sheet2中存在</span>


#### **Sheet2 - 岗位类型表**
  | **必填列**       | **说明**                          |
  |------------------|-----------------------------------|
  | 岗位类型<span style="color:red">*</span>         | 组织架构中定义的所有岗位类型      |`};export{a as GPN_ImpStation};