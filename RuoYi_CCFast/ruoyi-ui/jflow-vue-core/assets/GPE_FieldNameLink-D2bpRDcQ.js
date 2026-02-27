var D=Object.defineProperty;var h=(i,e,t)=>e in i?D(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var n=(i,e,t)=>h(i,typeof e!="symbol"?e+"":e,t);var E=(i,e,t)=>new Promise((a,l)=>{var L=o=>{try{r(t.next(o))}catch(s){l(s)}},U=o=>{try{r(t.throw(o))}catch(s){l(s)}},r=o=>o.done?a(o.value):Promise.resolve(o.value).then(L,U);r((t=t.apply(i,e)).next())});import{M as N,a as p}from"./MapExt-BqYiDMSK.js";import{PageBaseGroupEdit as R}from"./PageBaseGroupEdit-XA5NiGIs.js";import{LinkAttr as x}from"./LinkAttr-Bq7OOVxs.js";import"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Help-D0bDMZWg.js";class W extends R{constructor(){super("GPE_FieldNameLink");n(this,"Desc0",`
  #### 禁用字段名链接
  - 不添加链接功能，字段名按普通方式显示。
  - 适用于不需要链接功能的场景。
  #### 字段名链接说明
  - **定义**：对输入的字段进行详尽的描述，文字特别多，就需要此功能。
  - **应用场景**：比如项目申报流程中，对项目的预期效益进行描述。
  - **功能**：点击字段名（标签）时，可以弹出帮助信息或打开URL页面。
  `);n(this,"HelpInfo",`
  #### 弹出帮助信息
  - 点击字段名时，弹出帮助信息窗口。
  - **输入格式**：请输入该字段的详细描述信息。
  - **格式支持**：支持Markdown语法，支持HTML。
  #### 使用场景
  - 字段说明：为字段添加详细的帮助信息
  - 项目描述：对项目进行详细描述
  - 任何需要显示详细信息的场景
  #### Markdown示例
  \`\`\`markdown
  # 项目预期效益
  
  ## 经济效益
  - 预计年收入：1000万元
  - 投资回报率：15%
  \`\`\`
  `);n(this,"HelpSQL",`
  #### 弹出SQL查询
  - 点击字段名时，执行SQL查询并显示结果。
  - **输入格式**：请输入SQL查询语句。
  - **SQL格式**：\`SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'\`
  #### 使用场景
  - 数据查询：点击字段名查看相关数据
  - 统计信息：显示统计结果
  - 任何需要查询数据的场景
  #### SQL示例
  - \`SELECT COUNT(*) as Total FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'\`
  - \`SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'\`
  #### 注意事项
  - SQL必须返回有效的结果集
  - 支持使用环境变量，如@WebUser.DeptNo
  - 查询结果会以表格形式显示
  `);n(this,"UrlRightOpen",`
  #### 侧滑弹出URL
  - 点击字段名时，从右侧滑出URL页面。
  - **URL格式**：\`http://11.112.11.2/xx.do?DoType=xx&JinE=@JinE&BianHao=@BillNo\`
  - **解析后的格式**：\`http://11.112.11.2/xx.do?DoType=xx&JinE=123.99&BianHao=100-02\`
  - **解析说明**：@BillNo、@JinE 就是字段名，解析的时候，会把字段名替换为实际值。
  #### URL参数支持
  - **字段变量**：@字段名，如 @JinE、@BillNo
  - **环境变量**：@WebUser.No、@OID、@RDT 等
  - **自动替换**：系统会自动将变量替换为实际值
  #### 使用场景
  - 外部系统链接：链接到外部系统页面
  - 详情页面：打开字段相关的详情页面
  - 任何需要侧滑显示页面的场景
  `);n(this,"UrlOpen",`
  #### 模态弹窗
  - 点击字段名时，以模态窗口方式打开URL页面。
  - **URL格式**：\`http://11.112.11.2/xx.do?DoType=xx&JinE=@JinE&BianHao=@BillNo\`
  - **解析后的格式**：\`http://11.112.11.2/xx.do?DoType=xx&JinE=123.99&BianHao=100-02\`
  - **解析说明**：@BillNo、@JinE 就是字段名，解析的时候，会把字段名替换为实际值。
  #### URL参数支持
  - **字段变量**：@字段名，如 @JinE、@BillNo
  - **环境变量**：@WebUser.No、@OID、@RDT 等
  - **自动替换**：系统会自动将变量替换为实际值
  #### 使用场景
  - 详情查看：以模态窗口方式查看详情
  - 外部系统：以模态窗口方式打开外部系统页面
  `);n(this,"UrlWinOpen",`
  #### 新窗口弹出URL
  - 点击字段名时，在新窗口中打开URL页面。
  - **URL格式**：\`http://11.112.11.2/xx.do?DoType=xx&JinE=@JinE&BianHao=@BillNo\`
  - **解析后的格式**：\`http://11.112.11.2/xx.do?DoType=xx&JinE=123.99&BianHao=100-02\`
  - **解析说明**：@BillNo、@JinE 就是字段名，解析的时候，会把字段名替换为实际值。
  #### URL参数支持
  - **字段变量**：@字段名，如 @JinE、@BillNo
  - **环境变量**：@WebUser.No、@OID、@RDT 等
  - **自动替换**：系统会自动将变量替换为实际值
  #### 使用场景
  - 外部系统：在新窗口中打开外部系统页面
  - 详情查看：在新窗口中查看详情
  `);this.PageTitle="字段名链接"}Init(){return E(this,null,function*(){this.entity=new N,this.KeyOfEn=p.DoWay,yield this.entity.InitDataForMapAttr("FieldNameLink",this.GetRequestVal("PKVal")),this.AddGroup("A","字段名链接"),this.Blank("0","禁用",this.Desc0),this.SingleTextArea("HelpInfo","弹出帮助信息",p.Doc,"请按照格式输入内容",this.HelpInfo),this.SingleTextArea("HelpSQL","弹出SQL查询",p.Doc,"请按照格式输入内容",this.HelpSQL),this.SingleTB("UrlRightOpen","侧滑弹出url",p.Doc,this.UrlRightOpen,"请输入url"),this.AddEntity("UrlOpen","模态弹窗",new x,this.UrlOpen,""),this.AddEntity("UrlWinOpen","新窗口弹出url",new x,this.UrlWinOpen,"")})}AfterSave(t,a){}BtnClick(t,a,l){}}export{W as GPE_FieldNameLink};
