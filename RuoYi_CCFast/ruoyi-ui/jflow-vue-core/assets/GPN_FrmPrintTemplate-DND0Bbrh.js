import{Ec as e,Ik as t,Sj as n,_A as r,aM as i,bA as a,xj as o}from"./mobile-app-B7PGQM-Z.js";var s=class extends n{constructor(){super(`GPN_FrmPrintTemplate`),this.PageTitle=`新建打印模板`,this.ForEntityClassID=`TS.Sys.Printer.FrmPrintTemplate`}Init(){this.AddGroup(`A`,`新建打印模板`),this.TextBox1_Name(`RTF`,`Rtf打印模板`,this.RTF_Help,`输入名称`,`我的Rtf模板`,`请输入模板名称`),this.TextBox1_Name(`VSTOExcel`,`VSTO模式Excel`,this.VSTOExcel_Help,`输入名称`,`我的excel模板`,`请输入模板名称`),this.TextBox1_Name(`VSTOWord`,`VSTO模式Word`,this.VSTOWord_Help,`输入名称`,`我的word模板`,`请输入模板名称`),this.TextBox1_Name(`Label`,`标签打印`,this.Label_Help,`输入名称`,`我标签模板`,`请输入模板名称`)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(n,s,c,l,u){let d=new e;d.FrmID=this.RefPKVal,d.Name=c,d.MyPK=a.GenerGUID(),d.FileModel=n,await d.Insert();let f=new t(`BP.WF.HttpHandler.WF_WorkOpt`);f.AddPara(`FrmID`,this.RefPKVal),f.AddPara(`MyPK`,d.MyPK),n==`RTF`&&(d.TemplateFileModel=0,d.FileModel=`RTF`,d.SetPara(`EnName`,`TS.Sys.Printer.PrintTemplateRTF`),await f.DoMethodReturnString(`GenerBlankTemplate_Rtf`)),n==`VSTOExcel`&&(d.TemplateFileModel=2,d.PrintFileType=2,d.FileModel=`VSTOExcel`,d.SetPara(`EnName`,`TS.Sys.Printer.PrintTemplateVSTOExcel`)),n==`VSTOWord`&&(d.TemplateFileModel=1,d.PrintFileType=0,d.FileModel=`VSTOWord`,d.SetPara(`EnName`,`TS.Sys.Printer.PrintTemplateVSTOWord`)),n==`Label`&&(d.TemplateFileModel=4,d.PrintFileType=1,d.FileModel=`Label`,d.SetPara(`EnName`,`TS.Sys.Printer.PrintTemplateLabel`)),await d.Update();let p=r.UrlComponent(d.GetParaString(`EnName`),d.MyPK);return new o(i.GoToUrl,p)}RTF_Help=`
#### Rtf打印模板
- **功能说明**: 创建RTF格式的打印模板
- **操作步骤**:
  1. 输入模板名称
  2. 系统会自动创建RTF模板文件
  3. 可以在模板编辑器中设计打印格式
- **适用场景**: 
  - 需要创建格式化的打印文档
  - 需要支持RTF格式的打印
- **注意事项**: 
  - 系统会自动生成空白模板
  - 可以在模板中插入数据字段
  - 支持RTF格式的所有特性
`;VSTOExcel_Help=`
#### VSTO模式Excel
- **功能说明**: 创建基于Excel的打印模板，使用VSTO技术
- **操作步骤**:
  1. 输入模板名称
  2. 系统会自动创建Excel模板
  3. 可以在Excel中设计打印格式
- **适用场景**: 
  - 需要保持Excel格式和样式
  - 需要复杂Excel公式和格式
- **注意事项**: 
  - 需要安装VSTO运行时
  - Excel模板需要预先设计
  - 支持Excel的所有功能
`;VSTOWord_Help=`
#### VSTO模式Word
- **功能说明**: 创建基于Word的打印模板，使用VSTO技术
- **操作步骤**:
  1. 输入模板名称
  2. 系统会自动创建Word模板
  3. 可以在Word中设计打印格式
- **适用场景**: 
  - 需要保持Word格式和样式
  - 需要复杂Word格式
- **注意事项**: 
  - 需要安装VSTO运行时
  - Word模板需要预先设计
  - 支持Word的所有功能
`;Label_Help=`
#### 标签打印
- **功能说明**: 创建标签打印模板，用于打印标签
- **操作步骤**:
  1. 输入模板名称
  2. 系统会自动创建标签模板
  3. 可以在模板编辑器中设计标签格式
- **适用场景**: 
  - 需要打印标签
  - 需要批量打印标签
- **注意事项**: 
  - 标签尺寸需要预先配置
  - 支持多种标签格式
  - 可以设置标签布局
`};export{s as GPN_FrmPrintTemplate};