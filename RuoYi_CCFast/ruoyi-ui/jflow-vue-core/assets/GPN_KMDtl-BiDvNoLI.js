import{dP as e,fP as t,rF as n}from"./mobile-app-CtoiDAbU.js";import{KMDtl as r}from"./KMDtl-BAI1ATL9.js";var i=class extends t{constructor(){super(`GPN_KMDtl`),this.PageTitle=`新建知识`}async Init(){this.AddGroup(`A`,`知识类别`),this.TextBox2_NameNo(`Docs`,`文章`,this.Docs_Help,``,`文章标题`,`文章内容`,``),this.FileUpload(`ImpExcel`,`文档附件`,`请上传符合格式的Excel文件.`,this.ImpExcel)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(t,i,a,o,s){if(t===`Docs`){let t=new r;return t.Name=a,t.Docs=o,t.RefTreeNo=this.RequestVal(`RefTreeNo`)||this.RefPKVal,t.KnowledgeNo=this.RequestVal(`KnowledgeNo`)||``,await t.Insert(),new e(n.CloseAndReload)}return t===`ImpExcel`?new e(n.Error,`附件导入暂未实现，请先使用“文章”方式新建。`):new e(n.DoNothing)}Imp=`
  #### 帮助
   - 从其他部门的人员里导入人员，放入本部门中.
   - 一个人拥有多个部门.
  `;ImpExcel=`
  #### 帮助
   - 从excel导入数据.
   - 按照ccbpm的excel格式要求.
   - 格式文件位于 . 完善测试该方法.
  `;Docs_Help=`
#### 文章
- **功能说明**: 创建新的知识文章
- **操作步骤**:
  1. 输入文章标题
  2. 输入文章内容
  3. 可以上传文档附件
  4. 系统会自动保存文章
- **适用场景**: 
  - 知识文档管理
  - 经验分享
  - 技术文档
- **注意事项**: 
  - 文章标题不能为空
  - 可以上传多种格式的附件
`};export{i as GPN_KMDtl};