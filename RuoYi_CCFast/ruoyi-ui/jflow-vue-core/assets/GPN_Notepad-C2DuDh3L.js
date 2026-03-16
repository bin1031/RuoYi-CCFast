import{Sj as e,aM as t,xj as n}from"./mobile-app-B7PGQM-Z.js";import{Notepad as r}from"./Notepad-C2J6gEWE.js";var i=class extends e{constructor(){super(`GPN_Notepad`),this.PageTitle=`新建记事本`}async Init(){this.AddGroup(`A`,`选择方式`),this.TextArea(`Docs`,`内容`,this.Docs,``,``,``)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(e,i,a,o,s){if(e===`Docs`){let e=new r;return e.Name=a,e.Docs=a,await e.Insert(),new n(t.CloseAndReload)}return new n(t.DoNothing)}Docs=`
#### 记事本内容
- **功能说明**: 输入记事本的内容，支持多行文本
- **使用说明**: 
  - 可以直接输入文本内容
  - 支持换行和格式化
  - 内容会保存为记事本记录
- **注意事项**: 
  - 内容不能为空
  - 建议输入有意义的标题或内容摘要
`};export{i as GPN_Notepad};