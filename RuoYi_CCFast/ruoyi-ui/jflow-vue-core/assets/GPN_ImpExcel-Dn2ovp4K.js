import{dP as e,fP as t,gj as n,kL as r,rF as i}from"./mobile-app-CtoiDAbU.js";var a=class extends t{constructor(){super(`GPN_ImpExcel`),this.PageTitle=`导入`}async Init(){let e=this.params.dtlInfo.No;this.AddGroup(`A`,`导入主表`),this.FileUpload(`Excel`,`上传文件`,`请上传符合格式的Excel文件.`,this.Desc0),this.AddBlank(`Excel.SelectModel`,`选择方式`,this.Excel_SelectModel_Help);let{VITE_GLOB_API_URL:t}=r(),n=`/DataUser/TempleteOfImp/`+e+`.xls`;t.endsWith(`/`)&&(n=n.substring(1));let i=t+n;this.AddGoToUrl(`DownTemplate`,`下载模板`,i),this.AddGroup(`B`,`导入从表`),this.AddBlank(`SelectDtl`,`选择从表`,this.SelectDtl_Help),this.FileUpload(`SelectDtl.Uploade`,`上传文件`,`请上传符合格式的Excel文件.`,this.Desc0),this.AddBlank(`SelectDtl.Uploade.SelectSheet`,`选择Sheet`,this.SelectSheet_Help),this.TextBox2_NameNote(`sxxx`,`设置关系`,`ddd`,`主表字段`,`从表字段`)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(t,r,a,o,s){if(t==`DownTemplate`)return;let c=this.params.dtlInfo.No,l=this.params.query.WorkID||this.params.query.No,u=new n(`BP.WF.HttpHandler.WF_CCForm`);u.AddFile(this.UploadFile),u.AddPara(`EnsName`,c),u.AddPara(`PageType`,`Vue3`),u.AddPara(`FK_MapData`,c),u.AddPara(`WorkID`,l),u.AddPara(`DDL_ImpWay`,t);let d=await u.DoMethodReturnJson(`ImpExcel_Done`);return new e(i.Message,d?.Msg||`导入成功`)}Desc0=`  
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
`;Excel_SelectModel_Help=`
#### 选择导入方式
- **功能说明**: 选择Excel数据的导入方式
- **导入方式**:
  - **追加方式**: 在现有数据基础上追加新数据，不覆盖已有数据
  - **更新方式**: 根据主键更新已有数据，如果不存在则插入新数据
- **注意事项**: 
  - 追加方式适合批量新增数据
  - 更新方式适合批量更新已有数据
  - 更新方式需要Excel中包含主键字段
`;SelectDtl_Help=`
#### 选择从表
- **功能说明**: 选择要导入数据的从表
- **操作步骤**:
  1. 从从表列表中选择一个从表
  2. 上传包含从表数据的Excel文件
  3. 选择Excel中的Sheet
  4. 设置主表和从表的关联关系
- **注意事项**: 
  - 只能选择已存在的从表
  - Excel文件格式必须符合模板要求
  - 需要设置主表和从表的关联字段
`;SelectSheet_Help=`
#### 选择Sheet
- **功能说明**: 从Excel文件中选择要导入数据的Sheet
- **操作说明**: 
  - Excel文件可能包含多个Sheet
  - 选择包含要导入数据的Sheet
  - 系统会读取该Sheet中的数据
- **注意事项**: 
  - Sheet的第一行必须是列名
  - 列名必须与从表的字段名对应
  - 如果Sheet名称与从表名称不一致，需要手动选择
`};export{a as GPN_ImpExcel};