var d=Object.defineProperty;var P=(a,l,t)=>l in a?d(a,l,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[l]=t;var T=(a,l,t)=>P(a,typeof l!="symbol"?l+"":l,t);var n=(a,l,t)=>new Promise((s,o)=>{var m=r=>{try{e(t.next(r))}catch(i){o(i)}},S=r=>{try{e(t.throw(r))}catch(i){o(i)}},e=r=>r.done?s(r.value):Promise.resolve(r.value).then(m,S);e((t=t.apply(a,l)).next())});import{FrmPrintTemplate as p}from"./FrmPrintTemplate-BTucurzA.js";import{X as F,D as x,H as c,r as O,G as V,k as E}from"./entry/index-D1KiW6Ye-1772173619516.js";import"./FrmPrintDB-C6endRZK.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";class M extends F{constructor(){super("GPN_FrmPrintTemplate");T(this,"RTF_Help",`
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
`);T(this,"VSTOExcel_Help",`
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
`);T(this,"VSTOWord_Help",`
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
`);T(this,"Label_Help",`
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
`);this.PageTitle="新建打印模板",this.ForEntityClassID="TS.Sys.Printer.FrmPrintTemplate"}Init(){this.AddGroup("A","新建打印模板"),this.TextBox1_Name("RTF","Rtf打印模板",this.RTF_Help,"输入名称","我的Rtf模板","请输入模板名称"),this.TextBox1_Name("VSTOExcel","VSTO模式Excel",this.VSTOExcel_Help,"输入名称","我的excel模板","请输入模板名称"),this.TextBox1_Name("VSTOWord","VSTO模式Word",this.VSTOWord_Help,"输入名称","我的word模板","请输入模板名称"),this.TextBox1_Name("Label","标签打印",this.Label_Help,"输入名称","我标签模板","请输入模板名称")}GenerSorts(){return n(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,s,o,m,S){return n(this,null,function*(){const e=new p;e.FrmID=this.RefPKVal,e.Name=o,e.MyPK=x.GenerGUID(),e.FileModel=t,yield e.Insert();const r=new c("BP.WF.HttpHandler.WF_WorkOpt");r.AddPara("FrmID",this.RefPKVal),r.AddPara("MyPK",e.MyPK),t=="RTF"&&(e.TemplateFileModel=0,e.FileModel="RTF",e.SetPara("EnName","TS.Sys.Printer.PrintTemplateRTF"),yield r.DoMethodReturnString("GenerBlankTemplate_Rtf")),t=="VSTOExcel"&&(e.TemplateFileModel=2,e.PrintFileType=2,e.FileModel="VSTOExcel",e.SetPara("EnName","TS.Sys.Printer.PrintTemplateVSTOExcel")),t=="VSTOWord"&&(e.TemplateFileModel=1,e.PrintFileType=0,e.FileModel="VSTOWord",e.SetPara("EnName","TS.Sys.Printer.PrintTemplateVSTOWord")),t=="Label"&&(e.TemplateFileModel=4,e.PrintFileType=1,e.FileModel="Label",e.SetPara("EnName","TS.Sys.Printer.PrintTemplateLabel")),yield e.Update();const i=O.UrlComponent(e.GetParaString("EnName"),e.MyPK);return new V(E.GoToUrl,i)})}}export{M as GPN_FrmPrintTemplate};
